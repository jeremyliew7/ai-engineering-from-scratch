# Vectors, Matrices & Operations：会话整理

会话整理｜逆矩阵与网络形状
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

逆矩阵由伴随矩阵除以行列式得到；伴随矩阵要转置代数余子式矩阵，因此索引会交换。课堂 3×3 示例逆矩阵第一行第二列为 −6/11，并与 NumPy 和单位矩阵乘积核验一致。
列向量约定下，3→4→2 网络：W1=(4,3)、b1=(4,1)、W2=(2,4)、b2=(2,1)。中间激活 h 有 4 个分量。
本次 ReLU 仅保留第二个隐藏单元，输出层未加 ReLU，所以输出可为负。广播兼容还需符合计算意图，不能只看是否报错。

来源会话：codex://threads/01a1de26-ab00-7f60-a47f-22e84ba872af

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F01-math-foundations%2F02-vectors-matrices-operations#hl-codex-course-note-01-02-20261125
