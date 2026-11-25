# Python Environments：会话整理

会话整理｜解释器与依赖隔离
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

确认实际 Python 应看 sys.executable；安装依赖时 python -m pip 能明确使用同一解释器对应的 pip。新建虚拟环境隔离 Python 依赖，不会升级机器 GPU 驱动。
课程实际做过两个环境的依赖版本对照，以及依赖声明、锁文件与环境重建。不要随意让 pip 与 conda 交替修改同一环境。
CUDA 不可用需分别检查 PyTorch 是否为 CPU 构建、驱动兼容性和当前解释器。

来源会话：codex://threads/01a1061b-816c-7510-a354-be7b3365375e

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F06-python-environments#hl-codex-course-note-00-06-20261125
