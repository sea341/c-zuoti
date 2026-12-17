// 错误诊断：根据「源码 + 期望/实际输出 + 编译报错」推断错误位置、改法与原因
// 只覆盖初学者最常见的错误；没命中就返回空数组，让前端退回普通对比

function lines(code) {
  return String(code || '').replace(/\r\n/g, '\n').split('\n');
}

function findLine(code, re) {
  const ls = lines(code);
  for (let i = 0; i < ls.length; i++) if (re.test(ls[i])) return { line: i + 1, text: ls[i] };
  return null;
}

function findAll(code, re) {
  const out = [];
  lines(code).forEach((t, i) => { if (re.test(t)) out.push({ line: i + 1, text: t }); });
  return out;
}

function toLines(text) {
  const t = String(text == null ? '' : text).replace(/\r\n/g, '\n').replace(/\n+$/, '');
  return t === '' ? [] : t.split('\n');
}

const NUM_RE = /^-?\d+(\.\d+)?$/;

function allNumbers(arr) {
  return arr.length > 0 && arr.every((s) => NUM_RE.test(s.trim()));
}

// 输出一行里全是 0（允许冒号、逗号、空格、点、负号分隔），例如 "0:0:0" "0 0 0"
function allZeroLike(arr) {
  return arr.length > 0 && arr.every((s) => {
    const digits = String(s).replace(/[0-9]/g, '').replace(/[:\s,.\-]/g, '');
    return digits === '' && /0/.test(String(s)) && !/[1-9]/.test(String(s));
  });
}

// 声明了却既没赋初值、也没 scanf 读入的变量
function neverAssignedVariables(code) {
  const src = String(code || '');
  const decl = /(?:^|\n)\s*(?:unsigned\s+|signed\s+)?(int|long|long\s+long|double|float|char)\s+([A-Za-z_]\w*)\s*;/g;
  const out = [];
  let m;
  while ((m = decl.exec(src)) !== null) {
    const type = m[1];
    const name = m[2];
    const assigned = new RegExp('\\b' + name + '\\s*=(?!=)').test(src);
    const scanned = new RegExp('&\\s*' + name + '\\b').test(src);
    const uses = (src.match(new RegExp('\\b' + name + '\\b', 'g')) || []).length;
    // 声明处算一次；再出现说明被使用过
    const prefix = src.slice(0, m.index) + (m[0].startsWith('\n') ? '\n' : '');
    if (!assigned && !scanned && uses >= 2) out.push({ type, name, line: prefix.split('\n').length });
  }
  return out;
}

