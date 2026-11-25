# Python for AI Engineering：会话整理

会话整理｜共享对象、生成器与标准化
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

可变默认参数在函数定义时创建，重复调用会共享同一列表。需要独立列表时用 None 并在函数内新建。
生成器通常只能消耗一次。把 stream=(x for x in data) 放在 epoch 外，第一轮 sum 后第二轮可能得到 0；若 data 是可重复遍历的列表，可在每轮重新创建生成器。
标准化均值和标准差只用训练集计算，再应用到验证和测试集。keepdims=True 保留轴，便于按预期广播。
原会话收尾时扩展练习尚未完成；现行 LEARNING.md 记录它们及 Phase 0 综合测验已在 2026-11-19 补齐。

来源会话：codex://threads/01a16747-b786-79a0-b9ed-0b23e3933703

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F13-python-for-ai-engineering#hl-codex-course-note-00-13-20261125
