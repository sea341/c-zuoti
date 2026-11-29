// 自测：用题库里的参考答案跑一遍判题，确认 24 题答案与用例全部对得上
const { problems } = require('./problems');
const { judge } = require('./runner');

(async () => {
  let ok = 0;
  const bad = [];
  for (const p of problems) {
    const r = await judge(p.answer, p.tests);
    const pass = r.status === 'AC';
    if (pass) ok++;
    else bad.push({ id: p.id, title: p.title, status: r.status, msg: r.message, results: r.results });
    process.stdout.write(`${pass ? '✅' : '❌'} ${p.id} ${p.title}  ${r.status}\n`);
  }
  console.log(`\n结果：${ok}/${problems.length} 题参考答案通过`);
  if (bad.length) {
    console.log('\n失败详情：');
    for (const b of bad) {
      console.log(`- ${b.id} ${b.title} [${b.status}] ${b.msg || ''}`);
      for (const r of (b.results || []).filter((x) => !x.ok)) {
        console.log(`   用例${r.index} 期望=${JSON.stringify(r.expected)} 实际=${JSON.stringify(r.actual)}`);
      }
    }
    process.exitCode = 1;
  }
})();
