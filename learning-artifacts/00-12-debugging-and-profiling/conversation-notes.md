# Debugging and Profiling：会话整理

会话整理｜定位首次异常与测量边界
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

课堂把模型输出除以零，异常沿实际前向计算进入损失，再经 backward 传到梯度。打印标签 Normal loss 不保证值正常，要读取实际数值。
仅构造新损失对象不会重新计算梯度；未再次 backward 时，参数上的 grad 可能仍是旧结果。
99% 准确率本身不能证明数据泄漏，需核对数据来源与划分。性能瓶颈应实测，不能预设数据加载一定最慢。tracemalloc 不代表所有张量底层内存。

来源会话：codex://threads/01a13e5d-7f99-7fa2-b7b0-969f891962b6

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F12-debugging-and-profiling#hl-codex-course-note-00-12-20261125
