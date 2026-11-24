# My Paper Learning Path

论文学习的独立记录与接续入口，由 [learn-paper](skills/learn-paper/SKILL.md) 组织读前检查、精读、代码学习与课程交接。结构参照 [LEARNING.md](LEARNING.md)，论文学习状态以本文件为准。

## Mission

围绕 PRVR 研究学习论文，理解问题、假设、核心机制、公式与实验证据，并逐步达到能够独立读懂官方核心代码、验证关键计算和进行可解释修改的程度。

论文阅读、读前准备、专题补课、测评、代码实践、断点和复习队列均记录在本文件。课程学习继续由 `LEARNING.md` 管理；论文学习时只读取它作为已有课程基础的参照。

## Placement

- Date: 2026-11-24
- Active paper: Paper01 · DL-DKD（ICCV 2023）
- Session naming: `PaperNN-论文短标题`；编号按论文递增，同一篇论文跨会话沿用。新论文取下方 Path 已登记的最大编号加一，至少两位；当前会话标题为 `Paper01-DL-DKD`。
- Zotero workflow: Zotero 管理文献、PDF 和原始批注，本文件管理学习情况；通过文库、条目键和实际读取的页码／批注定位关联。本项目独立安装的 [zotero-cli 技能](skills/zotero-cli/SKILL.md) 与 CLI／MCP 的使用约定见 [AGENTS.override.md](AGENTS.override.md)。
- Learning preferences: 中文分步讲解；先用具体例子建立直觉，再对应论文公式与代码。学习者先预测、解释或实现，助手根据实际表现反馈。
- Preparation: 开始精读前核对论文及代码版本，对照课程记录与已有论文学习证据，用必要的短测确认准备程度，再区分“先补”“边读边补”“后续深入”。
- Course handoff: 学习中发现阻塞性知识缺口时，按 [本地学习约定](AGENTS.override.md) 暂停论文，推荐使用 `learn` 学习对应课程；在当前论文的 Course handoff 中保存交接，完课并通过返回核验后继续。
- Code practice: 从核心函数逐步扩展到一个 batch 的数据流、损失与参数更新，再做可解释的小修改。WSL 实践沿用 [本地学习约定](AGENTS.override.md)，由学习者执行，助手核验本步输出。
- Evidence: 区分“讲解过”“引导运行并核验”“独立解释或推导”“独立实现或修改”；助手查阅源码只记录为静态核对，不代表学习者已掌握。
- Current checkpoint: 2026-11-24，学习者表示正在学习 DL-DKD。本会话已讨论论文与课程衔接方式，助手已核对原版论文身份并静态定位官方训练与蒸馏代码；学习者已读的小节或页码尚未记录，本会话尚未进行读前诊断或论文代码练习核验。
- Next action: 记录学习者当前阅读位置，用概率与 KL、张量形状、训练更新流程的小题确认准备程度，再确定第一项补课或代码阅读任务。
- Record timing: 在一次论文学习结束、暂停或学习者明确要求保存时集中更新；普通答题不逐轮写入。

## Path

| ID | Short title | Paper | Topic | Status | Current focus | Code practice |
|---|---|---|---|---|---|---|
| Paper01 | DL-DKD | DL-DKD · ICCV 2023 | PRVR、动态知识蒸馏 | 进行中（学习者自述） | 读前准备度确认，KL 与原代码衔接 | 助手已静态定位；学习者独立阅读与运行证据待记录 |

## Paper details

### Paper01 · DL-DKD

