# xcc 浏览器内 C 编译器（静态资源）

本目录是 [tyfkda/xcc](https://github.com/tyfkda/xcc) 的 MIT 开源浏览器 WASM 编译器发行资源，用于纯静态 GitHub Pages 版 C 语言练习器的**浏览器内真实编译**，运行时不依赖任何外部 CDN 或后端。

- 上游仓库：<https://github.com/tyfkda/xcc>
- 上游演示站：<https://tyfkda.github.io/xcc/>
- 获取来源：<https://tyfkda.github.io/xcc/wccfiles.zip>（2026 年构建版本）
- 协议：MIT，版权声明见同目录 [`LICENSE`](./LICENSE)（Copyright (c) 2024 tyfkda）

## 文件说明

| 路径 | 说明 |
| --- | --- |
| `wcc.wasm` | 上游 `usr/bin/cc` 编译器（WASI preview1，约 341 KB；SHA-256 `3F8C2E41FCB0B590D4AC83A69BF1832236DCF569818B460500773645B075F2A7`） |
| `manifest.json` | 浏览器按需加载 sysroot 的清单（编译器与 30 个头文件/库） |
| `sysroot/usr/include/` | xcc 标准头文件 |
| `sysroot/usr/lib/wcrt0.a` | WASI crt0 |
| `sysroot/usr/lib/wlibc.a` | xcc WASI libc 静态库（见下方兼容补丁） |
| `patches/` | 对 `wlibc.a` 所做兼容性补丁的源码（`vfscanf.c`、`ferror.c`），便于审计与重建 |

## 兼容性补丁（MIT 允许修改）

为了让题库全部参考答案在浏览器内通过，对随附的 xcc libc 做了两处最小修改（不改上游协议声明）：

1. **`vfscanf.c` 增加 `%c` 转换支持**：上游 libc 的 `vfscanf` 未实现 `%c`，导致 `scanf(" %c", &c)` 返回 0；补丁实现标准 `%c`（含字段宽度、不跳过空白，前导空白由格式串已有逻辑处理），并重新编译替换 `wlibc.a` 中的 `vfscanf.o`。
2. **新增 `ferror()` 与声明**：上游 `stdio.h` 未声明、`wlibc.a` 未实现 `ferror()`；补丁在 `sysroot/usr/include/stdio.h` 增加原型，并在 `wlibc.a` 中新增返回 0 的 `ferror.o`（当前 WASI 内存文件系统不会产生底层读错误）。

补丁后的 `wlibc.a` SHA-256：`2069E9A6FD9585BDE038839BF81676E68B6C274D0C81B4EBA96E124EC888A9BB`。

重新生成补丁对象时，使用同一份 `wcc.wasm` 以 `-c` 编译 `patches/vfscanf.c` / `patches/ferror.c`，再更新 `wlibc.a` 归档与符号索引即可（归档成员头中的 `size` 字段须按 GNU `ar` 规范左对齐补空格，xcc 归档读取器对此敏感）。
