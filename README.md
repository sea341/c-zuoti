# C 语言练习器 · C Practice

[![selftest](https://github.com/sea341/c-zuoti/actions/workflows/selftest.yml/badge.svg)](https://github.com/sea341/c-zuoti/actions/workflows/selftest.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-brightgreen.svg)](https://nodejs.org/)

> 一个在本地跑的 C 语言刷题器：内置题库，写完点一下，真的用 gcc 编译运行、逐用例判对错。
> A local C practice tool: built-in problems, real gcc compile-and-run, per-test-case judging.

没有服务器、没有账号、不联网。代码只存在你自己的电脑上。
No server, no account, no network. Your code never leaves your machine.

![界面截图](docs/screenshot-102.png)

---

## 特性 · Features

| 中文 | English |
|---|---|
| 108 道题，20 个章节，从顺序结构到指针、结构体与递归 | 108 problems across 20 chapters, from basics to pointers, structs and recursion |
| 真实编译运行（gcc），不是字符串比对 | Real compile and run, not string matching |
| 支持文件读写题：判题器准备 `a.txt`，再检查 `out.txt` | File-I/O problems: the judge creates `a.txt` and checks `out.txt` |
| 逐用例显示「期望 / 实际」 | Shows expected vs. actual for every test case |
| 编译错误直接显示 gcc 报错与行号 | Compile errors show the real gcc message and line number |
| 参考答案一键展开 | Reference solution in one click |
| 进度存在浏览器本地 | Progress saved in your browser |
| 零 npm 依赖，只要 Node.js 和 gcc | Zero npm dependencies — only Node.js and gcc |

---

## 快速开始 · Quick start

**要求 · Requirements:** Node.js 18+ 和 gcc（Windows 可用 MinGW-w64）。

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

```bash
set PORT=9000   # Windows
PORT=9000 node server.js   # Linux / macOS
```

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

详细部署步骤、接口说明与**上线前安全清单**见 [pro/README.md](pro/README.md)。

> ⚠️ 后端会执行别人提交的 C 代码。没有沙箱就不要对公网开放。

---

## 题目章节 · Chapters

共 **108 题 / 20 章**，从最基础的输入输出一直练到文件、指针、结构体与递归。

| 章节 | 题数 | 内容 |
|---|---|---|
| 1 顺序结构 | 4 | 输出、求和、圆面积、时间换算 |
| 2 分支结构 | 4 | 奇偶、三数最大、成绩等级、闰年 |
| 3 循环结构 | 5 | 求和、打印序列、阶乘、数字之和、倍数统计 |
| 4 数组 | 4 | 最大值、逆序、排序、平均值 |
| 5 函数 | 3 | 素数、最大公约数、斐波那契 |
| 6 字符串 | 4 | 长度、字符统计、反转、回文 |
| 7 嵌套循环 | 5 | 乘法表、直角三角形、数字三角、素数个数 |
| 8 文件读写 | 6 | 读文件求和/求最大、字符统计、写文件、复制文件 |
| 9 二维数组 | 7 | 矩阵转置、行和、最大值位置、杨辉三角、行最小值、三角矩阵、大于平均值个数 |
| 10 指针 | 4 | 指针遍历、指针交换、指针求长度、指针逆序 |
| 11 结构体 | 3 | 成绩排序、平均分与最高分、按学号查找 |
| 12 递归 | 4 | 阶乘、斐波那契、最大公约数、求和 |
| 13 综合循环 | 8 | 水仙花数、完数、质因数分解、逆序整数、回文数 |
| 14 字符串进阶 | 10 | 大小写互换、单词统计、删除字符、替换、拼接、元音、首字母大写、数字字符串转整数、四类字符统计、正序接逆序 |
| 15 排序与查找 | 7 | 选择排序、插入排序、二分查找、第二大、计数、降序、删除最大值 |
| 16 进制与位运算 | 6 | 十进制↔二进制、十六进制、八进制、1 的个数、2 的幂 |
| 17 递归与数学 | 7 | 汉诺塔步数、阶乘和、递归逆序、递归幂、平方根、完全平方、素数对 |
| 18 文件进阶 | 6 | 行数、单词数、第二大值、逆序写文件、合并文件、最长行 |
| 19 二维数组进阶 | 6 | 对角线和、矩阵乘法、数字方阵、行最大、周边和、单位矩阵 |
| 20 结构体综合 | 5 | 按成绩排序、日期天数、分段统计、年龄最大、按学号排序 |

---

## 添加题目 · Adding problems

打开 `problems.js`，照现有格式加一条。
Open `problems.js` and add one entry following the existing format.

```js
{
  id: 'c9-01',
  chapter: '第9章 新章节',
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
node selftest.js     # 期望输出 108/108 或更多 / expect 102/102 or more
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