- Title: Dual Learning with Dynamic Knowledge Distillation for Partially Relevant Video Retrieval
- Authors / venue: Jianfeng Dong 等，ICCV 2023。
- Paper: [CVF 原文](https://openaccess.thecvf.com/content/ICCV2023/papers/Dong_Dual_Learning_with_Dynamic_Knowledge_Distillation_for_Partially_Relevant_Video_ICCV_2023_paper.pdf)。
- Zotero item key: `PQRZNB4E`（条目键，非 BibTeX 引用键）。
- Zotero library / link: My Library（个人库），[在 Zotero 定位论文](zotero://select/library/items/PQRZNB4E)。
- DOI: [10.1109/ICCV51070.2023.01038](https://doi.org/10.1109/ICCV51070.2023.01038)。
- Source status: 2026-11-24 已核对库内题录；本会话尚未读取库内 PDF 全文或批注，附件键与具体阅读定位待实际读取后记录。
- Code: [官方原版代码快照](https://github.com/HuiGuanLab/DL-DKD/tree/8f462aee201f60367e3b3c4c2e8a98cf771f88db)，分支 `iccv`，commit `8f462aee201f60367e3b3c4c2e8a98cf771f88db`，2026-11-24 核对。后续代码阅读与记录使用该快照；切换版本时记录原因与新提交。
- Reading checkpoint: 已读章节、当前公式或疑问待学习者说明；不据助手的源码检查推定阅读进度。
- Near-term goal: 独立解释官方蒸馏损失，并用最小例子验证数值与梯度，再扩展到双分支和一个 batch 的完整训练流程。

#### Readiness

以下为准备检查清单，尚未形成新的测评成绩或掌握结论。

| Knowledge | Current evidence | Priority / verification | Course reference |
|---|---|---|---|
| 概率、softmax、交叉熵、KL | 本会话未诊断 | 核心损失阅读前确认；用小分布计算并解释 KL 的方向 | [01/06 Probability](phases/01-math-foundations/06-probability-and-distributions/docs/en.md)、[01/09 Information Theory](phases/01-math-foundations/09-information-theory/docs/en.md) |
| 张量形状、索引、广播、mask、相似度 | 课程记录有 NumPy 广播与矩阵运算练习；论文场景下的独立解释待验证 | 代码阅读前确认；预测查询、帧和特征各轴的含义及运算结果形状 | [01/12 Tensor Operations](phases/01-math-foundations/12-tensor-operations/docs/en.md)、[01/14 Norms & Distances](phases/01-math-foundations/14-norms-and-distances/docs/en.md) |
| 梯度、参数与 PyTorch 训练流程 | 课程记录有引导学习最小训练流程；迁移到论文代码待验证 | 跟踪训练时补齐；解释前向、损失、反向传播与参数更新的联系 | [01/04 Calculus](phases/01-math-foundations/04-calculus-for-ml/docs/en.md)、[03/11 Introduction to PyTorch](phases/03-deep-learning-core/11-intro-to-pytorch/docs/en.md) |
| InfoNCE、triplet loss、双分支与动态权重 | 尚未记录本会话的学习与测评 | 边读边补；区分各项损失和分支的作用 | [03/05 Loss Functions](phases/03-deep-learning-core/05-loss-functions/docs/en.md)，论文与固定版本代码 |

#### Code practice

第一轮从预先提取的特征进入相似度、损失与参数更新。官方入口读取视觉、RoBERTa 和 CLIP 特征，见 [train.py](https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/train.py#L260-L278)。

| Step | Code / exercise | Evidence to record | Status |
|---|---|---|---|
| 核心计算 | 小分数向量及 [clip_kl_only_pos](https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model_components.py#L81-L99) | 解释正样本选择、有效帧、温度、概率与对数概率、KL 方向；核对最小计算 | 待学习者练习 |
| 一个 batch | [collate_train](https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/data_provider.py#L74-L148) → [DLDKD.forward](https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L103-L146) | 标出数据含义、张量形状、mask、相似度和各项损失 | 待学习者练习 |
| 一次参数更新 | [train_epoch](https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/train.py#L119-L141) | 解释并核验梯度清零、反向传播与优化器更新；区分梯度和参数 | 待学习者练习 |
| 一次可解释修改 | 在最小例子中调整温度或蒸馏权重 | 先记录预测，再运行、对照结果并解释差异 | 待前序练习后安排 |

本会话尚无学习者代码运行结果、独立修改或完整模型复现记录。产生脚本或笔记后，在此补充实际产物链接。

#### Course handoff

当前未发起补课交接。Readiness 中的内容仍为待诊断清单，尚未确认阻塞性缺口或指定补课课程。

实际交接时记录以下信息；课程自身的成绩与完课记录由 `learn` 写入 `LEARNING.md`，论文的暂停原因与返回状态保存在这里。

- Gap / evidence: 具体缺口、学习者的作答或代码表现，以及它为什么影响当前论文理解。
- Paper checkpoint: 论文版本、Zotero 文库与条目键，以及实际读取的附件／页码／批注定位，或代码提交与函数位置；保留未解决的问题和返回后的第一项任务。
- Recommended lesson: 经正文核实的课号、标题、链接，以及明确指定课程的 `learn` 学习请求。
- Status: 等待补课 → 课程学习中 → 待返回核验 → 已恢复；按实际发生更新。
- Return evidence: 相关课程的完课记录位置与日期、返回论文时的短题或代码解释结果；仍未解决的知识点继续保留。

## Progress log

| Date | Paper | Activity | Learner evidence | Checkpoint |
|---|---|---|---|---|
| 2026-11-24 | DL-DKD | 明确读前诊断、课程补课与代码学习流程；建立独立论文学习记录。助手已核对论文身份及官方代码快照。 | 未进行本会话测评；源码静态核对不计为学习者完成。 | 先记录阅读位置并确认准备程度。 |

## Review queue

暂无本会话通过作答或实践确认的复习项；待诊断内容列于 Readiness，不直接当作薄弱点。

后续条目记录：论文、具体概念或代码位置、作答证据、已给提示或补讲，以及下一次独立复测任务。能在新例子中独立解释或实现后，再更新复习状态。
