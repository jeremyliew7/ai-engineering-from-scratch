# 矩阵论专项路线

以工程矩阵论九章课件为第一资料，沿当前课件章节推进。需要补充定义、条件、推导或例题时，先查《矩阵分析》第 3 版的索引，再实际阅读对应具体页面，随后返回课件。仓库数学课程用于按需补基础和实现练习，学习图、公开课与论文用于进一步配读。考试范围以教师要求为准。

入口：[learn-matrix-theory](../../skills/learn-matrix-theory/SKILL.md)；独立进度：[MATRIX-THEORY-LEARNING.md](../../MATRIX-THEORY-LEARNING.md)。

## 已编写教材

- [学习教材 PDF](textbook/矩阵论-从具体例子到结构与应用.pdf)：52 页，思源字体与宽松间距版。
- [源稿与构建说明](textbook/README.md)：正文、10 幅矢量图、字体及生成脚本，供后续修改。

## 材料

本机 Zotero：My Library → 工程矩阵论（BIKM9ENN）。[资料清单](materials.json)记录实际父条目、附件键、文件哈希与 PDF 页数。
原始文件来自 `C:/Users/JeremyLiew/Downloads/工程矩阵论-Zotero/资料`；教学优先使用 Zotero 存储副本，不依赖下载目录一直存在。大文件不复制进 Git。

- 两张学习图、九章课件和公开课文件统一附在教材条目下。
- 教材为史荣昌、魏丰《矩阵分析》第 3 版，ISBN 9787564031893。PDF 共 285 页，扫描版无文字层；目录为物理第 6–8 页，正文物理页 = 书页 + 8。
- 学习地图、参考资料阅读入口和教材目录索引均为教材条目下的原生笔记。
- 公开课含 MIT 的 Jordan、SVD、低秩近似、伪逆，以及 Stanford 的矩阵指数、SVD 与伪逆文字稿。MIT SVD 习题和答案作为独立 PDF；附件标题标明课程与讲次，教材下的“公开课来源与附件导航”笔记保存讲者、版本和官方来源。

2026-12-01 核对结果：6 个顶层条目（教材、5 篇论文）、25 个实际文件附件、5 篇原生笔记。原有 20 个附件与下载目录原文件的 SHA-256 一致，新增 5 篇论文全文；共 23 份 PDF 均可打开，25 个文件哈希无重复，五篇论文 DOI 无重复。学习地图、阅读入口和教材索引已转成笔记，另有课件目录及公开课来源导航；下载目录原文件保留。合并后空条目及已转换的文字附件移入 Zotero 回收站，未永久删除。NotebookLM 学习法与矩阵论主题无直接关系，已连同其笔记移入回收站。

现有资料足够支持九章系统学习，暂不扩充书单。主线只要求当前课件及必要教材页，公开课用于理解困难处，论文用于专题深入。练习优先取课件与教材习题，补充每单元迁移题；若面向考试，再对照教师作业、范围与历年题检查覆盖。主题重叠但承担不同教学用途的材料保留，不要求全部通读。

