# Dev Environment：会话整理

会话整理｜环境分层与实际运行
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

系统与驱动、语言运行时、包管理器、AI 库分层检查。nvidia-smi 能看到显卡，不等于当前 Python 环境已装好可用的 PyTorch；还需检查 torch.cuda.is_available() 和实际张量设备。
课程中在 WSL 项目环境完成 CUDA 点积，结果 14.0。改用 CPU 不改变这个例子的数学结果。Python、TypeScript、Rust、Julia 的 Hello World 均核验成功。
Shell 内外引号要配对：python -c "print('Hello')"。安装工具报告硬链接失败后回退复制，不等于安装失败，应看退出状态并验证导入。

来源会话：codex://threads/01a0f6a7-e06d-7523-8237-10d2310cfbea

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F01-dev-environment#hl-codex-course-note-00-01-20261125
