# Docker for AI：会话整理

会话整理｜容器与宿主机存储
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

完成 GPU 镜像、bind mount、Compose 服务通信和端口映射实践。构建命令所在盘符不决定 Docker 镜像的存储位置，Docker Desktop 有自己的数据盘。
bind mount 指向的项目文件仍在宿主机原目录；镜像、容器可写层、命名卷与构建缓存由 Docker 管理。Docker 数据盘迁移和 Ubuntu 发行版迁移是两件事。
历史讨论了整体 WSL 迁移保持 Linux 内部路径的原理；迁移建议不应等同于已执行结果。runtime 镜像大小对比当时未实际重建验证。

来源会话：codex://threads/01a1067a-fbe3-7fd1-b13c-a4897aeaaccb

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F07-docker-for-ai#hl-codex-course-note-00-07-20261125
