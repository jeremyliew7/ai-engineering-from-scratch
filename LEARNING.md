# My AI Engineering Path
<!-- Managed by the ai-engineering-from-scratch learning skills.
     Repo: https://github.com/rohitg00/ai-engineering-from-scratch -->

## Mission

补齐 AI 工程全链路、加强研究基础、做出可用产品，并理解日常使用的 AI 系统。首个作品目标是 AI Agent。

从头完整学习本仓库的 20 个阶段、542 节课程，不跳过任何阶段。按仓库的 AGENTS.md 和原生学习技能执行，用中文分节讲解、逐步理解与实践。

## Placement

- Date: 2026-10-01
- Score: self-selected
- Entry point: Phase 0: Setup & Tooling
- Pace: ~10 hours/week
- Execution environment: 用户约定相关课程代码统一在本地 WSL2（Ubuntu-24.04）中运行；使用 Linux shell、路径和 WSL 内的解释器及依赖。当前课程环境是学习者在仓库内重新创建的 .venv；前序 Windows .venv 与 .venv-wsl 已由学习者清理，主目录的既有环境未搬迁或复制。
- Verified WSL environment: /mnt/d/JeremyLiew/Documents/ResHub/10-Projects/ai-engineering-from-scratch/.venv，Python 3.12.14；sys.executable 指向该环境的 bin/python，sys.prefix 指向该 .venv，sys.base_prefix 为 /home/jeremyliew7/.local/share/uv/python/cpython-3.12.14-linux-x86_64-gnu。仓库环境已通过课程 beginner --show-later 检查，Python/Git 2/2 必需项与 9 项后续工具均通过。NumPy 2.5.3；Node.js 22.23.3、pnpm 12.8.1 由 WSL 交互式 Bash 的 fnm 初始化；Rust/Cargo 1.98.1、Julia 1.13.1。PyTorch 2.6.0+cu124 实测 CUDA 可用，RTX 4060 Laptop GPU 张量位于 cuda:0，点积结果 14.0。
- Path migration verified (2026-11-04): 仓库已迁至 D:\JeremyLiew\Documents\ResHub\10-Projects\ai-engineering-from-scratch；WSL 路径为 /mnt/d/JeremyLiew/Documents/ResHub/10-Projects/ai-engineering-from-scratch。已修复 Ubuntu-24.04 的 .venv 激活脚本与命令入口、.bashrc 中的项目自动激活条件，以及 Windows .venv-win 的激活脚本与 NumPy 命令启动器。新开 WSL 交互式 Bash 可自动激活项目环境；两端激活后解释器与环境前缀均指向新目录，NumPy 点积通过；WSL IPython、JupyterLab、torchrun 与 CUDA 点积复验通过。此为环境迁移记录，不改变课程断点与成绩。
- Learning preferences: 中文分节讲解；环境操作由学习者按引导在 WSL 手动执行，助手可读取本聊天右侧终端核验输出。课后测验一次展示全部题目，学习者集中回答，再逐题反馈。
- Conversation notes: 课末根据实际问答整理独立蓝色网页笔记，标记“会话整理”及来源，保留学习者原色和原注；核验后导出归档。详见 AGENTS.override.md。
- Course page and notes: 每次用 `learn` 时在 Codex 右侧打开对应的本地课程原页。课后同步网页完课状态，并归档本课高亮和笔记，具体流程见 [AGENTS.override.md](AGENTS.override.md)。
- Teaching cadence: 答对后直接推进下一小段，不反复要求说继续；预测与运行环节等待作答。WSL 运行时提供完整可复制命令；lesson-screen 实时同步并沿用统一样式。
- Lesson-end Git workflow: 每学完一节课，集中保存学习记录后检查并提交本课相关变更，无需再次确认；仅暂存本课记录、练习产物及必要配置，排除虚拟环境、密钥和无关改动，遵循仓库提交与验证规则。默认仅本地提交，推送需用户明确要求。
- Restart: 用户明确选择重新开始全量学习；本轮不继承旧分级成绩、旧完成记录或旧断点。
- Next lesson: phases/01-math-foundations/05-chain-rule-and-autodiff
- Current checkpoint: 2026-11-25，Day11 01/04 Calculus for Machine Learning 完成，完整中文译文已交付并保存，课后测验独立选择 D/B/C，3/3。完成逐段代码讲解、NumPy 同初始化对照和三道引导练习，实际 WSL 输出已核验；未声称独立实现完整训练器。网页已标记完成（Phase 01 为 4/22），本课 1 条高亮已导出。下次先以新例子复测 Review queue，再进入 01/05。详见 learning-artifacts/01-04-calculus-for-ml/session-notes.md。
- Source snapshot: 1bafaa88bb4668356791150bec3a6d7df38387eb
- Estimates: 下表采用 ROADMAP.md 各阶段标题的工时，合计 1,128 小时；与其开头及结尾总数不一致，仅作粗略参考，不承诺完课日期。

