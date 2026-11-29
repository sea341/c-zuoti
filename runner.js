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

// 逐行去掉行尾空白、去掉结尾空行，统一 \n
function normalize(text) {
  return String(text || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n+$/g, '')
    .trim();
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

  const result = spawnSync(GCC, ['-std=c11', '-O2', '-Wall', '-o', exeFile, cFile], {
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

function runOnce(exe, input, cwd, timeoutMs = 4000) {
  return new Promise((resolve) => {
    const child = spawn(exe, [], { cwd, stdio: ['pipe', 'pipe', 'pipe'] });
    let out = Buffer.alloc(0);
    let err = Buffer.alloc(0);
    let finished = false;
    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      try { child.kill('SIGKILL'); } catch {}
      resolve({ timeout: true, stdout: out.toString('utf8'), stderr: err.toString('utf8') });
    }, timeoutMs);

    child.stdout.on('data', (d) => { out = Buffer.concat([out, d]); });
    child.stderr.on('data', (d) => { err = Buffer.concat([err, d]); });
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
      resolve({ code, stdout: out.toString('utf8'), stderr: err.toString('utf8') });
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
  const baseDir = ensureDir(path.join(WORK, 'cases', String(Date.now())));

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
        results.push({ index: i + 1, ok: false, reason, input: t.in, files: t.files || null, expected: t.out || '', actual: run.stdout || (run.error || '') });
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

      const stdoutOk = t.out == null ? true : normalize(run.stdout) === normalize(t.out);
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

module.exports = { judge, compile, normalize, parseGccErrors, firstDiff, GCC };