// ---------- 编译错误诊断 ----------
const COMPILE_RULES = [
  {
    id: 'missing-semicolon',
    test: (e) => /expected ';'|`;' expected|expected .* before|expected '\)'|expected '\}'/.test(e.message),
    make: (e) => ({
      where: '第 ' + e.line + ' 行' + (e.col ? ' 第 ' + e.col + ' 列' : ''),
      fix: '在这一行的语句末尾补上 ; （或补全括号）',
      why: 'C 语言每条语句必须以分号结尾；编译器通常会在真正缺分号的下一行才报错，所以别只看报错的行号。',
    }),
  },
  {
    id: 'undeclared',
    test: (e) => /was not declared in this scope|undeclared|undefined (?:variable|identifier)/.test(e.message),
    make: (e) => ({
      where: '第 ' + e.line + ' 行：' + (e.message.match(/'([^']+)'/) || [])[1],
      fix: '先声明这个变量，例如 int x; 或检查拼写/大小写',
      why: '变量必须先声明后使用；C 语言区分大小写，Count 和 count 是两个变量。',
    }),
  },
  {
    id: 'format-args',
    test: (e) => /format .* expects|too (few|many) arguments for format/.test(e.message),
    make: (e) => ({
      where: '第 ' + e.line + ' 行：printf/scanf 的格式串与参数个数不匹配',
      fix: '让 %d/%f/%s 的个数与后面变量个数一致',
      why: '每个占位符都要对应一个参数，多或少都会读出垃圾值或崩溃。',
    }),
  },
  {
    id: 'implicit-decl',
    test: (e) => /implicit declaration of function|undeclared function|implicit declaration/.test(e.message),
    make: (e) => ({
      where: '第 ' + e.line + ' 行：调用了未声明的函数',
      fix: '检查函数名拼写，或在文件开头补上声明/对应头文件',
      why: 'C99 起不允许隐式声明函数，编译器不知道参数与返回值类型。',
    }),
  },
];

function diagnoseCompile(errors, code) {
  const out = [];
  for (const e of errors || []) {
    if (e.level !== 'error' && e.level !== 'fatal error') continue;
    const rule = COMPILE_RULES.find((r) => r.test(e));
    const base = { rule: rule ? rule.id : 'compile-other', line: e.line, col: e.col, message: e.message };
    out.push(rule ? { ...base, ...rule.make(e) } : {
      ...base,
      where: '第 ' + e.line + ' 行' + (e.col ? ' 第 ' + e.col + ' 列' : ''),
      fix: '对照报错信息修改这一行',
      why: '编译器在这里发现了不符合 C 语法的地方。',
    });
  }
  return out;
}

// ---------- 运行结果错误诊断 ----------
function diagnoseWrong({ code, expected, actual, input }) {
  const exp = toLines(expected);
  const got = toLines(actual);
  const src = String(code || '');
  const out = [];

  // 1. 完全没有输出
  if (got.length === 0 && exp.length > 0) {
    const rets = findAll(src, /\breturn\s+[^;]*;/);
    const prints = findAll(src, /\b(printf|puts|putchar)\s*\(/);
    const retBeforePrint = rets.length && prints.length && rets[0].line < prints[0].line;
    if (retBeforePrint) {
      out.push({
        rule: 'print-after-return',
        line: prints[0].line,
        where: '第 ' + rets[0].line + ' 行的 return 写在第 ' + prints[0].line + ' 行的 printf 之前',
        fix: '把 printf 移到 return 之前',
        why: 'return 会立即结束 main，写在它后面的语句永远不会执行，所以程序什么都没输出。',
      });
    } else {
      out.push({
        rule: 'no-output',
        where: '程序没有任何输出',
        fix: '检查 printf 是否真的被执行：是否被 if/for 的条件挡住、是否提前 return',
        why: '期望输出 ' + exp.length + ' 行，实际一行都没有，说明输出语句没有执行到。',
      });
    }
  }

  // 1.5 变量声明了却没读入 / 没赋值，却直接参与输出
  for (const v of neverAssignedVariables(src)) {
    const fmt = v.type === 'double' || v.type === 'float' ? '%lf' : (v.type === 'long' ? '%ld' : '%d');
    out.push({
      rule: 'variable-never-assigned',
      line: v.line,
      where: '第 ' + v.line + ' 行：变量 ' + v.name + ' 声明后既没有读入也没有赋值',
      fix: '先读入：scanf("' + fmt + '", &' + v.name + '); 或声明时给初值',
      why: '未赋值的变量里是随机值（常见是 0），用它的值去计算，结果自然全是 0。',
    });
  }

  // 2. scanf 缺 &（只对声明成普通变量的参数报警，字符串数组不误报）
  const SCANF_ARG = /\bscanf\s*\(\s*"[^"]*"\s*,\s*([A-Za-z_]\w*)\s*[,)]/;
  for (const s of findAll(src, SCANF_ARG)) {
    const m = s.text.match(SCANF_ARG);
    if (!m) continue;
    const name = m[1];
    const scalar = new RegExp('\\b(int|double|float|char)\\s+' + name + '\\s*[;=,]').test(src);
    const array = new RegExp('char\\s+' + name + '\\s*\\[').test(src);
    if (!scalar || array) continue;
    out.push({
      rule: 'scanf-missing-amp',
      line: s.line,
      where: '第 ' + s.line + ' 行：scanf 的参数 ' + name + ' 没有加 &',
      fix: 'scanf("%d", &' + name + ');',
      why: 'scanf 需要变量的地址才能把读到的值写进去；少了 & 会把 ' + name + ' 的值当成地址，读不到数据（常见现象就是输出 0 或程序崩溃）。',
    });
    break;
  }

  // 3. scanf 格式串没有 %
  const badFmt = findAll(src, /\bscanf\s*\(\s*"[^"%]*"\s*,/);
  if (badFmt.length) {
    out.push({
      rule: 'scanf-format-no-percent',
      line: badFmt[0].line,
      where: '第 ' + badFmt[0].line + ' 行：scanf 的格式串里没有 %',
      fix: '改成 "%d"（整数）或 "%f"（小数）',
      why: '格式串里没有 % 时，scanf 会去匹配字面字符而不是读数字，输入读不进来。',
    });
  }

  // 4. 输出全是 0（允许 "0:0:0" 这种带分隔符的）
  if (got.length && exp.length && allZeroLike(got) && !allZeroLike(exp)) {
    const uninit = findAll(src, /\bint\s+[A-Za-z_]\w*\s*;/);
    if (uninit.length) {
      out.push({
        rule: 'uninitialized',
        line: uninit[0].line,
        where: '第 ' + uninit[0].line + ' 行：变量声明后没有赋值',
        fix: '声明时给初值，例如 int sum = 0;',
        why: '未初始化的局部变量是随机值；如果输出全是 0，通常是累加变量没初始化，或者输入根本没读进来。',
      });
    } else {
      out.push({
        rule: 'all-zero',
        where: '输出全是 0',
        fix: '检查输入是否读到：scanf 的 & 与格式串；以及计算用的变量是否被赋值',
        why: '期望结果不为 0，说明参与计算的变量没有被正确赋值。',
      });
    }
  }

  // 5. 整数除法丢小数
  if (exp.some((v) => v.includes('.')) && got.length && allNumbers(got)
      && got.every((v) => !v.includes('.'))) {
    const div = findLine(src, /[A-Za-z0-9_\)\]]\s*\/\s*[A-Za-z0-9_\(]/);
    out.push({
      rule: 'integer-division',
      line: div ? div.line : undefined,
      where: div ? '第 ' + div.line + ' 行出现了整除' : '结果丢了小数部分',
      fix: '把其中一个操作数转成浮点：((double)a / b) 或 1.0 * a / b',
      why: '两个 int 相除，C 会做整数除法，小数部分被直接丢弃；只有一边是 double 才会得到小数。',
    });
  }

  // 6. 多出一行（feof 经典坑）
  if (got.length === exp.length + 1 && got.length >= 2
      && got[got.length - 1] === got[got.length - 2]) {
    const feof = findLine(src, /while\s*\(\s*!\s*feof\s*\(/);
    out.push({
      rule: 'feof-extra-line',
      line: feof ? feof.line : undefined,
      where: feof ? '第 ' + feof.line + ' 行：while (!feof(fp))' : '比期望多输出了一行，且是最后一行重复',
      fix: '改成 while (fscanf(fp, "%d", &a) == 1) { … }',
      why: 'feof 只有在“读失败之后”才为真，所以最后一次会重复处理上一条数据，多打一行。',
    });
  }

  // 7. 数值差 1（边界）
  if (got.length === exp.length && allNumbers(got) && allNumbers(exp)) {
    const a = Number(exp[0]);
    const b = Number(got[0]);
    if (Math.abs(a - b) === 1) {
      const loop = findLine(src, /for\s*\(.*;[^;]*[<>]=?[^;]*;/);
      out.push({
        rule: 'off-by-one',
        line: loop ? loop.line : undefined,
        where: loop ? '第 ' + loop.line + ' 行的循环边界' : '结果差 1',
        fix: '检查循环是 i <= n 还是 i < n，以及起点是 0 还是 1',
        why: '差 1 基本都出在边界：少算一项或多算一项。期望 ' + a + '，实际 ' + b + '。',
      });
    }
  }

  // 8. 行数差 1（循环次数）
  if (got.length && exp.length && Math.abs(got.length - exp.length) === 1) {
    const loop = findLine(src, /for\s*\(.*;[^;]*[<>]=?[^;]*;/);
    out.push({
      rule: 'loop-count',
      line: loop ? loop.line : undefined,
      where: '输出行数差 1：期望 ' + exp.length + ' 行，实际 ' + got.length + ' 行',
      fix: '检查循环条件是否用了 <=，以及初值从 1 还是 0 开始',
      why: '循环多转或少转一次，就会多输出或少输出一行。',
    });
  }

  // 9. 只差空白/换行
  if (!out.length && exp.length && got.length
      && exp.map((s) => s.replace(/\s+/g, '')).join('') === got.map((s) => s.replace(/\s+/g, '')).join('')) {
    out.push({
      rule: 'whitespace-only',
      where: '内容一样，只差空格或换行',
      fix: '按样例精确输出：注意空格个数、行末不要多空格、最后一行要有换行',
      why: '判题是逐字符比对的，多一个空格也算错。',
    });
  }

  return out;
}

(function (root) {
  const api = { diagnoseCompile, diagnoseWrong };
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.CPracticeDiagnose = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
