# 判题镜像：gcc + node，只用来编译和运行提交的代码
FROM node:20-slim

RUN apt-get update \
 && apt-get install -y --no-install-recommends gcc libc6-dev \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /work
COPY harness.js /opt/harness.js

# 容器内不保留任何默认入口，由 service.js 用 sh -c 驱动
CMD ["node", "/opt/harness.js"]