## Path

个人补充路线：[计算机视觉成像与多视图几何](learning-artifacts/04-vision-geometry/README.md)（2026-11-29 建立，未开始）。采用 FPCV 主课与 Zotero 中 Szeliski 教材配读；多帧 SfM 以教材第 11 章为主。作为 Phase 04 补充，由 [learn-fpcv](skills/learn-fpcv/SKILL.md) 教学，进度独立保存在 [FPCV-LEARNING.md](FPCV-LEARNING.md)，不改变当前通用课程断点。

| Phase | Name | Status | Est. hours |
|-------|------|--------|------------|
| 0 | Setup & Tooling | Done | 14 |
| 1 | Math Foundations | Do | 23 |
| 2 | ML Fundamentals | Do | 21 |
| 3 | Deep Learning Core | Do | 15 |
| 4 | Computer Vision | Do | 27 |
| 5 | NLP — Foundations to Advanced | Do | 30 |
| 6 | Speech & Audio | Do | 18 |
| 7 | Transformers Deep Dive | Do | 14 |
| 8 | Generative AI | Do | 14 |
| 9 | Reinforcement Learning | Do | 13 |
| 10 | LLMs from Scratch | Do | 26 |
| 11 | LLM Engineering | Do | 19 |
| 12 | Multimodal AI | Do | 65 |
| 13 | Tools & Protocols | Do | 43 |
| 14 | Agent Engineering | Do | 55 |
| 15 | Autonomous Systems | Do | 20 |
| 16 | Multi-Agent & Swarms | Do | 28 |
| 17 | Infrastructure & Production | Do | 32 |
| 18 | Ethics, Safety & Alignment | Do | 31 |
| 19 | Capstone Projects | Do | 620 |

## Progress log

