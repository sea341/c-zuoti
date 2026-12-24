#!/usr/bin/env node
// 自测：用浏览器版完全相同的 wcc.wasm + WASI 内存虚拟文件系统，跑题库全部 120 题参考答案及其全部用例
'use strict';

const path = require('path');
const { problems } = require('../problems');
const { XccEngine, loadXccAssetsFromDir } = require('../public/wasm-engine');
const { judgeWithEngine } = require('../public/wasm-judge');

(async () => {
  const startedAt = Date.now();
  const assetsDir = path.join(__dirname, '..', 'pages-vendor', 'xcc');
  const assets = await loadXccAssetsFromDir(assetsDir);
  const engine = new XccEngine(assets);
  await engine.init();

  let passed = 0;
  let totalCases = 0;
  let passedCases = 0;
  const failed = [];

  for (const p of problems) {
    const r = await judgeWithEngine(engine, p.answer, p.tests);
    totalCases += p.tests.length;
    for (const item of r.results || []) if (item.ok) passedCases++;
    const pass = r.status === 'AC';
    if (pass) passed++;
    else failed.push({ problem: p, result: r });
    process.stdout.write(`${pass ? '✅' : '❌'} ${p.id} ${p.title}  ${r.status}` +
      (pass ? '' : `  （${(r.results || []).filter((x) => x.ok).length}/${p.tests.length} 用例通过）`) + '\n');
  }

  console.log(`\n结果：${passed}/${problems.length} 题参考答案通过（WASM 引擎）`);
  console.log(`用例：${passedCases}/${totalCases} 通过，用时 ${Date.now() - startedAt} ms`);

  if (failed.length) {
    console.log('\n失败详情：');
    for (const { problem: p, result: r } of failed) {
      console.log(`- ${p.id} ${p.title} [${r.status}] ${r.message || ''}`);
      for (const item of (r.results || []).filter((x) => !x.ok)) {
        console.log(`  用例${item.index} [${item.reason}] 期望=${JSON.stringify(item.expected)} 实际=${JSON.stringify(item.actual)}`);
      }
      if (r.status === 'CE' && r.errors && r.errors.length) {
        console.log(`  编译错误：第 ${r.errors[0].line} 行 ${r.errors[0].message}`);
      }
    }
    process.exitCode = 1;
  }
})().catch((err) => {
  console.error('WASM 自测异常：', err && err.stack ? err.stack : err);
  process.exit(1);
});
