// 判题核心（Node 本地 gcc 版与浏览器 WASM 版共用）
// 统一输出规范化、逐行比较、首个差异定位与运行结果判定，保证两种判题引擎口径一致。
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.JudgeCore = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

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

  // 单行比对：行首空白必须完全一致；纯整数严格比对；仅期望值为浮点/科学计数法时启用 1e-6 相对误差
  const FLOAT_LINE_RE = /^[+-]?(?:\d+\.\d*|\.\d+|\d+(?:\.\d*)?[eE][+-]?\d+)$/;
  function sameLine(expectedLine, actualLine) {
    if (expectedLine === actualLine) return true;
    if (expectedLine == null || actualLine == null) return false;
    const leadA = expectedLine.match(/^[ \t]*/)[0];
    const leadB = actualLine.match(/^[ \t]*/)[0];
    if (leadA !== leadB) return false;
    const ta = expectedLine.slice(leadA.length);
    const tb = actualLine.slice(leadB.length);
    if (!FLOAT_LINE_RE.test(ta)) return false;
    const na = Number(ta);
    const nb = Number(tb);
    if (tb !== '' && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(tb) && Number.isFinite(na) && Number.isFinite(nb)) {
      return Math.abs(na - nb) <= 1e-6 * Math.max(1, Math.abs(na));
    }
    return false;
  }

  // 逐行比对：行首空白与整数严格一致，浮点行允许 1e-6 相对误差
  function sameOutput(expected, actual) {
    const a = normalizeLines(expected);
    const b = normalizeLines(actual);
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!sameLine(a[i], b[i])) return false;
    }
    return true;
  }

  // 对比期望输出与实际输出，找出第一处不同的行（与 sameOutput 使用一致的判定规则）
  function firstDiff(expected, actual) {
    const a = normalizeLines(expected);
    const b = normalizeLines(actual);
    const n = Math.max(a.length, b.length);
    for (let i = 0; i < n; i++) {
      const la = a[i];
      const lb = b[i];
      if (!sameLine(la, lb)) {
        return {
          line: i + 1,
          expected: la === undefined ? '(没有这一行)' : la,
          actual: lb === undefined ? '(没有这一行)' : lb,
          expectedLines: a.length, actualLines: b.length,
        };
      }
    }
    return null;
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

  // xcc/wcc 的诊断格式：file(行): [warning: ]信息
  // 下一行是源码，再下一行是以 ^ 开头的定位行
  function parseWccErrors(stderr) {
    const lines = String(stderr || '').replace(/\r\n/g, '\n').split('\n');
    const out = [];
    const re = /^(.*?)\((\d+)\):\s*(?:(warning|error|fatal error):\s*)?(.*)$/;
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(re);
      if (!m) continue;
      const file = m[1].trim();
      const line = Number(m[2]);
      let level = m[3] || 'error';
      let message = m[4].trim();
      let col = 1;
      if (i + 2 < lines.length && /^\s*\^/.test(lines[i + 2])) {
        const caret = lines[i + 2];
        col = Math.max(1, caret.indexOf('^') + 1);
      }
      const rawMessage = message;
      message = normalizeWccMessage(message);
      out.push({ file, line, col, level, message, rawMessage });
    }
    if (!out.length && String(stderr || '').trim()) {
      const first = lines.find((l) => l.trim()) || '编译失败';
      out.push({ file: 'main.c', line: 1, col: 1, level: 'error', message: first.trim(), rawMessage: first.trim() });
    }
    return out;
  }

  // 把 xcc 的 `;' expected 之类写法归一成诊断规则能识别的 gcc 风格
  function normalizeWccMessage(msg) {
    let s = String(msg || '').trim();
    s = s.replace(/`([^']*)'/g, "'$1'");
    const m = s.match(/^'([^']+)' expected$/);
    if (m) s = "expected '" + m[1] + "'";
    return s;
  }

  // 单个用例结果判定（与 runner.js judge 的字段和优先级保持一致）
  // run: { timeout, error, code, stdout, stderr, truncated, files }
  function evaluateCase(test, index, run) {
    const t = test || {};
    const stdout = run && run.stdout != null ? String(run.stdout) : '';
    const stderr = run && run.stderr != null ? String(run.stderr) : '';
    const truncated = Boolean(run && run.truncated);

    if (run && run.timeout) {
      return {
        index: index + 1, ok: false, reason: 'TLE',
        input: t.in, files: t.files || null,
        expected: t.out || '', actual: stdout, truncated: true,
      };
    }
    if (run && run.error) {
      return {
        index: index + 1, ok: false, reason: 'RE',
        input: t.in, files: t.files || null,
        expected: t.out || '', actual: stdout || String(run.error), truncated,
      };
    }

    const fileActual = {};
    let fileOk = true;
    if (t.checkFiles) {
      for (const [name, want] of Object.entries(t.checkFiles)) {
        const got = run && run.files && Object.prototype.hasOwnProperty.call(run.files, name)
          ? String(run.files[name] == null ? '' : run.files[name])
          : '';
        fileActual[name] = got;
        if (normalize(got) !== normalize(want)) fileOk = false;
      }
    }

    const stdoutOk = t.out == null ? true : sameOutput(t.out, stdout);
    const exitCode = run && typeof run.code === 'number' ? run.code : 0;
    const ok = stdoutOk && fileOk && exitCode === 0;
    const diff = (!ok && t.out != null && exitCode === 0) ? firstDiff(t.out, stdout) : null;
    return {
      index: index + 1, ok,
      reason: ok ? 'AC' : (exitCode !== 0 ? 'RE' : 'WA'),
      input: t.in, files: t.files || null,
      expected: t.out != null ? t.out : JSON.stringify(t.checkFiles),
      actual: t.out != null ? stdout : JSON.stringify(fileActual),
      checkFiles: t.checkFiles || null,
      fileActual: t.checkFiles ? fileActual : null,
      firstDiff: diff,
      stderr,
      ...(truncated ? { truncated: true } : {}),
    };
  }

  // 汇总全部用例状态：空用例必须拦下，避免零用例误判 AC
  function summarizeResults(results) {
    if (!Array.isArray(results) || results.length === 0) return 'RE';
    let status = 'AC';
    for (const r of results) {
      if (!r.ok && status === 'AC') status = r.reason || 'WA';
    }
    return status;
  }

  return {
    normalizeLines, normalize, sameOutput, firstDiff,
    parseGccErrors, parseWccErrors, normalizeWccMessage,
    evaluateCase, summarizeResults,
  };
});
