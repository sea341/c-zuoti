// 在线判题后端：HTTP API + 限流 + 并发控制 + 两种执行模式
//   MODE=bare    本机直接跑（只适合本机/内网调试，不能对公网开放）
//   MODE=docker  每次提交在一次性容器里编译运行（生产用，需已装 Docker）
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, spawnSync } = require('child_process');
const { judge, parseGccErrors } = require('../runner');
const { publicList, getProblem } = require('../problems');

const PORT = Number(process.env.PORT || 8890);
const MODE = process.env.MODE || 'bare';
const MAX_BODY = 64 * 1024;
const MAX_CODE = 20 * 1024;
const CONCURRENCY = Number(process.env.CONCURRENCY || 2);
const RATE_LIMIT = Number(process.env.RATE_LIMIT || 30);   // 每 IP 每分钟
const IMAGE = process.env.JUDGE_IMAGE || 'c-practice-judge:latest';

const hits = new Map();
let running = 0;
const queue = [];

function rateOk(ip) {
  const now = Date.now();
  const rec = hits.get(ip) || { at: now, n: 0 };
  if (now - rec.at > 60000) { rec.at = now; rec.n = 0; }
  rec.n++;
  hits.set(ip, rec);
  return rec.n <= RATE_LIMIT;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error('body too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function runDocker(problem, code) {
  return new Promise((resolve) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'judge-'));
    fs.writeFileSync(path.join(dir, 'main.c'), code, 'utf8');
    fs.writeFileSync(path.join(dir, 'tests.json'), JSON.stringify(problem.tests), 'utf8');
    // 容器内以非 root 运行（uid 1000），所以挂载目录要放宽权限
    try {
      fs.chmodSync(path.join(dir, 'main.c'), 0o666);
      fs.chmodSync(path.join(dir, 'tests.json'), 0o666);
      fs.chmodSync(dir, 0o777);
    } catch (e) { /* Windows 上 chmod 无效，忽略 */ }
    const args = [
      'run', '--rm',
      '--network', 'none',
      '--memory', '256m', '--memory-swap', '256m',
      '--cpus', '0.5', '--pids-limit', '64',
      '--read-only', '--tmpfs', '/tmp:rw,size=32m',
      '--cap-drop', 'ALL',
      '--security-opt', 'no-new-privileges',
      '--user', '1000:1000',
      '-v', `${dir}:/work`, '-w', '/work', IMAGE,
      'sh', '-c', 'gcc -std=c11 -O2 -o prog main.c && node /opt/harness.js',
    ];
    const child = spawn('docker', args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('close', () => {
      try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
      try { resolve(JSON.parse(out)); }
      catch {
        resolve({ status: 'CE', message: err || out || 'sandbox error',
                  errors: parseGccErrors(err || out || ''), results: [] });
      }
    });
  });
}

async function runBare(problem, code) {
  return judge(code, problem.tests);
}

function schedule(fn) {
  return new Promise((resolve, reject) => {
    const task = async () => {
      running++;
      try { resolve(await fn()); } catch (e) { reject(e); } finally {
        running--;
        const next = queue.shift();
        if (next) next();
      }
    };
    if (running < CONCURRENCY) task();
    else queue.push(task);
  });
}

function send(res, code, obj) {
  const body = Buffer.from(JSON.stringify(obj), 'utf8');
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': body.length });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const ip = req.socket.remoteAddress || 'unknown';
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/api/health') {
      const gcc = spawnSync(process.env.C_GCC || (process.platform === 'win32' ? 'gcc' : 'gcc'), ['--version'], { encoding: 'utf8' });
      return send(res, 200, {
        ok: true, mode: MODE, problems: publicList().length,
        gcc: (gcc.stdout || '').split('\n')[0] || 'not found',
        running, queued: queue.length,
      });
    }
    if (url.pathname === '/api/problems') {
      return send(res, 200, { list: publicList() });
    }
    if (req.method === 'POST' && (url.pathname === '/api/run' || url.pathname === '/api/judge')) {
      if (!rateOk(ip)) return send(res, 429, { error: '请求太频繁，请稍后再试' });
      const body = JSON.parse(await readBody(req) || '{}');
      const problem = getProblem(body.id);
      if (!problem) return send(res, 404, { error: '题目不存在' });
      if (typeof body.code !== 'string' || !body.code.trim()) return send(res, 400, { error: '代码为空' });
      if (body.code.length > MAX_CODE) return send(res, 413, { error: '代码过长' });
      const started = Date.now();
      const result = MODE === 'docker'
        ? await schedule(() => runDocker(problem, body.code))
        : await schedule(() => runBare(problem, body.code));
      return send(res, 200, { ...result, elapsed_ms: Date.now() - started });
    }
    send(res, 404, { error: 'not found' });
  } catch (err) {
    send(res, 400, { error: String(err && err.message || err) });
  }
});

server.listen(PORT, () => {
  console.log(`judge service on :${PORT} mode=${MODE} concurrency=${CONCURRENCY}`);
  if (MODE === 'bare') console.log('⚠ bare 模式不隔离，只能用于本机或内网调试');
});
