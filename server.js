// C 语言练习器 · 本地服务（零依赖，只用 Node 内置模块）
const http = require('http');
const fs = require('fs');
const path = require('path');
const { judge } = require('./runner');
const { publicList, getProblem } = require('./problems');

const PORT = Number(process.env.PORT || 8907);
const PUBLIC = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };

function sendJson(res, code, obj) {
  const body = Buffer.from(JSON.stringify(obj), 'utf8');
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': body.length });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > 512 * 1024) { reject(new Error('请求体过大')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const p = url.pathname;

  // 防跨站请求：只接受本机页面发来的请求，防止恶意网页让本机编译运行任意代码
  const origin = req.headers.origin;
  const host = req.headers.host || '';
  const allowedHost = /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host);
  const allowedOrigin = !origin || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin);
  if (!allowedHost || !allowedOrigin) {
    return sendJson(res, 403, { error: '只接受本机页面请求' });
  }

  try {
    if (req.method === 'GET' && (p === '/' || p === '/index.html')) {
      const file = path.join(PUBLIC, 'index.html');
      const data = fs.readFileSync(file);
      res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store' });
      return res.end(data);
    }
    if (req.method === 'GET' && (p === '/app.js' || p === '/style.css')) {
      const file = path.join(PUBLIC, p.slice(1));
      if (!fs.existsSync(file)) return sendJson(res, 404, { error: 'not found' });
      const data = fs.readFileSync(file);
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)], 'Cache-Control': 'no-store' });
      return res.end(data);
    }
    if (req.method === 'GET' && p === '/api/problems') {
      return sendJson(res, 200, { list: publicList() });
    }
    if (req.method === 'POST' && p === '/api/judge') {
      // 必须是 JSON 请求：简单跨站请求（text/plain）会被这里挡住
      const ctype = String(req.headers['content-type'] || '');
      if (!ctype.includes('application/json')) {
        return sendJson(res, 415, { error: '需要 Content-Type: application/json' });
      }
      const body = JSON.parse(await readBody(req) || '{}');
      const problem = getProblem(body.id);
      if (!problem) return sendJson(res, 404, { error: '题目不存在' });
      if (typeof body.code !== 'string' || !body.code.trim()) {
        return sendJson(res, 400, { error: '代码为空' });
      }
      const result = await judge(body.code, problem.tests);
      const { diagnoseCompile, diagnoseWrong } = require('./diagnose');
      if (result.status === 'CE') {
        result.diagnosis = diagnoseCompile(result.errors || [], body.code);
      } else {
        for (const r of result.results || []) {
          if (r.ok) continue;
          r.diagnosis = diagnoseWrong({
            code: body.code, expected: r.expected, actual: r.actual, input: r.input,
          });
        }
      }
      return sendJson(res, 200, result);
    }
    if (req.method === 'POST' && p === '/api/answer') {
      const body = JSON.parse(await readBody(req) || '{}');
      const problem = getProblem(body.id);
      if (!problem) return sendJson(res, 404, { error: '题目不存在' });
      return sendJson(res, 200, { answer: problem.answer });
    }
    sendJson(res, 404, { error: 'not found' });
  } catch (err) {
    sendJson(res, 500, { error: String(err && err.message || err) });
  }
});

function openBrowser(url) {
  if (process.env.NO_OPEN) return;
  try {
    const cmd = process.platform === 'win32'
      ? `start "" ${url}`
      : (process.platform === 'darwin' ? `open ${url}` : `xdg-open ${url}`);
    require('child_process').exec(cmd);
  } catch (e) {
    console.log('（自动打开浏览器失败，请手动访问上面的地址）');
  }
}

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    const url = `http://127.0.0.1:${PORT}/`;
    const probe = http.get(`${url}api/problems`, (res) => {
      res.resume();
      if (res.statusCode === 200) {
        console.log(`C 语言练习器已在运行： ${url}`);
        console.log('已直接为你打开浏览器（若刚更新过题库，请先关掉旧的黑框窗口再重新双击启动）。');
        openBrowser(url);
        process.exit(0);
      } else {
        console.error(`端口 ${PORT} 已被其他程序占用，请换端口启动（例如：set PORT=9000 && node server.js）。`);
        process.exit(1);
      }
    });
    probe.on('error', () => {
      console.error(`端口 ${PORT} 已被其他程序占用，请换端口启动（例如：set PORT=9000 && node server.js）。`);
      process.exit(1);
    });
    return;
  }
  console.error('服务启动失败：', err && err.message || err);
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${PORT}/`;
  console.log(`C 语言练习器已启动： ${url}`);
  console.log('按 Ctrl+C 关闭');
  openBrowser(url);
});