| Date | Lesson | Quiz | Note |
|------|--------|------|------|
| 2026-10-02 | 00/01 | 3/3 (100%) | 在仓库内手动搭建 WSL .venv，完成 CUDA 点积、环境检查与四语言 Hello World；理解硬链接与依赖隔离，修正了 Python 命令的嵌套引号。 |
| 2026-10-02 | 00/02 | 3/3 (100%) | 手动完成暂存提交、分支切换与合并、模型忽略规则、历史查看及 Fork 推送；纠正 --cache 拼写，区分提交署名与 HTTPS Token 认证。 |
| 2026-10-02 | 00/03 | 3/3 (100%) | 手动验证 WSL GPU 与 8 GiB 显存；预热 3 次、计时 10 次平均的矩阵乘法实测约 12.2 倍；澄清预热、中间张量和 fp16 仅算权重的容量限制。 |
| 2026-10-03 | 00/04 | 3/3 (100%) | 在 WSL 手动完成 MiMo SDK 与原始 HTTP 调用及假密钥 401 实验；深入理解序列化、UTF-8 编码、反序列化和 Python 类型，区分密钥保存位置与请求头位置。 |
| 2026-10-04 | 00/05 | 3/3 (100%, 第2题讲解后确认) | 完成 WSL JupyterLab Notebook、计时、CSV与绘图、重启从头运行及教材脚本；澄清行列标签和隐藏状态，处理 Agg 警告；同日暖身复查通过隐藏依赖。 |
| 2026-10-04 | 00/06 | 3/3 (100%) | 完成两环境 NumPy 版本隔离、项目依赖声明、锁文件生成与新环境重建；纠正解释器选择和相对路径误解，修正教材脚本 CRLF 后检查全通过。 |
| 2026-10-08 | 00/07 | 3/3 (100%) | 完成 GPU 镜像构建、CUDA 点积、bind mount 持久化、Compose 服务名通信与 HTTP 端口映射；纠正 CMD 与持久化误解，复习 runtime/devel；未实际重建 runtime 对比大小或新增依赖。 |
| 2026-10-10 | 00/08 | 3/3 (100%) | 验证 WSL Python 与 Notebook、Pylance 类型检查、Black 格式化、Ruff 修复及 Remote SSH；纠正类型提示运行时强制检查的误解，恢复默认排除后诊断恢复；远程 GPU 异常未作修复。 |
| 2026-10-10 | 00/09 | 3/3 (100%) | 完成 WSL 数据加载/流式读取、格式转换、可复现划分、缓存与教材工具；纠正划分基数、仅本地缓存和 Git 历史保留误解；另行授权完成工具镜像配置。 |
| 2026-10-10 | 00/10 | 3/3 (100%) | 完成 WSL 管道、作业控制、tmux 三窗格和资源监控；纠正重定向顺序与前台等待误解，确认别名不跨 Shell 同步；SSH/rsync 仅概念练习。 |
| 2026-10-15 | 00/11 | 3/3 (100%) | 完成 WSL 隐藏文件、脚本权限、进程终止及磁盘缓存排查；澄清解释器读取与直接执行的区别，理解 744、sudo、apt、服务启动、传输方向和 CRLF；远程传输仅概念练习。 |
| 2026-10-19 | 00/12 | 3/3 (100%, 独立作答) | 完成调试、计时、性能/内存分析、TensorBoard 学习率对照、VS Code 单步和真实 NaN 注入；补学 PyTorch 最小训练流程，纠正权重与梯度、验证集与测试集的混淆；过拟合仅作概念判断。 |
| 2026-11-09 | 00/13 | 2/2 (100%, 独立作答) | 交互学习 Python 对象、生成器、异常、类型、文件处理与 NumPy 广播；WSL 运行课程演示和百万元素点积对照，审阅代码审查提示，完整工具链尚未独立实现。2026-11-19 补齐 5 道扩展练习，独立预测后按引导在 WSL 核验了随机种子与划分、中位数、20 万行 CSV 的流式读取、三档矩阵向量乘法和 566 个文件的 AST 统计。 |
| 2026-11-15 | 01/01 | 3/3 (100%, 独立作答) | 完成线性代数概念、引导代码运行与六道练习核验；纠正行列混淆，澄清投影直线与残差、梯度；完整库尚未独立实现。 |
| 2026-11-18 | 01/02 | 2/2 (100%, 独立作答) | 能解释广播轴与计算意图，手算代数余子式与伴随矩阵索引；WSL 验证三个 2×2 逆及奇异输入、3×3 逆与 NumPy 对照、3→4→2 网络前向传播。 |
| 2026-11-19 | 01/03 | 3/3 (100%, 独立作答) | 完成三道引导练习：正方形变换与距离、特征值 5/2 的手算和双实现对照、8 点复合变换与 det=1.2；测验后补强特征分解和特征方向分量的指数变化。 |
| 2026-11-25 | 01/04 | 3/3 (100%, 独立选择，未附理由) | 完成数值导数、Hessian/Taylor、链式法则与 Jacobian、线性回归逐段阅读；WSL 核验 NumPy 同初始化结果及三道引导练习。混合偏导与平移碗首步独立推导正确；多分支反传、Newton 曲率缩放及动量转向需隔日复测。 |

- 2026-11-19，Phase 0 综合测验独立作答 8/8（Mastered）。

## Review queue

- 01/03 Matrix Transformations：01/04 开课暖身已独立通过特征基坐标 (2,1)、两次缩放后 (8,1)、标准坐标 (9,1)，以及负特征值翻转和初始零分量保持为零。移出待复测项。
- 01/04：下次用新例子独立复测多路径链式法则（先漏乘局部导数，补讲后 46 正确）、Jacobian 列的变化量与变化率及 Jᵀg、Hessian 混合偏导与 Newton 曲率缩放。另检查更新前后损失打印时机、动量转向中 grad 与 v 的区别（先答 −1，拆解后新例 0.055 向右正确）。
