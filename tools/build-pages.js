#!/usr/bin/env node
// 生成纯静态 GitHub Pages 站点：dist-pages/
// - 打包题库（含隐藏用例）+ 全部参考答案为 data/c-practice-data.js
// - 复制 public/ 前端与浏览器内 WASM 判题模块
// - 复制 pages-vendor/xcc 下的 MIT xcc 编译器（wcc.wasm）与 sysroot（无任何外部 CDN）
// - 生成相对路径的 index.html，注入 window.__STATIC_MODE__ = true
'use strict';

const fs = require('fs');
const path = require('path');
const { problems, publicList } = require('../problems');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist-pages');
const PUBLIC = path.join(ROOT, 'public');
const VENDOR = path.join(ROOT, 'pages-vendor', 'xcc');

function copyFile(relSrc, relDst) {
  const src = path.isAbsolute(relSrc) ? relSrc : path.join(ROOT, relSrc);
  const dst = path.join(OUT, relDst || path.basename(src));
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, ent.name);
    const d = path.join(dst, ent.name);
    if (ent.isDirectory()) copyDir(s, d);
    else if (ent.isFile()) fs.copyFileSync(s, d);
  }
}

function walkFiles(dir, base = dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkFiles(p, base));
    else if (ent.isFile()) out.push(path.relative(base, p).replace(/\\/g, '/'));
  }
  return out;
}

function fail(msg) {
  console.error('❌ 构建失败：' + msg);
  process.exit(1);
}

function main() {
  if (!fs.existsSync(VENDOR)) fail('缺少 pages-vendor/xcc/');
  if (!fs.existsSync(path.join(VENDOR, 'wcc.wasm'))) fail('缺少 pages-vendor/xcc/wcc.wasm');
  if (!fs.existsSync(path.join(VENDOR, 'LICENSE'))) fail('缺少 pages-vendor/xcc/LICENSE（MIT 许可）');
  if (!fs.existsSync(path.join(VENDOR, 'manifest.json'))) fail('缺少 pages-vendor/xcc/manifest.json');
  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(path.join(VENDOR, 'manifest.json'), 'utf8').replace(/^\uFEFF/, ''));
  } catch (e) {
    fail('pages-vendor/xcc/manifest.json 不是合法 JSON：' + e.message);
  }
  for (const rel of manifest.files || []) {
    if (!fs.existsSync(path.join(VENDOR, 'sysroot', rel))) {
      fail('sysroot 缺少文件：' + rel);
    }
  }

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  // 1) 前端与共享判题模块（全部静态文件，本地 server.js 的 public/ 行为不受影响）
  copyFile('public/app.js', 'app.js');
  copyFile('public/style.css', 'style.css');
  copyFile('public/wasm-engine.js', 'wasm-engine.js');
  copyFile('public/wasm-judge-worker.js', 'wasm-judge-worker.js');
  copyFile('public/wasm-judge.js', 'wasm-judge.js');
  copyFile('judge-core.js', 'judge-core.js');
  copyFile('diagnose.js', 'diagnose.js');

  // 2) 编译器与 sysroot（含 MIT LICENSE、补丁源码与 manifest）
  copyDir(VENDOR, path.join(OUT, 'xcc'));

  // 3) 静态题库 + 隐藏用例 + 参考答案
  const data = {
    version: 1,
    xccBase: './xcc/',
    workerUrl: './wasm-judge-worker.js',
    problems: problems.map((p) => ({
      id: p.id,
      chapter: p.chapter,
      level: p.level || 1,
      title: p.title,
      desc: p.desc,
      inputDesc: p.inputDesc,
      outputDesc: p.outputDesc,
      samples: p.samples,
      tests: p.tests,
    })),
    answers: Object.fromEntries(problems.map((p) => [p.id, p.answer])),
  };
  fs.mkdirSync(path.join(OUT, 'data'), { recursive: true });
  fs.writeFileSync(
    path.join(OUT, 'data', 'c-practice-data.js'),
    '// 由 tools/build-pages.js 自动生成：静态题库（含隐藏用例）与参考答案\n' +
    'window.__CPRACTICE_STATIC__ = ' + JSON.stringify(data) + ';\n',
    'utf8'
  );
  // 另附不含答案的公开题库 JSON，便于外部检查题面数据
  fs.writeFileSync(
    path.join(OUT, 'data', 'problems.json'),
    JSON.stringify({ list: publicList() }, null, 2) + '\n',
    'utf8'
  );

  // 4) index.html：改写为相对路径（适配 GitHub Pages 项目子路径 /c-zuoti/），注入静态模式
  let html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  html = html.replace(/href="\/style\.css"/g, 'href="./style.css"');
  html = html.replace(
    '<span id="brand-sub" class="sub">12 章循序渐进 · 真实 gcc 判题</span>',
    '<span id="brand-sub" class="sub">12 章循序渐进 · 浏览器内 WASM 编译判题 · 首次运行自动加载编译器</span>'
  );
  const scriptTags = [
    '  <script>window.__STATIC_MODE__ = true;</script>',
    '  <script src="./data/c-practice-data.js"></script>',
    '  <script src="./judge-core.js"></script>',
    '  <script src="./diagnose.js"></script>',
    '  <script src="./wasm-judge.js"></script>',
    '  <script src="./app.js"></script>',
  ].join('\n');
  if (!html.includes('<script src="/app.js"></script>')) {
    fail('public/index.html 中找不到 <script src="/app.js"></script>');
  }
  html = html.replace('<script src="/app.js"></script>', scriptTags);
  // 确认没有遗留站内绝对路径（避免部署到 /c-zuoti/ 时 404）
  const absoluteRefs = [...html.matchAll(/(?:src|href)="\/(?!\/)[^"]*"/g)].map((m) => m[0]);
  if (absoluteRefs.length) fail('静态 index.html 中仍有绝对路径：' + absoluteRefs.join(', '));
  fs.writeFileSync(path.join(OUT, 'index.html'), html, 'utf8');

  // 5) 禁止 GitHub Pages 走 Jekyll 处理
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '', 'utf8');

  // 6) 汇报
  const files = walkFiles(OUT).sort();
  let total = 0;
  for (const rel of files) total += fs.statSync(path.join(OUT, rel)).size;
  console.log('✅ 已生成纯静态站点：dist-pages/');
  console.log(`题目：${problems.length} 道（含隐藏用例与参考答案）`);
  console.log(`文件数：${files.length}`);
  console.log(`总体积：${(total / 1024).toFixed(1)} KB（${total} 字节）`);
  console.log('文件列表：');
  for (const rel of files) {
    const size = fs.statSync(path.join(OUT, rel)).size;
    console.log(`  ${rel}  (${size} B)`);
  }
}

main();
