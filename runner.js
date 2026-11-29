// C 代码编译运行与判题（供 server.js 与自测脚本共用）
// 支持两类题目：标准输入输出（in/out）、文件读写（files / checkFiles）
const { spawn, spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

// 编译器路径：优先 C_GCC 环境变量；Windows 上如果装了本机 MinGW 就用它，否则用 PATH 里的 gcc
const WIN_GCC = 'D:\\sdk\\mingw64\\bin\\gcc.exe';
const GCC = process.env.C_GCC
  || (process.platform === 'win32' && fs.existsSync(WIN_GCC) ? WIN_GCC : 'gcc');
const WORK = path.join(os.tmpdir(), 'c-practice-runner');

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
  return p;
}

// 逐行处理：去掉行尾空白、去掉结尾空行；**保留行首空白**（行首空格错也要判错）
function normalizeLines(text) {
  const lines = String(text == null ? '' : text)
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''));
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

// 兼容旧调用：返回规范化后的字符串
function normalize(text) {
  return normalizeLines(text).join('\n');
}

// 逐行比对：纯数字行允许 1e-6 相对误差（浮点题不再卡末位），其余必须逐字符一致
function sameOutput(expected, actual) {
  const a = normalizeLines(expected);
  const b = normalizeLines(actual);
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    const na = Number(a[i]);
    const nb = Number(b[i]);
    if (a[i].trim() !== '' && b[i].trim() !== '' && Number.isFinite(na) && Number.isFinite(nb)) {
      const diff = Math.abs(na - nb);
      if (diff <= 1e-6 * Math.max(1, Math.abs(na))) continue;
    }
    return false;
  }
  return true;
}

// 解析 gcc 报错：文件名:行:列: 级别: 信息
function parseGccErrors(stderr) {
  const out = [];
  const re = /^(.*?):(\d+):(\d+):\s*(fatal error|error|warning|note):\s*(.*)$/;
  for (const line of String(stderr || '').split('\n')) {
    const m = line.match(re);
    if (!m) continue;
    out.push({
      file: m[1], line: Number(m[2]), col: Number(m[3]),
      level: m[4], message: m[5].trim(),
    });
  }
  return out;
}

// 对比期望输出与实际输出，找出第一处不同的行
function firstDiff(expected, actual) {
  const a = normalize(expected).split('\n');
  const b = normalize(actual).split('\n');
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    if ((a[i] === undefined ? '' : a[i]) !== (b[i] === undefined ? '' : b[i])) {
      return {
        line: i + 1,
        expected: a[i] === undefined ? '(没有这一行)' : a[i],
        actual: b[i] === undefined ? '(没有这一行)' : b[i],
        expectedLines: a.length, actualLines: b.length,
      };
    }
  }
  return null;
}

function compile(code) {
  ensureDir(WORK);
  const stamp = Date.now() + '_' + Math.random().toString(36).slice(2, 8);
  const cFile = path.join(WORK, `p_${stamp}.c`);
  const exeFile = path.join(WORK, `p_${stamp}.exe`);
  fs.writeFileSync(cFile, code, 'utf8');

  // 统一带上 -lm：Linux 上 pow/sqrt 等数学函数必须显式链接 libm，
  // Windows 的 MinGW 接受 -lm 且不报错（已实测），所以直接加即可，避免两端结果不一致。
  const result = spawnSync(GCC, ['-std=c11', '-O2', '-Wall', '-o', exeFile, cFile, '-lm'], {
    encoding: 'buffer',
    timeout: 20000,
  });
  const stderr = (result.stderr || Buffer.alloc(0)).toString('utf8');
  const ok = result.status === 0 && fs.existsSync(exeFile);
  if (!ok) {
    try { fs.unlinkSync(cFile); } catch {}
    try { fs.unlinkSync(exeFile); } catch {}
    return { ok: false, stage: 'compile', message: stderr || '编译失败（未产生可执行文件）',
             errors: parseGccErrors(stderr) };
  }
  return { ok: true, exe: exeFile, cFile, message: stderr };
}

const OUTPUT_LIMIT = 256 * 1024;   // 单次运行最多保留 256KB 输出，防止死循环刷爆内存

// 结束进程及其子进程：Windows 用 taskkill /T，类 Unix 用进程组
function killTree(child) {
  try {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      process.kill(-child.pid, 'SIGKILL');
    }
  } catch (e) {
    try { child.kill('SIGKILL'); } catch (e2) { /* 忽略 */ }
  }
}

