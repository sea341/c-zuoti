(() => {
  const $ = (id) => document.getElementById(id);
  const KEY = 'c-practice-progress-v1';
  const ATTEMPTED_KEY = 'c-practice-attempted';
  const COLLAPSED_KEY = 'c-practice-collapsed-v1';
  const LAST_KEY = 'c-practice-last-id';
  const CODE_PREFIX = 'c-practice-code-';
  const CODE_KEY = (id) => CODE_PREFIX + id;
  const API = new URLSearchParams(location.search).get('api') || '';
  const STATIC_MODE = window.__STATIC_MODE__ === true;
  const STATIC_DATA = STATIC_MODE && window.__CPRACTICE_STATIC__ ? window.__CPRACTICE_STATIC__ : null;
  const STATIC_SUBTITLE = '12 章循序渐进 · 浏览器内 WASM 编译判题 · 首次运行自动加载编译器';
  const LEVEL_NAME = { 1: '基础', 2: '进阶', 3: '挑战' };
  let staticJudge = null;

  function getStaticJudge() {
    if (!staticJudge) {
      if (!window.WasmJudge || typeof window.WasmJudge.BrowserWasmJudge !== 'function') {
        throw new Error('浏览器内判题脚本未加载');
      }
      staticJudge = new window.WasmJudge.BrowserWasmJudge({
        xccBase: (STATIC_DATA && STATIC_DATA.xccBase) || './xcc/',
        workerUrl: (STATIC_DATA && STATIC_DATA.workerUrl) || './wasm-judge-worker.js',
        compileTimeoutMs: 8000,
        runTimeoutMs: 4000,
      });
    }
    return staticJudge;
  }

  if (STATIC_MODE) {
    const sub = $('brand-sub');
    if (sub) sub.textContent = STATIC_SUBTITLE;
  }
  const TEMPLATE = `#include <stdio.h>\n\nint main(void)\n{\n    // write your code here\n\n    return 0;\n}\n`;

  // -------------------------------------------------------------------------
  // 安全存储封装：localStorage 不可用或写满时降级到内存，并提示未持久化
  // -------------------------------------------------------------------------
  const memStore = new Map();
  let storageOk = true;
  let storageWarned = false;

  function setStatus(msg) {
    const el = $('status');
    if (!el) return;
    if (!storageOk) msg = msg ? (msg + ' · 当前修改未持久化') : '当前修改未持久化';
    el.textContent = msg;
  }
  function storageFail() {
    storageOk = false;
    if (!storageWarned) {
      storageWarned = true;
      const el = $('status');
      if (el && !el.textContent.includes('未持久化')) {
        el.textContent = el.textContent ? (el.textContent + ' · 当前修改未持久化') : '当前修改未持久化';
      }
    }
  }
  function initStorage() {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('c-practice-')) {
          const v = localStorage.getItem(k);
          if (v != null) memStore.set(k, v);
        }
      }
    } catch { storageFail(); }
    try {
      const probe = '__c_practice_probe__';
      localStorage.setItem(probe, '1');
      localStorage.removeItem(probe);
    } catch { storageFail(); }
  }
  function storeGet(k) {
    if (storageOk) {
      try {
        const v = localStorage.getItem(k);
        if (v != null) memStore.set(k, v);
        return v;
      } catch { storageFail(); }
    }
    return memStore.has(k) ? memStore.get(k) : null;
  }
  function storeSet(k, v) {
    v = String(v);
    memStore.set(k, v);
    if (storageOk) {
      try { localStorage.setItem(k, v); return true; } catch { storageFail(); return false; }
    }
    return false;
  }
  function storeRemove(k) {
    memStore.delete(k);
    if (storageOk) {
      try { localStorage.removeItem(k); return true; } catch { storageFail(); return false; }
    }
    return false;
  }
  function forceSet(k, v) {
    v = String(v);
    memStore.set(k, v);
    try { localStorage.setItem(k, v); } catch { storageFail(); }
  }
  function forceRemove(k) {
    memStore.delete(k);
    try { localStorage.removeItem(k); } catch { storageFail(); }
  }
  function listKeysWithPrefix(prefix) {
    const keys = new Set();
    if (storageOk) {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(prefix)) keys.add(k);
        }
      } catch { storageFail(); }
    }
    for (const k of memStore.keys()) if (k.startsWith(prefix)) keys.add(k);
    return [...keys];
  }
  function loadArray(k) {
    const raw = storeGet(k);
    if (raw == null) return [];
    let data;
    try { data = JSON.parse(raw); } catch { return []; }
    if (!Array.isArray(data)) return [];
    const out = [];
    const seen = new Set();
    for (const item of data) {
      if (typeof item !== 'string' || item === '') continue;
      if (seen.has(item)) continue;
      seen.add(item);
      out.push(item);
    }
    return out;
  }
  function collectCodes() {
    const codes = {};
    for (const k of listKeysWithPrefix(CODE_PREFIX)) {
      const v = storeGet(k);
      if (v != null) codes[k.slice(CODE_PREFIX.length)] = v;
    }
    return codes;
  }

  initStorage();

  let problems = [];
  let problemIds = new Set();
  let current = null;
  let passed = loadArray(KEY);
  let attempted = loadArray(ATTEMPTED_KEY);
  let collapsed = new Set(loadArray(COLLAPSED_KEY));
  let filterCollapsed = new Set();
  let passedSet = new Set();
  let filterStatus = 'all';
  let filterLevel = 0;
  let searchText = '';
  let judgeSeq = 0;
  let answerSeq = 0;
  let lastLineCount = -1;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function normalizeLevel(level) {
    const n = Number(level);
    return n === 1 || n === 2 || n === 3 ? n : 1;
  }

  function rebuildPassedSet() {
    passedSet = new Set(passed.filter((id) => problemIds.has(id)));
  }
  function prepareProgress() {
    problemIds = new Set(problems.map((p) => p.id));
    rebuildPassedSet();
    let changed = false;
    for (const id of passed) {
      if (!attempted.includes(id)) { attempted.push(id); changed = true; }
    }
    if (changed) storeSet(ATTEMPTED_KEY, JSON.stringify(attempted));
  }
  function recordAttempt(id) {
    if (!attempted.includes(id)) {
      attempted.push(id);
      storeSet(ATTEMPTED_KEY, JSON.stringify(attempted));
    }
  }
  function recordPassed(id) {
    let changed = false;
    if (!passed.includes(id)) {
      passed.push(id);
      storeSet(KEY, JSON.stringify(passed));
      changed = true;
    }
    if (problemIds.has(id) && !passedSet.has(id)) {
      passedSet.add(id);
      changed = true;
    }
    if (changed) renderList();
  }

  function filteredProblems() {
    const q = searchText.trim().toLowerCase();
    return problems.filter((p) => {
      const done = passedSet.has(p.id);
      if (filterStatus === 'done' && !done) return false;
      if (filterStatus === 'todo' && done) return false;
      const lv = normalizeLevel(p.level);
      if (filterLevel && lv !== filterLevel) return false;
      if (q) {
        const hay = `${p.id} ${p.title} ${p.chapter} ${p.desc || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getNavTargets() {
    const visible = filteredProblems();
    const result = { prev: null, next: null, visible };
    if (!current || !visible.length) return result;
    const idx = visible.findIndex((p) => p.id === current.id);
    if (idx >= 0) {
      result.prev = visible[idx - 1] || null;
      result.next = visible[idx + 1] || null;
      return result;
    }
    const order = new Map(problems.map((p, i) => [p.id, i]));
    const ci = order.get(current.id);
    if (ci === undefined) return result;
    for (const p of visible) {
      const pi = order.get(p.id);
      if (pi < ci) result.prev = p;
      else if (pi > ci && !result.next) result.next = p;
    }
    return result;
  }

  function updateNavButtons() {
    const nav = getNavTargets();
    $('prev-btn').disabled = !nav.prev;
    $('next-btn').disabled = !nav.next;
  }

  function syncGutterSize() {
    const ed = $('editor');
    const gutter = $('gutter');
    if (!ed || !gutter) return;
    gutter.style.height = ed.clientHeight + 'px';
  }

  function updateGutter() {
    const ed = $('editor');
    const gutter = $('gutter');
    const lines = ed.value.split('\n').length;
    if (lines !== lastLineCount) {
      lastLineCount = lines;
      let out = '';
      for (let i = 1; i <= lines; i++) out += (i > 1 ? '\n' : '') + i;
      gutter.textContent = out;
    }
    gutter.scrollTop = ed.scrollTop;
    syncGutterSize();
  }

  function renderList() {
    const box = $('list');
    box.innerHTML = '';
    const visible = filteredProblems();
    const isFiltering = Boolean(searchText.trim() || filterStatus !== 'all' || filterLevel !== 0);
    if (!isFiltering && filterCollapsed.size) filterCollapsed.clear();

    // 按章节分组（保持原题库章节顺序）
    const chapTotals = new Map();
    const chapDone = new Map();
    for (const p of problems) {
      chapTotals.set(p.chapter, (chapTotals.get(p.chapter) || 0) + 1);
      if (passedSet.has(p.id)) chapDone.set(p.chapter, (chapDone.get(p.chapter) || 0) + 1);
    }

    const groups = [];
    const groupMap = new Map();
    for (const p of visible) {
      if (!groupMap.has(p.chapter)) {
        const g = { chapter: p.chapter, items: [] };
        groupMap.set(p.chapter, g);
        groups.push(g);
      }
      groupMap.get(p.chapter).items.push(p);
    }

    if (!groups.length) {
      const empty = document.createElement('div');
      empty.className = 'list-empty';
      empty.textContent = '没有匹配的题目，换个关键词或筛选条件试试';
      box.appendChild(empty);
    } else {
      for (const g of groups) {
        const total = chapTotals.get(g.chapter) || g.items.length;
        const doneCount = chapDone.get(g.chapter) || 0;
        const pct = total ? Math.round((doneCount / total) * 100) : 0;
        const collapseSet = isFiltering ? filterCollapsed : collapsed;
        const isCollapsed = collapseSet.has(g.chapter);

        const wrap = document.createElement('div');
        wrap.className = 'chap-group' + (isCollapsed ? ' collapsed' : '');

        const head = document.createElement('div');
        head.className = 'chap-head';
        head.innerHTML =
          `<div class="chap-left"><span class="chap-arrow">${isCollapsed ? '▸' : '▾'}</span>` +
          `<span class="chap-name" title="${esc(g.chapter)}">${esc(g.chapter)}</span></div>` +
          `<span class="chap-stat${doneCount === total ? ' all-done' : ''}">${doneCount}/${total}</span>`;
        head.onclick = () => {
          if (collapseSet.has(g.chapter)) collapseSet.delete(g.chapter);
          else collapseSet.add(g.chapter);
          if (!isFiltering) storeSet(COLLAPSED_KEY, JSON.stringify([...collapsed]));
          renderList();
        };
        wrap.appendChild(head);

        const bar = document.createElement('div');
        bar.className = 'chap-bar';
        bar.innerHTML = `<div class="chap-bar-fill" style="width:${pct}%"></div>`;
        wrap.appendChild(bar);

        const itemsBox = document.createElement('div');
        itemsBox.className = 'chap-items';
        for (const p of g.items) {
          const lv = normalizeLevel(p.level);
          const done = passedSet.has(p.id);
          const item = document.createElement('div');
          item.className = 'item' + (done ? ' done' : '') + (current && current.id === p.id ? ' active' : '');
          item.innerHTML =
            `<span class="dot">${done ? '✓' : '○'}</span>` +
            `<span class="item-title" title="${esc(p.title)}">${esc(p.title)}</span>` +
            `<span class="lv lv-${lv}">${LEVEL_NAME[lv] || '基础'}</span>`;
          item.onclick = () => select(p.id);
          itemsBox.appendChild(item);
        }
        wrap.appendChild(itemsBox);
        box.appendChild(wrap);
      }
    }

    $('stat').textContent = `通过 ${passedSet.size} / ${problems.length}`;
    updateNavButtons();
  }

  function select(id, opts = {}) {
    current = problems.find((p) => p.id === id);
    if (!current) return;
    const fromInit = Boolean(opts.fromInit);
    // 主动选题时自动展开所属章节；初始化时不覆盖用户已有的折叠状态
    if (!fromInit) {
      if (collapsed.has(current.chapter)) {
        collapsed.delete(current.chapter);
        storeSet(COLLAPSED_KEY, JSON.stringify([...collapsed]));
      }
      if (filterCollapsed.has(current.chapter)) filterCollapsed.delete(current.chapter);
    }
    storeSet(LAST_KEY, current.id);
    judgeSeq++;
    answerSeq++;
    $('run').disabled = false;
    $('answer').disabled = false;
    $('empty').classList.add('hidden');
    $('problem').classList.remove('hidden');
    $('result').classList.add('hidden');
    $('answer-box').classList.add('hidden');
    setStatus('');

    const lv = normalizeLevel(current.level);
    $('p-title').textContent = current.title;
    $('p-chapter').textContent = current.chapter;
    $('p-level').textContent = LEVEL_NAME[lv] || '基础';
    $('p-level').className = 'tag lv-' + lv;
    $('p-id').textContent = current.id;
    $('p-desc').textContent = current.desc;
    $('p-in').textContent = current.inputDesc;
    $('p-out').textContent = current.outputDesc;

    $('samples').innerHTML = (current.samples || []).map((s, i) => {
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
      return `<div class="sample"><b>样例 ${i + 1} · ${leftLabel}</b><pre>${esc(leftText)}</pre>` +
        `<b style="margin-top:8px">${rightLabel}</b><pre>${esc(rightText)}</pre></div>`;
    }).join('');

    const saved = storeGet(CODE_KEY(current.id));
    $('editor').value = saved ?? TEMPLATE;
    updateGutter();
    renderList();
    const content = document.querySelector('.content');
    if (content) content.scrollTop = 0;
    if (!fromInit && window.matchMedia && window.matchMedia('(max-width: 820px)').matches && $('problem').scrollIntoView) {
      $('problem').scrollIntoView({ block: 'start' });
    }
  }

  $('editor').addEventListener('input', () => {
    if (current) storeSet(CODE_KEY(current.id), $('editor').value);
    updateGutter();
  });
  $('editor').addEventListener('scroll', () => {
    $('gutter').scrollTop = $('editor').scrollTop;
  });
  $('editor').addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const t = $('editor');
      const s = t.selectionStart;
      t.value = t.value.slice(0, s) + '    ' + t.value.slice(t.selectionEnd);
      t.selectionStart = t.selectionEnd = s + 4;
      if (current) storeSet(CODE_KEY(current.id), t.value);
      updateGutter();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!$('run').disabled) $('run').click();
    }
  });

  $('prev-btn').onclick = () => {
    if (!current) return;
    const nav = getNavTargets();
    if (nav.prev) select(nav.prev.id);
  };
  $('next-btn').onclick = () => {
    if (!current) return;
    const nav = getNavTargets();
    if (nav.next) select(nav.next.id);
  };

  $('search').addEventListener('input', (e) => {
    searchText = e.target.value || '';
    renderList();
  });
  $('status-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    filterStatus = btn.dataset.status || 'all';
    for (const b of $('status-filters').querySelectorAll('.chip')) b.classList.toggle('active', b === btn);
    renderList();
  });
  $('level-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    filterLevel = Number(btn.dataset.level || 0);
    for (const b of $('level-filters').querySelectorAll('.chip')) b.classList.toggle('active', b === btn);
    renderList();
  });

  $('run').onclick = async () => {
    if (!current) return;
    const problemId = current.id;
    const code = $('editor').value;
    if (!code.trim()) { setStatus('代码是空的'); return; }
    const tests = Array.isArray(current.tests) ? current.tests : null;
    const seq = ++judgeSeq;
    const runBtn = $('run');
    runBtn.disabled = true;
    if (STATIC_MODE) {
      let judge = null;
      try { judge = getStaticJudge(); } catch (err) {
        setStatus('浏览器内判题初始化失败：' + (err && err.message ? err.message : err));
        runBtn.disabled = false;
        return;
      }
      setStatus(judge.hasLoadedAssets()
        ? '浏览器内 WASM 编译运行中…'
        : '首次运行：正在加载浏览器内编译器（约 0.5 MB）…');
    } else {
      setStatus('编译运行中…');
    }
    $('result').classList.add('hidden');
    $('answer-box').classList.add('hidden');
    const isCurrentRequest = () => seq === judgeSeq && current && current.id === problemId;

    try {
      if (STATIC_MODE) {
        if (!tests || !tests.length) {
          if (isCurrentRequest()) setStatus('题库数据缺少测试用例，无法判题');
          return;
        }
        const data = await getStaticJudge().judge(code, tests);
        if (!data || typeof data !== 'object') {
          if (isCurrentRequest()) setStatus('浏览器内判题返回格式错误');
          return;
        }
        if (data.error && !data.status) {
          if (isCurrentRequest()) setStatus(String(data.error));
          return;
        }
        // 进度始终按提交时的题目 ID 记录，过期响应不更新当前题目界面
        recordAttempt(problemId);
        if (data.status === 'AC') recordPassed(problemId);
        if (isCurrentRequest()) showResult(data, { id: problemId, code });
        return;
      }

      const res = await fetch(API + '/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: problemId, code }),
      });
      let data = null;
      try { data = await res.json(); } catch { /* 非 JSON 响应按 HTTP 错误处理 */ }
      if (!res.ok) {
        if (isCurrentRequest()) setStatus((data && data.error) || ('请求失败：HTTP ' + res.status));
        return;
      }
      if (!data || typeof data !== 'object') {
        if (isCurrentRequest()) setStatus('服务器返回格式错误');
        return;
      }
      if (data.error && !data.status) {
        if (isCurrentRequest()) setStatus(String(data.error));
        return;
      }
      // 进度始终按提交时的题目 ID 记录，过期响应不更新当前题目界面
      recordAttempt(problemId);
      if (data.status === 'AC') recordPassed(problemId);
      if (isCurrentRequest()) showResult(data, { id: problemId, code });
    } catch (err) {
      if (isCurrentRequest()) {
        setStatus((STATIC_MODE ? '浏览器内判题失败：' : '请求失败：') + (err && err.message ? err.message : err));
      }
    } finally {
      if (isCurrentRequest()) runBtn.disabled = false;
    }
  };

  function showResult(data, submitted) {
    const box = $('result');
    box.classList.remove('hidden');
    const names = { AC: '全部通过', WA: '答案错误', CE: '编译错误', RE: '运行错误', TLE: '超时' };
    const ok = data.status === 'AC';

    if (data.status === 'CE') {
      const src = String(submitted.code || '').split('\n');
      const errs = (data.errors || []).filter((e) => e.level === 'error' || e.level === 'fatal error');
      const list = (errs.length ? errs : (data.errors || [])).map((e) => {
        const external = STATIC_MODE && e.file && e.file !== 'main.c' && !/(^|[\\/])main\.c$/.test(e.file);
        const codeLine = external ? '' : (src[e.line - 1] || '');
        const pad = ' '.repeat(Math.max(0, (e.col || 1) - 1));
        const gutter = String(e.line).length;
        const snippet = codeLine
          ? '<pre>' + e.line + ' | ' + esc(codeLine) + '\n' +
            ' '.repeat(gutter) + ' | ' + esc(pad) + '^</pre>'
          : '';
        const where = external
          ? esc(e.file) + ' 第 ' + e.line + ' 行' + (e.col ? ' 第 ' + e.col + ' 列' : '')
          : '第 ' + e.line + ' 行' + (e.col ? ' 第 ' + e.col + ' 列' : '');
        return '<div class="case bad"><b>' + where + '</b>：' + esc(e.message) + snippet + '</div>';
      }).join('');
      const compilerLabel = STATIC_MODE ? '浏览器内编译器' : 'gcc';
      box.innerHTML = '<div class="result-head bad">编译错误' +
        (errs.length ? '（' + errs.length + ' 处）' : '') + '</div>' +
        renderDiagnosis(data.diagnosis) + list +
        '<details><summary style="padding:10px 16px;cursor:pointer;color:#66707d">查看 ' + compilerLabel + ' 原始输出</summary>' +
        '<pre class="compile-error">' + esc(data.message || '') + '</pre></details>';
      setStatus(errs.length ? '先改第 ' + errs[0].line + ' 行的语法' : '先改语法，再看行号');
      return;
    }

    const results = Array.isArray(data.results) ? data.results : [];
    const totalTests = Number.isInteger(data.totalTests) && data.totalTests > 0 ? data.totalTests : results.length;
    const cases = results.map((r) => {
      if (r.ok) return '<div class="case ok">用例 ' + r.index + '：通过</div>';
      return renderFail(r, totalTests);
    }).join('');

    box.innerHTML = `<div class="result-head ${ok ? 'ok' : 'bad'}">${names[data.status] || data.status}</div>${cases}`;
    if (ok) {
      const nav = getNavTargets();
      setStatus(nav.next ? '全部通过，可以点右上角进入下一题' : '全部通过，当前筛选范围已完成');
    } else {
      setStatus('看下面的对比，差在哪一行');
    }
  }

  function toLines(text) {
    const t = String(text == null ? '' : text).replace(/\r\n/g, '\n').replace(/\n+$/, '');
    return t === '' ? [] : t.split('\n');
  }

  function verdict(r) {
    if (r.reason === 'TLE') return '运行超时（可能出现死循环或算法过慢）';
    if (r.reason === 'RE') return '程序运行异常退出（可能数组越界、除零或非法指针）';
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

    return '<div class="case bad">' +
      '<div class="case-title">用例 ' + r.index + ' / ' + total + '：' + verdict(r) + '</div>' +
      renderDiagnosis(r.diagnosis) +
      inputBlock +
      '<div class="diff-head"><span class="ln"></span><span>期望输出</span><span>你的输出</span></div>' +
      '<div class="diff">' + rows.join('') + '</div>' + more +
      (r.stderr ? '<pre class="diff-input">程序错误输出：\n' + esc(r.stderr) + '</pre>' : '') +
      '</div>';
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
    const problemId = current.id;
    if (!attempted.includes(problemId)) {
      setStatus('先自己写一次并点「运行判题」，再来看参考答案');
      return;
    }
    if (STATIC_MODE) {
      const answers = STATIC_DATA && STATIC_DATA.answers;
      const answer = answers && Object.prototype.hasOwnProperty.call(answers, problemId) ? answers[problemId] : null;
      if (typeof answer !== 'string') {
        setStatus('获取参考答案失败：静态题库中没有该题答案');
        return;
      }
      answerSeq++;
      $('answer-code').textContent = answer;
      box.classList.remove('hidden');
      setStatus('');
      return;
    }
    const seq = ++answerSeq;
    const btn = $('answer');
    btn.disabled = true;
    setStatus('正在获取参考答案…');
    const isCurrentRequest = () => seq === answerSeq && current && current.id === problemId;

    try {
      const res = await fetch(API + '/api/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: problemId }),
      });
      let data = null;
      try { data = await res.json(); } catch { /* 非 JSON 响应按 HTTP 错误处理 */ }
      if (!res.ok) {
        if (isCurrentRequest()) setStatus((data && data.error) || ('请求失败：HTTP ' + res.status));
        return;
      }
      if (!data || typeof data !== 'object') {
        if (isCurrentRequest()) setStatus('服务器返回格式错误');
        return;
      }
      if (data.error) {
        if (isCurrentRequest()) setStatus('获取参考答案失败：' + data.error);
        return;
      }
      if (typeof data.answer !== 'string') {
        if (isCurrentRequest()) setStatus('参考答案返回格式错误');
        return;
      }
      if (!isCurrentRequest()) return;
      $('answer-code').textContent = data.answer;
      box.classList.remove('hidden');
      setStatus('');
    } catch (err) {
      if (isCurrentRequest()) setStatus('获取参考答案失败：' + (err && err.message ? err.message : err));
    } finally {
      if (isCurrentRequest()) btn.disabled = false;
    }
  };

  $('reset').onclick = () => {
    const ed = $('editor');
    if (ed.value !== TEMPLATE) {
      if (!confirm('确定要恢复默认模板吗？当前编辑器中的代码修改将丢失。')) return;
    }
    ed.value = TEMPLATE;
    if (current) storeSet(CODE_KEY(current.id), TEMPLATE);
    updateGutter();
    setStatus('已恢复默认模板');
  };

  $('export').onclick = () => {
    const codes = collectCodes();
    const payload = {
      tool: 'c-practice', version: 1, exported_at: new Date().toISOString(),
      passed, attempted, codes,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'c-practice-progress.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }
  function validateIdList(v, name) {
    if (!Array.isArray(v)) throw new Error(name + ' 必须是数组');
    const out = [];
    const seen = new Set();
    for (const item of v) {
      if (typeof item !== 'string' || !item) throw new Error(name + ' 含有非法题号');
      if (!seen.has(item)) { seen.add(item); out.push(item); }
    }
    return out;
  }
  function validateCodes(v) {
    if (!isPlainObject(v)) throw new Error('codes 必须是对象');
    const out = {};
    for (const [id, code] of Object.entries(v)) {
      if (typeof id !== 'string' || !id) throw new Error('codes 含有非法题号');
      if (typeof code !== 'string') throw new Error('题号 ' + id + ' 的代码必须是字符串');
      out[id] = code;
    }
    return out;
  }
  function parseImportPayload(data) {
    if (!isPlainObject(data)) throw new Error('文件内容不是 JSON 对象');
    if (data.tool !== 'c-practice') throw new Error('不是本工具导出的进度文件');
    if (data.version !== 1) throw new Error('不支持的版本：' + String(data.version));
    const nextPassed = validateIdList(data.passed, 'passed');
    const nextAttempted = validateIdList(data.attempted, 'attempted');
    const nextCodes = validateCodes(data.codes);
    for (const id of nextPassed) {
      if (!nextAttempted.includes(id)) nextAttempted.push(id);
    }
    return { passed: nextPassed, attempted: nextAttempted, codes: nextCodes };
  }
  function applyImportState(next) {
    const wasOk = storageOk;
    const old = { passed: passed.slice(), attempted: attempted.slice(), codes: collectCodes() };
    let failed = false;
    for (const k of listKeysWithPrefix(CODE_PREFIX)) {
      if (!storeRemove(k) && wasOk) failed = true;
    }
    for (const [id, code] of Object.entries(next.codes)) {
      if (!storeSet(CODE_KEY(id), code) && wasOk) failed = true;
    }
    if (!storeSet(KEY, JSON.stringify(next.passed)) && wasOk) failed = true;
    if (!storeSet(ATTEMPTED_KEY, JSON.stringify(next.attempted)) && wasOk) failed = true;
    if (failed || (wasOk && !storageOk)) {
      for (const k of listKeysWithPrefix(CODE_PREFIX)) forceRemove(k);
      for (const [id, code] of Object.entries(old.codes)) forceSet(CODE_KEY(id), code);
      forceSet(KEY, JSON.stringify(old.passed));
      forceSet(ATTEMPTED_KEY, JSON.stringify(old.attempted));
      return false;
    }
    passed = next.passed;
    attempted = next.attempted;
    return true;
  }

  $('import').onclick = () => $('import-file').click();
  $('import-file').onchange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) { e.target.value = ''; return; }
    try {
      let data;
      try { data = JSON.parse(await file.text()); } catch { throw new Error('JSON 解析失败'); }
      const next = parseImportPayload(data);
      if (!confirm(`导入将覆盖当前进度和代码（通过 ${next.passed.length} 题，代码 ${Object.keys(next.codes).length} 份），确定继续吗？`)) {
        setStatus('已取消导入');
        return;
      }
      if (!applyImportState(next)) throw new Error('写入失败，已回滚到导入前状态');
      rebuildPassedSet();
      renderList();
      if (current) select(current.id);
      else if (problems.length) select(problems[0].id, { fromInit: true });
      setStatus('已导入：通过 ' + passedSet.size + ' 题');
    } catch (err) {
      setStatus('导入失败：' + (err && err.message ? err.message : err));
    } finally {
      e.target.value = '';
    }
  };

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => syncGutterSize());
    ro.observe($('editor'));
    const wrap = document.querySelector('.editor-wrap');
    if (wrap) ro.observe(wrap);
  }
  window.addEventListener('resize', syncGutterSize);

  function onProblemsLoaded() {
    prepareProgress();
    // 初次访问时默认只展开第 1 章，折叠其余章节，界面更清爽
    if (storeGet(COLLAPSED_KEY) == null && problems.length) {
      const chaps = [...new Set(problems.map((p) => p.chapter))];
      collapsed = new Set(chaps.slice(1));
    }
    renderList();
    const params = new URLSearchParams(location.search);
    const want = params.get('p');
    const lastId = storeGet(LAST_KEY);
    const target = problems.find((x) => x.id === want)
      || problems.find((x) => x.id === lastId)
      || problems[0];
    if (target) select(target.id, { fromInit: true });
    else updateNavButtons();
  }

  if (STATIC_MODE) {
    problems = STATIC_DATA && Array.isArray(STATIC_DATA.problems) ? STATIC_DATA.problems : [];
    if (!problems.length) {
      $('empty').textContent = '加载题目失败：静态题库数据缺失';
    } else {
      onProblemsLoaded();
    }
  } else {
    fetch(API + '/api/problems')
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then((data) => {
        problems = data && Array.isArray(data.list) ? data.list : [];
        onProblemsLoaded();
      })
      .catch((e) => {
        $('empty').textContent = '加载题目失败：' + e.message;
      });
  }
})();
