(() => {
  const $ = (id) => document.getElementById(id);
  const KEY = 'c-practice-progress-v1';
  const API = new URLSearchParams(location.search).get('api') || '';
  const CODE_KEY = (id) => 'c-practice-code-' + id;

  let problems = [];
  let current = null;
  let passed = load();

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
        (errs.length ? '（' + errs.length + ' 处）' : '') + '</div>' + list +
        '<details><summary style="padding:10px 16px;cursor:pointer;color:#66707d">查看 gcc 原始输出</summary>' +
        '<pre class="compile-error">' + esc(data.message || '') + '</pre></details>';
      $('status').textContent = errs.length ? '先改第 ' + errs[0].line + ' 行的语法' : '先改语法，再看行号';
      return;
    }

    const cases = (data.results || []).map((r) => {
      const head = `<div class="case ${r.ok ? 'ok' : 'bad'}">用例 ${r.index}：${r.ok ? '通过' : (names[r.reason] || '未通过')}`;
      if (r.ok) return head + '</div>';
      const parts = [];
      if (r.files) {
        const text = Object.entries(r.files).map(([n, c]) => `${n}:\n${c}`).join('\n\n');
        parts.push(`<pre>程序读到的文件：\n${esc(text)}</pre>`);
      } else if (r.input) {
        parts.push(`<pre>输入：\n${esc(r.input)}</pre>`);
      }
      parts.push(`<pre>期望：\n${esc(r.expected)}</pre>`);
      parts.push(`<pre>实际：\n${esc(r.actual || '(无输出)')}</pre>`);
      if (r.firstDiff) {
        parts.push('<pre>第一处不同在第 ' + r.firstDiff.line + ' 行\n' +
          '期望：' + esc(r.firstDiff.expected) + '\n' +
          '实际：' + esc(r.firstDiff.actual) + '</pre>');
      }
      if (r.stderr) parts.push(`<pre>错误输出：\n${esc(r.stderr)}</pre>`);
      return head + parts.join('') + '</div>';
    }).join('');

    box.innerHTML = `<div class="result-head ${ok ? 'ok' : 'bad'}">${names[data.status] || data.status}</div>${cases}`;
    $('status').textContent = ok ? '做得好，下一题 👍' : '对照用例看看差在哪';

    if (ok && !passed.includes(current.id)) {
      passed.push(current.id);
      save();
      renderList();
    }
  }

  $('answer').onclick = async () => {
    if (!current) return;
    const box = $('answer-box');
    if (!box.classList.contains('hidden')) { box.classList.add('hidden'); return; }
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