教材的 285 页均无可提取文字。本次公开检索未确认同版原生电子书；[同 ISBN 的销售页](https://product.dangdang.com/22507326.html)为纸质书信息，页面通用电子阅读广告不证明该书有电子版。若后续获得新文件，先核对作者、版次、ISBN、目录与文字层，再决定是否替换或新增附件；OCR 副本不算非扫描版。

## 单元与配读

M 编号仅为本地专项单元；下表按课件顺序组织。教材页码范围用于查找，实际配读只取当前知识点需要的页面，不默认要求读完整章。教材与课件第 2、3 章次序不同，第 5 章课件的特征值估计也单列。

| 单元 | 主题与课件 | 教材配读（PDF 物理页） | 仓库课程入口 | 验收方向 |
|---|---|---|---|---|
| M01 | 第1章：线性空间和线性映射 | 第1章，9–60；基与坐标 13，值域与核 33 | 01/01、01/02、01/03 | 用两个基表示同一映射，解释秩与核 |
| M02 | 第2章：内积空间、正规矩阵、Hermite 阵 | 第3章，101–155；投影 114，正规矩阵 123 | 01/01 的投影与 Gram–Schmidt | 手算投影、区分正交与一般投影，说明共轭转置 |
| M03 | 第3章：λ-矩阵与 Jordan 标准形 | 第2章，63–98；Jordan 83 | 01/03 只作特征值基础 | 判断可对角化条件，给出缺陷矩阵例子 |
| M04 | 第4章：矩阵分解 | 第4章，159–182；QR 162，SVD 165 | 01/11、01/17；01/10 的 PCA 可选 | 解释 U、Σ、V 两端空间；核验重构与截断误差 |
| M05 | 第5章：特征值估计 | §3.11 Rayleigh 商，152；盖尔圆读课件第5章 | 01/03 作基础，估计方法读课件 | 用盖尔圆定位特征值，再对照数值结果 |
| M06 | 第6章：矩阵范数及矩阵级数 | 第5章，185–210；诱导范数 191 | 01/14 的向量范数作基础 | 区分矩阵范数与谱半径，说明级数收敛条件 |
| M07 | 第7章：矩阵函数及函数矩阵 | 第6–7章，212–251；指数 230 | 01/13 的浮点误差作背景 | 手算简单矩阵指数，核验常系数微分方程 |
| M08 | 第8章：矩阵的广义逆 | 第8章，252–266；伪逆 257，方程组 260 | 01/11、01/17 | 区分残差最小与解范数最小，用零空间解释非唯一性 |
| M09 | 第9章：矩阵的 Kronecker 积 | 第9章，267–282；列展开 279 | 01/12 只作形状/存储背景 | 用列展开核验 vec(AXB) = (Bᵀ⊗A)vec(X) |

教材没有按课件独立划出的“特征值估计”章；M05 以第5章课件为主。Jordan、λ-矩阵、盖尔圆、矩阵级数与矩阵函数、Kronecker 不能用上述通用课的零散涉及替代完整学习。

学习地图提供的 SVD → 伪逆问题路线可作为已有基础者的入口：课件第4章和第8章 PDF 第27–30页，配教材 §4.3、§8.2–8.3。基础尚不稳时先回 M01–M02；不自动把该建议登记为已选路线。

## 仓库课程

以下对应关系根据 2026-12-01 的课程正文定位；开课前仍需读完整源文件、复核适用条件。

| 课号 | 课程 | 用途 |
|---|---|---|
| 01/01 | [Linear Algebra Intuition](../../phases/01-math-foundations/01-linear-algebra-intuition/docs/en.md) | 基、秩、投影和 Gram–Schmidt |
| 01/02 | [Vectors, Matrices & Operations](../../phases/01-math-foundations/02-vectors-matrices-operations/docs/en.md) | 乘法、形状与基础实现 |
| 01/03 | [Matrix Transformations](../../phases/01-math-foundations/03-matrix-transformations/docs/en.md) | 变换、特征值和特征分解 |
| 01/10 | [Dimensionality Reduction](../../phases/01-math-foundations/10-dimensionality-reduction/docs/en.md) | PCA 应用扩展 |
| 01/11 | [Singular Value Decomposition](../../phases/01-math-foundations/11-singular-value-decomposition/docs/en.md) | SVD、低秩近似和伪逆 |
| 01/12 | [Tensor Operations](../../phases/01-math-foundations/12-tensor-operations/docs/en.md) | shape、stride、reshape；不等同 Kronecker 理论 |
| 01/13 | [Numerical Stability](../../phases/01-math-foundations/13-numerical-stability/docs/en.md) | 浮点误差；不等同矩阵函数算法 |
| 01/14 | [Norms and Distances](../../phases/01-math-foundations/14-norms-and-distances/docs/en.md) | 向量范数；不覆盖完整矩阵级数 |
| 01/17 | [Linear Systems](../../phases/01-math-foundations/17-linear-systems/docs/en.md) | LU、QR、Cholesky、最小二乘、条件数 |

## 经典论文选读

| 问题 | 论文 DOI |
|---|---|
| 伪逆为什么唯一 | Penrose (1955), [A Generalized Inverse for Matrices](https://doi.org/10.1017/S0305004100030401) |
| SVD 怎样解最小二乘 | Golub & Reinsch (1970), [Singular Value Decomposition and Least Squares Solutions](https://doi.org/10.1007/BF02163027) |
| 截断 SVD 的低秩最优性 | Eckart & Young (1936), [The Approximation of One Matrix by Another of Lower Rank](https://doi.org/10.1007/BF02288367) |
| 数学公式与浮点算法为何不同 | Moler & Van Loan (2003), [Nineteen Dubious Ways…](https://doi.org/10.1137/S00361445024180) |
| Kronecker 与矩阵方程 | Van Loan (2000), [The Ubiquitous Kronecker Product](https://doi.org/10.1016/S0377-0427(00)00393-9) |

五篇论文均已补入期刊全文 PDF，页数依次为 8、18、8、47、16；下载来源保存在附件 URL 与资料清单。题名、作者、出版年月、期刊、卷期、页码、DOI、ISSN 和语言已核对；摘要仅保留可核实的原文，不为填满字段编写摘要。阅读时仍按具体附件和页码定位。
