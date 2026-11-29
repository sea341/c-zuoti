# 在线判题后端 · Judge Service

给 `c-practice` 加一个后端：前端把代码 POST 过来，服务端在**一次性容器**里编译运行，逐用例返回结果。

## 为什么必须有沙箱

服务端要执行陌生人提交的 C 代码。没有隔离，就等于把服务器交出去。
下面这些限制缺一不可：

| 限制 | 作用 |
|---|---|
| `--network none` | 断网，防止代码往外发数据 |
| `--memory 256m --memory-swap 256m` | 限制内存，防炸弹 |
| `--cpus 0.5` | 限制 CPU |
| `--pids-limit 64` | 防 fork 炸弹 |
| `--read-only` + `--tmpfs /tmp:size=32m` | 容器根文件系统只读，临时目录限容 |
| `--cap-drop ALL` | 去掉所有 Linux capabilities |
| `--security-opt no-new-privileges` | 禁止提权 |
| `--user 1000:1000` | 容器内以非 root 运行 |
| `--rm` | 每次提交一个全新容器，跑完即删 |
| 4 秒超时、输出上限 64KB | 防死循环与刷屏 |
| 每 IP 每分钟 30 次 | 防刷接口 |

## 两种模式

| 模式 | 说明 | 能对公网开放吗 |
|---|---|---|
| `MODE=bare` | 直接在本机编译运行 | ❌ 绝对不能 |
| `MODE=docker` | 每次提交一个容器 | ✅ 设计目标 |

## 部署（Linux 服务器）

```bash
# 1. 先构建判题镜像
cd pro
docker build -t c-practice-judge:latest .

# 2. 启动服务（它自己会调 docker 起容器）
MODE=docker CONCURRENCY=2 PORT=8890 node service.js

# 或者用 compose
docker compose up -d --build
```

> 注意：`service.js` 需要访问宿主机的 Docker，所以它本身**跑在宿主机上**（或挂载了 `docker.sock` 的容器里）。
> 生产环境建议把它放在反向代理后面，并只允许 `POST /api/run`、`GET /api/problems`。

## 接口

```http
GET  /api/health          -> {ok, mode, problems, gcc, running, queued}
GET  /api/problems        -> 题库（不含答案）
POST /api/run  {id, code} -> {status, results, elapsed_ms}
```

`status` 取值：`AC` 通过 / `WA` 答案错误 / `CE` 编译错误 / `RE` 运行错误 / `TLE` 超时。

## 前端怎么接

打开练习器时加参数即可：

```
http://你的域名:8907/?api=http://你的域名:8890
```

前端会把判题请求发到 `api` 指定的地址，题库与界面仍然来自本地服务。

## 成本

一台 1 核 2G 的云服务器足够几十人同时用（`CONCURRENCY=2` 时队列会排）。
国内 VPS 大约每月十几元起，按实际套餐为准。

## 安全清单（上线前逐条确认）

- [ ] `MODE=docker`，且镜像只装 gcc + node，没有别的工具
- [ ] 容器参数包含 `--network none`、内存/CPU/PID 限制、`--read-only`、`--cap-drop ALL`、`--user`
- [ ] 服务端口不直接暴露公网，前面有 Nginx + HTTPS
- [ ] 每 IP 限流已开启（默认 30 次/分钟）
- [ ] 代码长度上限 20KB、请求体上限 64KB、输出上限 64KB
- [ ] 定期清理 `/tmp` 下残留目录
- [ ] 有监控：队列长度、失败率、容器数量、磁盘占用
- [ ] 宿主机内核与 Docker 保持更新（容器逃逸多来自内核漏洞）
- [ ] 判题镜像定期重新构建，跟上基础镜像的安全补丁

## 本地版（默认）的安全边界

本地版只监听 `127.0.0.1`，并且做了两道防护：

| 防护 | 挡住什么 |
|---|---|
| 校验 `Host` 必须是 127.0.0.1 / localhost | DNS rebinding 把恶意域名解析到本机 |
| 校验 `Origin`，且 `POST` 必须 `application/json` | 任意网页偷偷让本机编译运行代码（简单请求绕过预检） |

已实测：伪造 Origin、`text/plain` 简单请求、伪造 Host 三种方式都被 403 拒绝。