function runOnce(exe, input, cwd, timeoutMs = 4000) {
  return new Promise((resolve) => {
    const child = spawn(exe, [], { cwd, stdio: ['pipe', 'pipe', 'pipe'], detached: process.platform !== 'win32' });
    let out = Buffer.alloc(0);
    let err = Buffer.alloc(0);
    let truncated = false;
    let finished = false;
    const append = (cur, piece) => {
      if (cur.length >= OUTPUT_LIMIT) { truncated = true; return cur; }
      const next = Buffer.concat([cur, piece]);
      if (next.length > OUTPUT_LIMIT) { truncated = true; return next.subarray(0, OUTPUT_LIMIT); }
      return next;
    };
    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      killTree(child);
      resolve({ timeout: true, stdout: out.toString('utf8'), stderr: err.toString('utf8'), truncated });
    }, timeoutMs);

    child.stdout.on('data', (d) => { out = append(out, d); });
    child.stderr.on('data', (d) => { err = append(err, d); });
    // 程序不读 stdin 时会立刻关闭管道，写入可能触发 EPIPE；
    // 不监听 error 会让 Node 抛出未捕获异常（Linux 上必现），这里吞掉即可。
    child.stdin.on('error', () => {});
    child.on('error', (e) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve({ error: e.message, stdout: '', stderr: '' });
    });
    child.on('close', (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve({ code, stdout: out.toString('utf8'), stderr: err.toString('utf8'), truncated });
    });
    try { child.stdin.end(String(input || '')); } catch {}
  });
}

// 判题：编译一次，逐用例运行（每个用例独立工作目录，支持文件读写）
async function judge(code, tests) {
  const compiled = compile(code);
  if (!compiled.ok) return { status: 'CE', message: compiled.message, errors: compiled.errors || [], results: [] };

  const results = [];
  let status = 'AC';
  const baseDir = ensureDir(path.join(WORK, 'cases', Date.now() + '_' + Math.random().toString(36).slice(2, 8)));

  try {
    for (let i = 0; i < tests.length; i++) {
      const t = tests[i];
      const caseDir = ensureDir(path.join(baseDir, 'c' + (i + 1)));
      // 准备输入文件
      if (t.files) {
        for (const [name, content] of Object.entries(t.files)) {
          fs.writeFileSync(path.join(caseDir, name), String(content), 'utf8');
        }
      }

      const run = await runOnce(compiled.exe, t.in, caseDir);
      const reason = run.timeout ? 'TLE' : (run.error ? 'RE' : null);
      if (reason) {
        results.push({ index: i + 1, ok: false, reason, input: t.in, files: t.files || null, expected: t.out || '', actual: run.stdout || (run.error || ''), truncated: Boolean(run.truncated) });
        status = reason;
        continue;
      }

      // 检查输出文件
      let fileOk = true;
      const fileActual = {};
      if (t.checkFiles) {
        for (const [name, want] of Object.entries(t.checkFiles)) {
          const target = path.join(caseDir, name);
          const got = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
          fileActual[name] = got;
          if (normalize(got) !== normalize(want)) fileOk = false;
        }
      }

      const stdoutOk = t.out == null ? true : sameOutput(t.out, run.stdout);
      const ok = stdoutOk && fileOk && run.code === 0;
      const diff = (!ok && t.out != null && run.code === 0) ? firstDiff(t.out, run.stdout) : null;
      results.push({
        index: i + 1, ok,
        reason: ok ? 'AC' : (run.code !== 0 ? 'RE' : 'WA'),
        input: t.in, files: t.files || null,
        expected: t.out != null ? t.out : JSON.stringify(t.checkFiles),
        actual: t.out != null ? run.stdout : JSON.stringify(fileActual),
        checkFiles: t.checkFiles || null,
        fileActual: t.checkFiles ? fileActual : null,
        firstDiff: diff,
        stderr: run.stderr,
      });
      if (!ok && status === 'AC') status = run.code !== 0 ? 'RE' : 'WA';
    }
  } finally {
    try { fs.unlinkSync(compiled.exe); } catch {}
    try { fs.unlinkSync(compiled.cFile); } catch {}
    try { fs.rmSync(baseDir, { recursive: true, force: true }); } catch {}
  }
  return { status, results, message: compiled.message };
}

module.exports = { judge, compile, normalize, normalizeLines, sameOutput, parseGccErrors, firstDiff, GCC };
