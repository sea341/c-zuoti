// 诊断规则测试：每类常见错误都应命中对应规则
const path = require('path');
const { judge } = require('./runner');
const { getProblem } = require('./problems');
const { diagnoseCompile, diagnoseWrong } = require('./diagnose');

const cases = [
  {
    name: 'scanf 缺 &',
    id: 'c1-02',
    code: '#include <stdio.h>\nint main(void){int a,b;scanf("%d %d",a,b);printf("%d\\n",a+b);return 0;}\n',
    want: 'scanf-missing-amp',
  },
  {
    name: 'scanf 格式串没 %',
    id: 'c1-02',
    code: '#include <stdio.h>\nint main(void){int a,b;scanf("d d",&a,&b);printf("%d\\n",a+b);return 0;}\n',
    want: 'scanf-format-no-percent',
  },
  {
    name: 'printf 写在 return 之后',
    id: 'c1-01',
    code: '#include <stdio.h>\nint main(void)\n{\n    return 0;\n    printf("Hello World!\\n");\n}\n',
    want: 'print-after-return',
  },
  {
    name: '整数除法丢小数',
    id: 'c1-03',
    code: '#include <stdio.h>\nint main(void){int r;scanf("%d",&r);printf("%d\\n", 3*r*r);return 0;}\n',
    want: 'integer-division',
  },
  {
    name: '循环少一次',
    id: 'c3-02',
    code: '#include <stdio.h>\nint main(void){int n,i;scanf("%d",&n);for(i=1;i<n;i++)printf("%d\\n",i);return 0;}\n',
    want: 'loop-count',
  },
  {
    name: '变量声明后没读入（输出 0:0:0）',
    id: 'c1-04',
    code: '#include<stdio.h>\nint main()\n{\n    long t;\n\n    int a=t/3600;\n    int b=(t-a*3600)/60;\n    int c=(t-a*3600-b*60);\n    printf("%d:%d:%d",a,b,c);\n    return 0;\n}\n',
    want: 'variable-never-assigned',
  },
  {
    name: '编译错误：缺分号',
    id: 'c1-01',
    code: '#include <stdio.h>\nint main(void){\n int a = 1\n return 0;\n}\n',
    want: 'missing-semicolon',
    compile: true,
  },
];

(async () => {
  let pass = 0;
  for (const c of cases) {
    const p = getProblem(c.id);
    const r = await judge(c.code, p.tests);
    let diag = [];
    if (c.compile || r.status === 'CE') {
      diag = diagnoseCompile(r.errors || [], c.code);
    } else {
      const bad = (r.results || []).find((x) => !x.ok);
      if (bad) diag = diagnoseWrong({ code: c.code, expected: bad.expected, actual: bad.actual, input: bad.input });
    }
    const hit = diag.some((d) => d.rule === c.want);
    if (hit) pass++;
    console.log((hit ? '✅' : '❌') + ' ' + c.name + ' → ' + (diag.map((d) => d.rule).join(',') || '(无诊断)') +
      (hit ? '' : '  期望规则: ' + c.want));
  }
  console.log('\n结果：' + pass + ' / ' + cases.length + ' 命中');
  if (pass !== cases.length) process.exitCode = 1;
})();
