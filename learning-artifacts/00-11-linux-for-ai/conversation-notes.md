# Linux for AI：会话整理

会话整理｜权限与换行分别排查
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

直接执行脚本缺少执行权限，可用 chmod +x；/bin/bash^M: bad interpreter 则可能是 CRLF 的回车混进解释器路径，应改为 LF，增加执行权限不能修复文件内容。
显式调用解释器读取脚本与直接执行脚本的权限要求不同。du 查看目录占用，结合排序定位大目录；缓存能否清理要看用途。
tmux 可使远程进程不依赖客户端连接持续存在，前提是进程不依赖客户端提供数据；服务器重启后仍需重新启动并从检查点恢复。

来源会话：codex://threads/01a12971-f881-7821-889b-b651ebd7664a

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F11-linux-for-ai#hl-codex-course-note-00-11-20261125
