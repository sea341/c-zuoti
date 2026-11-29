(() => {
  const $ = (id) => document.getElementById(id);
  const KEY = 'c-practice-progress-v1';
  const API = new URLSearchParams(location.search).get('api') || '';
  const CODE_KEY = (id) => 'c-practice-code-' + id;

  let problems = [];
  let current = null;
  let passed = load();
  let attempted = loadAttempted();

  function loadAttempted() {
    try { return JSON.parse(localStorage.getItem('c-practice-attempted') || '[]'); } catch { return []; }
  }
  function saveAttempted() {
    try { localStorage.setItem('c-practice-attempted', JSON.stringify(attempted)); } catch {}
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(passed)); } catch {}
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderList() {
    const box = $('list');
    box.innerHTML = '';
    let lastChapter = '';
    problems.forEach((p) => {
      if (p.chapter !== lastChapter) {
        const h = document.createElement('div');
        h.className = 'chap';
        h.textContent = p.chapter;
        box.appendChild(h);
        lastChapter = p.chapter;
      }
      const item = document.createElement('div');
      item.className = 'item' + (passed.includes(p.id) ? ' done' : '') + (current && current.id === p.id ? ' active' : '');
      item.innerHTML = `<span class="dot">${passed.includes(p.id) ? '✓' : '○'}</span><span>${esc(p.title)}</span>`;
      item.onclick = () => select(p.id);
      box.appendChild(item);
    });
    $('stat').textContent = `通过 ${passed.length} / ${problems.length}`;
  }

  function select(id) {
    current = problems.find((p) => p.id === id);
    if (!current) return;
    $('empty').classList.add('hidden');
    $('problem').classList.remove('hidden');
    $('result').classList.add('hidden');
    $('answer-box').classList.add('hidden');
    $('status').textContent = '';

    $('p-title').textContent = current.title;
    $('p-chapter').textContent = current.chapter;
    $('p-id').textContent = current.id;
    $('p-desc').textContent = current.desc;
    $('p-in').textContent = current.inputDesc;
    $('p-out').textContent = current.outputDesc;

    $('samples').innerHTML = current.samples.map((s, i) => {
      let leftLabel = '输入';
      let leftText = s.in || '(无)';
      if (s.files) {
        leftLabel = '程序读到的文件';
        leftText = Object.entries(s.files).map(([n, c]) => `${n}:\n${c}`).join('\n\n') || '(空文件)';
      }
      let rightLabel = '输出';
      let rightText = s.out == null ? '' : s.out;
      if (s.checkFiles) {
        rightLabel = '程序应写出的文件';
        rightText = Object.entries(s.checkFiles).map(([n, c]) => `${n}:\n${c}`).join('\n\n') || '(空文件)';
      }
      if (!rightText) rightText = '(结果写入文件，屏幕无输出)';
      return `<div class="sample"><b>样例 ${i + 1} · ${leftLabel}</b><pre>${esc(leftText)}</pre>
        <b style="margin-top:8px">${rightLabel}</b><pre>${esc(rightText)}</pre></div>`;
    }).join('');

    const saved = localStorage.getItem(CODE_KEY(current.id));
    $('editor').value = saved || TEMPLATE;
    renderList();
  }

  const TEMPLATE = `#include <stdio.h>\n\nint main(void)\n{\n    // write your code here\n\n    return 0;\n}\n`;

  $('editor').addEventListener('input', () => {
    if (current) localStorage.setItem(CODE_KEY(current.id), $('editor').value);
  });
  $('editor').addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const t = $('editor');
      const s = t.selectionStart;
      t.value = t.value.slice(0, s) + '    ' + t.value.slice(t.selectionEnd);
      t.selectionStart = t.selectionEnd = s + 4;
    }
  });

  $('run').onclick = async () => {
    if (!current) return;
    const code = $('editor').value;
    if (!code.trim()) { $('status').textContent = '代码是空的'; return; }

    $('run').disabled = true;
    $('status').textContent = '编译运行中…';
    $('result').classList.add('hidden');
    $('answer-box').classList.add('hidden');

    try {
      const res = await fetch(API + '/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: current.id, code }),
      });
      const data = await res.json();
      if (!attempted.includes(current.id)) { attempted.push(current.id); saveAttempted(); }
      showResult(data);
    } catch (err) {
      $('status').textContent = '请求失败：' + err.message;
    } finally {
      $('run').disabled = false;
    }
  };

  function showResult(data) {
    const box = $('result');
    box.classList.remove('hidden');
    const names = { AC: '全部通过', WA: '答案错误', CE: '编译错误', RE: '运行错误', TLE: '超时' };
    const ok = data.status === 'AC';

    if (data.status === 'CE') {
      const src = $('editor').value.split('\n');
      const errs = (data.errors || []).filter((e) => e.level === 'error' || e.level === 'fatal error');
      const list = (errs.length ? errs : (data.errors || [])).map((e) => {
        const codeLine = src[e.line - 1] || '';
        const pad = ' '.repeat(Math.max(0, (e.col || 1) - 1));
        const gutter = String(e.line).length;
        const snippet = codeLine
          ? '<pre>' + e.line + ' | ' + esc(codeLine) + '\n' +
            ' '.repeat(gutter) + ' | ' + esc(pad) + '^</pre>'
          : '';
        return '<div class="case bad"><b>第 ' + e.line + ' 行' +
          (e.col ? ' 第 ' + e.col + ' 列' : '') + '</b>：' + esc(e.message) + snippet + '</div>';
      }).join('');
      box.innerHTML = '<div class="result-head bad">编译错误' +
        (errs.length ? '（' + errs.length + ' 处）' : '') + '</div>' +
        renderDiagnosis(data.diagnosis) + list +
        '<details><summary style="padding:10px 16px;cursor:pointer;color:#66707d">查看 gcc 原始输出</summary>' +
        '<pre class="compile-error">' + esc(data.message || '') + '</pre></details>';
      $('status').textContent = errs.length ? '先改第 ' + errs[0].line + ' 行的语法' : '先改语法，再看行号';
      return;
    }

    const cases = (data.results || []).map((r) => {
      if (r.ok) return '<div class="case ok">用例 ' + r.index + '：通过</div>';
      return renderFail(r, data.results.length);
    }).join('');

    box.innerHTML = `<div class="result-head ${ok ? 'ok' : 'bad'}">${names[data.status] || data.status}</div>${cases}`;
    $('status').textContent = ok ? '做得好，下一题 👍' : '看下面的对比，差在哪一行';

    if (ok && !passed.includes(current.id)) {
      passed.push(current.id);
      save();
      renderList();
    }
  }

  // 把输出拆成行；末尾空行忽略
  function toLines(text) {
    const t = String(text == null ? '' : text).replace(/\r\n/g, '\n').replace(/\n+$/, '');
    return t === '' ? [] : t.split('\n');
  }

  // 一句话结论：最常见的错误直接说破
  function verdict(r) {
    const exp = toLines(r.expected);
    const got = toLines(r.actual);
    if (!got.length && exp.length) return '程序没有任何输出，期望输出 ' + exp.length + ' 行';
    if (!exp.length && got.length) return '不该有输出，但程序输出了 ' + got.length + ' 行';
    if (exp.length !== got.length) return '行数不对：期望 ' + exp.length + ' 行，实际 ' + got.length + ' 行';
    if (r.firstDiff) return '第 ' + r.firstDiff.line + ' 行不同';
    return '输出与期望不一致';
  }

  function renderDiagnosis(list) {
    if (!list || !list.length) return '';
    const items = list.map((d) => {
      return '<div class="diag-item">' +
        '<div class="diag-row"><b>哪里错</b><span>' + esc(d.where || '') + '</span></div>' +
        '<div class="diag-row"><b>怎么改</b><code>' + esc(d.fix || '') + '</code></div>' +
        '<div class="diag-row"><b>为什么</b><span>' + esc(d.why || '') + '</span></div>' +
        '</div>';
    }).join('');
    return '<div class="diag"><div class="diag-title">诊断（自动推断，可能不唯一）</div>' + items + '</div>';
  }

  function renderFail(r, total) {
    const exp = toLines(r.expected);
    const got = toLines(r.actual);
    const n = Math.max(exp.length, got.length);
    const LIMIT = 12;
    const rows = [];
    for (let i = 0; i < Math.min(n, LIMIT); i++) {
      const a = exp[i];
      const b = got[i];
      const same = a === b;
      rows.push('<div class="diff-row' + (same ? '' : ' diff-bad') + '">' +
        '<span class="ln">' + (i + 1) + '</span>' +
        '<span class="cell">' + escapeCell(a) + '</span>' +
        '<span class="cell">' + escapeCell(b) + '</span>' +
        '</div>');
    }
    const more = n > LIMIT ? '<div class="diff-more">后面还有 ' + (n - LIMIT) + ' 行未显示</div>' : '';

    const inputBlock = (r.files && Object.keys(r.files).length)
      ? '<pre class="diff-input">' + esc(Object.entries(r.files).map(([k, v]) => k + ':\n' + v).join('\n\n')) + '</pre>'
      : (r.input ? '<pre class="diff-input">输入：\n' + esc(r.input) + '</pre>' : '');

    const head = '<div class="case bad">' +
      '<div class="case-title">用例 ' + r.index + ' / ' + total + '：' + verdict(r) + '</div>' +
      renderDiagnosis(r.diagnosis) +
      inputBlock +
      '<div class="diff-head"><span class="ln"></span><span>期望输出</span><span>你的输出</span></div>' +
      '<div class="diff">' + rows.join('') + '</div>' + more +
      (r.stderr ? '<pre class="diff-input">程序错误输出：\n' + esc(r.stderr) + '</pre>' : '') +
      '</div>';
    return head;
  }

  function escapeCell(v) {
    if (v === undefined) return '<i class="absent">（没有这一行）</i>';
    if (v === '') return '<i class="absent">（空）</i>';
    return esc(v.replace(/ /g, '\u00a0'));
  }

  $('answer').onclick = async () => {
    if (!current) return;
    const box = $('answer-box');
    if (!box.classList.contains('hidden')) { box.classList.add('hidden'); return; }
    // 先自己写一次，才允许看答案
    if (!attempted.includes(current.id)) {
      $('status').textContent = '先自己写一次并点「运行判题」，再来看参考答案';
      return;
    }
    const res = await fetch(API + '/api/answer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: current.id }),
    });
    const data = await res.json();
    $('answer-code').textContent = data.answer || '';
    box.classList.remove('hidden');
  };

  $('reset').onclick = () => {
    $('editor').value = TEMPLATE;
    if (current) localStorage.setItem(CODE_KEY(current.id), TEMPLATE);
  };

  // 导出 / 导入进度与代码（localStorage 一旦清空就没了，给个备份手段）
  $('export').onclick = () => {
    const codes = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('c-practice-code-')) codes[k.slice('c-practice-code-'.length)] = localStorage.getItem(k);
    }
    const payload = { tool: 'c-practice', version: 1, exported_at: new Date().toISOString(), passed, attempted, codes };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'c-practice-progress.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  $('import').onclick = () => $('import-file').click();
  $('import-file').onchange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data.passed)) { passed = data.passed; save(); }
      if (Array.isArray(data.attempted)) { attempted = data.attempted; saveAttempted(); }
      for (const [id, code] of Object.entries(data.codes || {})) localStorage.setItem(CODE_KEY(id), code);
      renderList();
      if (current) select(current.id);
      $('status').textContent = '已导入：通过 ' + passed.length + ' 题';
    } catch (err) {
      $('status').textContent = '导入失败：' + err.message;
    }
  };

  fetch(API + '/api/problems')
    .then((r) => r.json())
    .then((data) => {
      problems = data.list || [];
      renderList();
      const want = new URLSearchParams(location.search).get('p');
      const target = problems.find((x) => x.id === want);
      if (target) select(target.id);
      else if (problems.length) select(problems[0].id);
    })
    .catch((e) => {
      $('empty').textContent = '加载题目失败：' + e.message;
    });
})();
