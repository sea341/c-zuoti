# C 语言练习器 · C Practice

[![selftest](https://github.com/sea341/c-zuoti/actions/workflows/selftest.yml/badge.svg)](https://github.com/sea341/c-zuoti/actions/workflows/selftest.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-brightgreen.svg)](https://nodejs.org/)

> 一个在本地跑的 C 语言刷题器：内置题库，写完点一下，真的用 gcc 编译运行、逐用例判对错。
> A local C practice tool: built-in problems, real gcc compile-and-run, per-test-case judging.

默认使用本地 HTTP 服务，无需账号或互联网连接；启用远程判题后，提交代码将发送至指定后端。
Runs on a local HTTP server by default — no account or internet connection required. If a remote judge backend is enabled, submitted code is sent to that backend.

![界面截图](docs/screenshot-102.png)

---

## 特性 · Features

| 中文 | English |
|---|---|
| 120 道题，12 个章节，覆盖基础 I/O、循环、数组、字符串、函数递归、指针结构体与文件实战 | 120 problems across 12 chapters, covering basics through pointers, structs, recursion and file I/O |
| 真实编译运行（gcc），不是字符串比对 | Real compile and run, not string matching |
| 支持文件读写题：判题器准备 `a.txt`，再检查 `out.txt` | File-I/O problems: the judge creates `a.txt` and checks `out.txt` |
| 逐用例显示判题结果，失败时展示输出对比（前 12 行） | Per-case results, with expected/actual diff for failed cases (first 12 lines) |
| 编译错误直接显示 gcc 报错与行号 | Compile errors show the real gcc message and line number |
| 左侧搜索题名/章节/题号/题面，并按通过状态与难度筛选 | Search by title/chapter/id/description, and filter by status and difficulty |
| 题目按章节分组，可折叠/展开并显示章节完成进度 | Problems grouped by chapter with collapsible sections and per-chapter progress |
| 编辑器带同步行号、Tab 缩进与 Ctrl/Cmd+Enter 运行快捷键 | Line-numbered editor with Tab indentation and Ctrl/Cmd+Enter run shortcut |
| 首次判题后可查看参考答案 | Reference solution available after first judge attempt |
| 上一题/下一题按当前筛选结果切换 | Previous/next navigation follows the current filter |
| 支持进度与代码导出/导入 JSON 备份 | Export/import progress and code as JSON backup |
| 进度存在浏览器本地 | Progress saved in your browser |
| 判题按 C11、32 位 `int`、64 位 `long long`（`gcc -std=c11 -O2 -Wall`） | Judging targets C11, 32-bit `int`, 64-bit `long long` (`gcc -std=c11 -O2 -Wall`) |
| 零 npm 依赖，只要 Node.js 和 gcc | Zero npm dependencies — only Node.js and gcc |

---

## 快速开始 · Quick start

**要求 · Requirements:** Node.js 18+ 和 gcc（Windows 可用 MinGW-w64）。

- 安装 Node.js：从 <https://nodejs.org/> 下载 LTS 版本并安装；终端执行 `node -v` 确认版本 ≥ 18。
- 安装 gcc：Windows 推荐 MinGW-w64，并把其 `bin` 目录加入 `PATH`；Linux/macOS 可用系统包管理器安装；终端执行 `gcc --version` 确认可用。
- 判题口径：C11、32 位 `int`、64 位 `long long`，编译使用 `gcc -std=c11 -O2 -Wall`。
- Install Node.js from <https://nodejs.org/> and verify `node -v` is 18+.
- Install gcc (MinGW-w64 on Windows, add its `bin` directory to `PATH`) and verify `gcc --version`.
- Judging model: C11, 32-bit `int`, 64-bit `long long` (`gcc -std=c11 -O2 -Wall`).

```bash
git clone https://github.com/sea341/c-zuoti.git
cd c-zuoti
node server.js
```

然后打开 <http://127.0.0.1:8907/>。浏览器会自动打开。
Then open <http://127.0.0.1:8907/>. It usually opens by itself.

**指定编译器 · Custom compiler path:**

```bash
# Windows
set C_GCC=D:\mingw64\bin\gcc.exe
# Linux / macOS
export C_GCC=gcc
```

**换端口 · Change port:**

```bat
:: Windows (cmd)
set "PORT=9000"
node server.js
```

```bash
# Linux / macOS
PORT=9000 node server.js
```

PowerShell 可用：`$env:PORT=9000; node server.js`。
PowerShell: `$env:PORT=9000; node server.js`.

---

## Windows 一键使用 · Windows one-click

下载或 clone 之后，双击这两个文件即可，不用敲任何命令。
After downloading or cloning, double-click these two files — no commands needed.

| 文件 | 作用 |
|---|---|
| `启动-Windows.cmd` | 启动服务并自动打开浏览器 |
| `创建桌面快捷方式.cmd` | 在桌面生成「C 语言练习器」图标 |

之后再也不用找文件夹，双击桌面图标就能开始刷题。
After that, just double-click the desktop icon.

> 快捷方式指向的是这个文件夹里的 `启动-Windows.cmd`，所以**别删除或移动文件夹**。
> The shortcut points to `启动-Windows.cmd` in this folder, so do not delete or move the folder.

如果提示找不到 `node` 或 `gcc`，看上面的「快速开始」，里面写了安装方法。
If it says `node` or `gcc` is missing, see Quick start above.

---

## 使用说明 · Usage notes

- 进度与代码保存在当前浏览器的 `localStorage` 中；更换浏览器、主机名或端口后本地进度不会自动共享。可用右上角「导出」「导入」做 JSON 备份/恢复（导入前会校验格式并确认覆盖）。
- 搜索、通过状态和难度筛选采用 AND 组合；「上一题 / 下一题」按当前筛选后的列表导航，没有匹配项时按钮禁用。
- 「恢复模板」会先二次确认，再恢复默认代码模板；首次判题后可以查看参考答案。
- Progress and code are stored in this browser's `localStorage`. Changing browser, hostname or port does not share local progress automatically — use Export/Import for JSON backup/restore (import validates the file and asks before overwriting).
- Search, status and level filters combine with AND. Previous/next navigates within the current filtered list, and is disabled when there are no matches.
- “恢复模板 / Reset template” asks for confirmation before restoring the default code template; the reference solution is available after your first judge attempt.

---

## 在线判题后端（可选）· Optional judge backend

`pro/` 目录里有一套后端服务：把代码 POST 过去，在**一次性容器**里编译运行并返回结果。
`pro/` contains a backend: POST your code, it compiles and runs inside a throwaway container.

| 模式 | 说明 | 能否对公网 |
|---|---|---|
| `MODE=bare` | 本机直接跑，只用于调试 | ❌ |
| `MODE=docker` | 每次提交一个容器，断网 + 限制内存/CPU/PID | ✅ |

```bash
cd pro
docker build -t c-practice-judge:latest .
MODE=docker PORT=8890 node service.js
```

前端接入：`http://你的地址:8907/?api=http://你的地址:8890`

启用该模式后，前端会把提交的代码发送到 `?api=` 指定的后端；默认本地模式不会发送。
Enabling this mode sends submitted code to the backend specified by `?api=`; the default local mode does not.

详细部署步骤、接口说明与**上线前安全清单**见 [pro/README.md](pro/README.md)。

> ⚠️ 后端会执行别人提交的 C 代码。没有沙箱就不要对公网开放。

---

## 题目章节 · Chapters

共 **120 题 / 12 章**，从顺序结构与基本 I/O 起步，逐步覆盖分支、循环、数组、排序查找、二维数组、字符串、函数递归、进制位运算、指针结构体，最后到文件读写与综合实战。

| 章节 | 题数 | 内容 |
|---|---|---|
| 第1章 顺序结构与基本 I/O | 4 | 输出、求和、圆面积、时间换算 |
| 第2章 分支结构与逻辑判断 | 4 | 奇偶、三数最大、成绩等级、闰年 |
| 第3章 单层循环与数值计算 | 14 | 求和、打印序列、阶乘、数字统计、逆序与回文、水仙花数、平方根 |
| 第4章 嵌套循环与图形打印 | 8 | 直角三角形、倒直角三角形、数字三角形、乘法表、素数个数、素数对、完数、质因数分解 |
| 第5章 一维数组与统计 | 8 | 最大值、逆序、平均值、数字频次、成绩分段、删除最大值、第二大值、日期天数 |
| 第6章 排序与查找算法 | 5 | 冒泡排序、选择排序过程、二分查找、绝对值排序、合并有序数组 |
| 第7章 二维数组与矩阵 | 15 | 转置、行和、行最小值、大于平均值元素个数、最大值与位置、三角矩阵、杨辉三角、对角线和、周边和、单位矩阵、对称方阵判断、蛇形方阵、鞍点、矩阵乘法、车间产能矩阵与瓶颈分析 |
| 第8章 字符串与文本处理 | 19 | 长度、字母/元音/四类字符统计、大小写互换、字符替换与删除、反转与回文、拼接、数字串转整数、单词统计、首字母大写、正序接逆序、字符出现次数与位置、提取奇数位、大整数高精度加法、大整数高精度乘法、逗号记录解析校验 |
| 第9章 函数与递归思想 | 13 | 素数判断、最大公约数、斐波那契、数字拆分、递归求幂、爬楼梯、分治最大值、组合数、汉诺塔、约瑟夫环、区间非素数和、勒让德多项式、一维 K-means 异常检测 |
| 第10章 进制与位运算 | 6 | 十进制↔二进制、十六进制、任意进制、1 的个数、2 的幂 |
| 第11章 指针与结构体 | 10 | 指针遍历/交换/反转/子串查找、成绩排序、按学号查找、平均分与最高分、多关键字排名、年龄最大、按学号排序 |
| 第12章 文件读写与综合实战 | 14 | 读文件求和/最大值、字节/行/单词统计、写文件、复制/合并/逆序文件、最长行、第二大值、大奖赛去极值计分排名、关键词行检索 |

---

## 添加题目 · Adding problems

打开 `problems.js`，照现有格式加一条。`id` 必须唯一（不要与现有 120 题重复）；`level` 取 `1`（基础）、`2`（进阶）、`3`（挑战）；新增章节示例使用第 13 章。
Open `problems.js` and add one entry following the existing format. `id` must be unique (do not reuse any of the existing 120 IDs); `level` is `1` (basic), `2` (intermediate) or `3` (challenge); the new-chapter example uses chapter 13.

```js
{
  id: 'c13-09',
  chapter: '第13章 新章节',
  level: 1,
  title: '题目名',
  desc: '题面描述',
  inputDesc: '输入说明',
  outputDesc: '输出说明',
  samples: [{ in: '3 5\n', out: '8\n' }],
  tests: [
    { in: '3 5\n', out: '8\n' },
    { in: '1 1\n', out: '2\n' },
  ],
  answer: '#include <stdio.h>\n\nint main(void)\n{\n    /* ... */\n    return 0;\n}\n',
}
```

文件题用 `files` 和 `checkFiles`：
For file-I/O problems use `files` and `checkFiles`:

```js
{
  in: '',
  files: { 'a.txt': '1 2 3\n' },        // 判题前写入 / created before running
  checkFiles: { 'out.txt': '6\n' },     // 跑完检查 / checked after running
}
```

加完重启即可（**不需要改前端代码**）。新增或修改题目后，请跑一次自测：
Restart afterwards — no frontend change needed. After adding problems, run the self-test:

```bash
node selftest.js     # 期望输出 120/120 或更多 / expect 120/120 or more
```

`selftest.js` 会用每题的参考答案跑一遍全部用例，防止题目或答案写错。
It runs every reference answer against every test case, catching bad data or bad answers.

---

## 目录结构 · Layout

```
server.js        零依赖 HTTP 服务 / zero-dependency HTTP server
runner.js        编译 + 运行 + 判题 / compile, run, judge
problems.js      题库数据 / problem data
selftest.js      题库自测 / self-test for the problem set
public/          前端页面 / frontend
```

---

## 为什么开源 · Why open source

在线判题平台已经很多，但大多需要账号、需要联网、题目对不上自己的课本。
Online judges are everywhere, but most need an account, need the network, and rarely match your own textbook.

这个项目想解决的是很小的一件事：**让学生在自己电脑上，按课本进度刷题，判题结果可信。**
This project solves one small thing: practice on your own machine, in your textbook's order, with trustworthy judging.

它不追求替代任何平台，只适合当练习工具。
It is not a replacement for any platform — just a practice tool.

---

## 许可 · License

MIT License — 见 [LICENSE](LICENSE) / see [LICENSE](LICENSE)。
