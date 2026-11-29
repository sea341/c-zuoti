// 容器内判题脚本：/work 下有 main.c（已编译为 prog）和 tests.json
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const WORK = '/work';

function norm(t) {
  return String(t || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.replace(/[ \t]+$/, ''))
    .join('\n')
    .replace(/\n+$/, '')
    .trim();
}

function runOnce(exe, input, cwd) {
  const LIMIT = 64 * 1024;      // 最多保留 64KB 输出，防止刷爆内存
  return new Promise((resolve) => {
    const child = spawn(exe, [], { cwd, stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '', err = '', done = false;
    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      try { child.kill('SIGKILL'); } catch {}
      resolve({ timeout: true, stdout: out });
    }, 4000);
    child.stdout.on('data', (d) => { if (out.length < LIMIT) out += d.toString(); });
    child.stderr.on('data', (d) => { if (err.length < LIMIT) err += d.toString(); });
    child.stdin.on('error', () => {});
    child.on('close', (code) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve({ code, stdout: out, stderr: err });
    });
    try { child.stdin.end(String(input || '')); } catch {}
  });
}

(async () => {
  const tests = JSON.parse(fs.readFileSync(path.join(WORK, 'tests.json'), 'utf8'));
  const results = [];
  let status = 'AC';
  for (let i = 0; i < tests.length; i++) {
    const t = tests[i];
    const dir = path.join(WORK, 'c' + (i + 1));
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, content] of Object.entries(t.files || {})) {
      fs.writeFileSync(path.join(dir, name), content, 'utf8');
    }
    const r = await runOnce(path.join(WORK, 'prog'), t.in, dir);
    if (r.timeout) {
      results.push({ index: i + 1, ok: false, reason: 'TLE', input: t.in, expected: t.out || '', actual: '' });
      status = 'TLE';
      continue;
    }
    let ok = t.out == null || norm(r.stdout) === norm(t.out);
    let actual = r.stdout;
    if (t.checkFiles) {
      const got = {};
      for (const [name, want] of Object.entries(t.checkFiles)) {
        const p = path.join(dir, name);
        got[name] = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
        if (norm(got[name]) !== norm(want)) ok = false;
      }
      actual = JSON.stringify(got);
    }
    if (r.code !== 0) ok = false;
    let diff = null;
    if (!ok && t.out != null && r.code === 0 && norm(r.stdout) !== norm(t.out)) {
      const a = norm(t.out).split('\n');
      const b = norm(r.stdout).split('\n');
      const n = Math.max(a.length, b.length);
      for (let k = 0; k < n; k++) {
        const ea = a[k] === undefined ? '(没有这一行)' : a[k];
        const eb = b[k] === undefined ? '(没有这一行)' : b[k];
        if (ea !== eb) { diff = { line: k + 1, expected: ea, actual: eb }; break; }
      }
    }
    results.push({
      index: i + 1, ok, reason: ok ? 'AC' : (r.code !== 0 ? 'RE' : 'WA'),
      input: t.in, files: t.files || null,
      expected: t.out != null ? t.out : JSON.stringify(t.checkFiles || {}),
      actual, firstDiff: diff, stderr: r.stderr,
    });
    if (!ok && status === 'AC') status = r.code !== 0 ? 'RE' : 'WA';
  }
  process.stdout.write(JSON.stringify({ status, results, message: '' }));
})();
