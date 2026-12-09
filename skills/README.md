# 本项目 Skills 使用指南

本目录保存 AI Engineering from Scratch 的技能源码，涵盖互动学习、论文阅读、项目实践、认证准备、图解与手册制作，以及课程仓库维护。Skill 是供 AI 助手按需读取的工作流程，可以附带参考资料、模板和脚本；注册技能本身不会启动课程、运行脚本或完成练习。

截至 2026-12-01，本目录有 **23 个技能源码**，本机有对应的 **23 个项目级发现入口**。具体执行规则以各技能的 `SKILL.md` 为准，本地学习流程同时遵循 [AGENTS.md](../AGENTS.md) 和 [AGENTS.override.md](../AGENTS.override.md)。

## 从哪里开始

| 你的需求 | 优先使用 |
|---|---|
| 同步上游、维护关联本地产物并说明变更 | `course-update` |
| 从当前断点继续通用课程 | `learn` |
| 学习 FPCV 成像、标定与多视图几何补充路线 | `learn-fpcv` |
| 学习矩阵论，结合通用数学课与工程矩阵论资料 | `learn-matrix-theory` |
| 第一次制定通用课程学习计划 | `start-learning` |
| 不确定自己的基础适合从哪里开始 | `find-your-level` |
| 想找某个知识点对应的课程 | `course-guide` |
| 精读论文、检查前置知识或读懂论文代码 | `learn-paper` |
| 检索 Zotero 文献、读取论文或学习批注 | `zotero-cli` |
| 模拟面试、事故场景和面试薄弱项复盘 | `interview-prep` |
| 检查一个阶段是否掌握 | `check-understanding` |
| 分阶段动手做一个项目 | `build-project` |
| 集中学习 MCP、Agent Skills 或逆向工程 | 对应的 `learn-*` 技能 |
| 在上课时用浏览器显示课程图和代码过程 | `lesson-screen` |
| 生成静态机制图 | `blueprint-figure` |
| 用动画或滑块解释变量怎样影响结果 | `motion-figure` |
| 将整个流程做成可操作的机器演示 | `isometric-explainer` |
| 编写可追溯、可复核的长篇技术手册 | `write-manual` |

已有学习进度时，直接使用对应的继续学习技能。无需为了继续一课而重新运行入门评估或创建第二份学习计划。

## 1. 入门与通用课程：5 个技能

| 技能 | 用途 | 示例请求 |
|---|---|---|
| [start-learning](start-learning/SKILL.md) | 访谈学习目标、评估起点，建立或调整通用课程计划 | “使用 start-learning，为我制定课程学习计划。” |
| [find-your-level](find-your-level/SKILL.md) | 用诊断题定位知识基础，建议课程起点 | “使用 find-your-level，评估我适合从哪个阶段开始。” |
| [course-guide](course-guide/SKILL.md) | 根据问题、主题或故障，定位相关课程和下一步入口 | “使用 course-guide，找讲 KV cache 的课程。” |
| [learn](learn/SKILL.md) | 读取学习偏好和断点，分步讲解、练习、测验并维护课程进度 | “使用 learn，从 LEARNING.md 的 Current checkpoint 继续。” |
| [check-understanding](check-understanding/SKILL.md) | 根据指定阶段的教材生成 8 道诊断题，反馈薄弱点和复习课程 | “使用 check-understanding，检查我对 Phase 00 的掌握。” |

`find-your-level` 用于判断起点，`check-understanding` 用于检验某一阶段，`learn` 则负责持续学习。`course-guide` 主要负责找路，不替代一整课的互动教学。

## 2. 项目、专题、认证与面试：9 个技能

| 技能 | 用途 | 进度文件 |
|---|---|---|
| [build-project](build-project/SKILL.md) | 按项目阶段推进：阅读任务、预测、自己编写代码、运行评分器、复盘。提供提示，不直接交付完整解答 | `PROJECTS-LEARNING.md` |
| [learn-matrix-theory](learn-matrix-theory/SKILL.md) | 结合仓库矩阵课程与 Zotero 教材、课件、公开课和论文，独立记录学习证据 | `MATRIX-THEORY-LEARNING.md` |
| [learn-fpcv](learn-fpcv/SKILL.md) | 以 Zotero 讲义和 Szeliski 教材学习视觉几何，保存实际作答与实践证据 | `FPCV-LEARNING.md` |
| [learn-mcp](learn-mcp/SKILL.md) | 专题学习 MCP 客户端、服务器、传输、安全、网关及验证；保留实际请求与响应证据 | `MCP-LEARNING.md` |
| [learn-agent-skills](learn-agent-skills/SKILL.md) | 学习技能发现、调用、安全、评估、打包和移植；要求真实宿主上的操作证据 | `AGENT-SKILLS-LEARNING.md` |
| [learn-reverse-engineering](learn-reverse-engineering/SKILL.md) | 学习二进制格式、反汇编、控制流、伪代码、类型恢复与验证；仅分析自己编译或获书面授权的程序 | `REVERSE-ENGINEERING-LEARNING.md` |
| [claude-certification](claude-certification/SKILL.md) | 选择 Claude 认证准备路线，进行互动教学、实验、诊断、模拟考试和薄弱项复习 | `CLAUDE-CERTIFICATION.md` |
| [mcpa-certification](mcpa-certification/SKILL.md) | 按仓库的 MCPA 路线学习，执行协议实验、产物验证、诊断和模拟考试 | `MCPA-CERTIFICATION.md` |

| [interview-prep](interview-prep/SKILL.md) | 基于本地题库逐题提问、等待作答、评分与追问，将薄弱项关联到课程；不提前展示答案 | `INTERVIEW-LEARNING.md` |

示例请求：

```text
使用 interview-prep，开始一次 AI 工程模拟面试。
使用 build-project，先列出当前已就绪的项目，让我选择。
使用 learn-mcp，继续 MCP 专题路线。
使用 learn-agent-skills，从技能发现与调用开始学习。
使用 learn-reverse-engineering，检查前置条件后开始第一课。
使用 claude-certification，先比较仓库提供的准备路线。
使用 mcpa-certification，先做诊断，再制定学习计划。
```

专题顺序由 [learning-paths/](../learning-paths/) 中对应的清单决定，不一定等于课程编号顺序。各路线独立保存进度，不应混入通用课程的 `LEARNING.md`。MCP 路线兼容旧进度文件名 `MCP-ENGINEERING-LEARNING.md`，迁移由 `learn-mcp` 处理。

认证技能提供的是仓库维护的独立学习与练习流程，不负责报名或颁发证书，也不保证通过考试。考试信息以对应 `certifications/` 目录的来源记录及当前官方规则为准。

## 3. 课程画面、图解与手册制作：6 个技能

这些技能用于制作内容，不会替代学习路线，也不会自动修改学习进度。

| 技能 | 适用场景与产物 | 使用成本和边界 |
|---|---|---|
| [lesson-screen](lesson-screen/SKILL.md) | 上课时在本机浏览器显示课程图、代码轨迹和预测题，也可在同意后为本课制作新图 | 需要 Node.js 20+ 和本机浏览器；不安装额外包。新图按形式约需 5—120 分钟，屏幕点击不作为成绩或实验凭据 |
| [blueprint-figure](blueprint-figure/SKILL.md) | 静态 SVG 机制图：时序、结构、数据流、对比、时间线、树、状态机、决策和分层，共九类 | 从真实代码、规范或日志取名；附生成脚本，检查字号、重叠、配色和可访问性。数值趋势图应另用绘图工具 |
| [motion-figure](motion-figure/SKILL.md) | SVG 动画、滑块实验、交互式机制页面及抖动纹理页眉 | 课内图使用课程图形运行时；独立机制页有 HTML 模板。需要验证交互、窄屏和减少动态效果的行为；课内图还需 Chrome 与 puppeteer-core 运行几何审计 |
| [isometric-explainer](isometric-explainer/SKILL.md) | 把流程表现为有工位、有运动部件的等距机器，支持运行、单步、故障与修复 | 先建立可测试的确定性状态模型，再绘制彩色材质、墨线和引线标签；需要模型测试及浏览器截图验证 |
| [course-style](course-style/SKILL.md) | 本课程的配色、字体、图号、布局、英文写作及无障碍参考 | 主要是规范库，没有独立绘图流程；规则针对本课程风格，不应默认套用于其他品牌或中文写作 |
| [write-manual](write-manual/SKILL.md) | 为固定版本的协议、工具或运行时编写系统手册，包含来源、采集记录、图解和审计 | 需要可复核的采集证据、可运行构建示例、逐图渲染检查和两位独立审阅者；实测图从原始记录汇总并展示各次运行，实际运行成本随主题而变 |

示例请求：

```text
使用 lesson-screen，显示这节课的课程图和代码过程。
使用 blueprint-figure，根据这段真实代码画一张训练步骤时序图。
使用 motion-figure，做一个能调整学习率的交互演示，并说明模型的简化条件。
使用 isometric-explainer，把有缓存、重试和失败分支的请求流程做成机器演示。
使用 course-style，检查这张课程图的配色、字体和可访问性。
使用 write-manual，先为指定版本的工具拟定来源清单、采集方案和目录。
```

`blueprint-figure` 和 `motion-figure` 自带必要的参考资料，可独立使用。需要严格统一课程风格时，再配合 `course-style`。`write-manual` 会使用静态图规范；`isometric-explainer` 自带几何工具和模板。

`lesson-screen` 由教学技能在符合环境条件时提出，是否启用由学习者决定；启动后才会运行本地服务。认证路线只在教学模式使用，进入测评前应停止画面。它不替代完整中文译文的前置交付；练习页可在浏览器保存自己的进度，导师不会把它写入课程成绩或学习记录。

这些包包含本地脚本和模板，但不等于运行依赖已经安装。绘图构建通常需要 Node.js，交互页面还需要浏览器验证；课程实验、认证和手册采集所需的 Python、编译器或服务，按具体任务检查。确定性模拟的时间与数字应标明为模拟值，不能当作真实系统的实测结果。

## 4. 课程仓库维护：1 个技能

| 技能 | 用途 | 示例请求 |
|---|---|---|
| [course-update](course-update/SKILL.md) | 同步远程，维护受影响的译文、练习、笔记、配置和文档，检查英文教材 PDF 版本并逐项说明；维护技能清单、按选择注册技能，验证并本地提交 | “使用 course-update，更新课程仓库并同步受影响的本地产物，告诉我修改了哪些内容。” |

该技能把本次完整维护流程封装为一个入口。关联更新不限于译文：例如源函数改名要检查练习导入，课程配置路径变化要检查笔记和配置，技能新增要检查目录入口及 README。完整维护还会检查作者 Release 中的英文教材 PDF；新版按标签保存到本地 `book/editions/` 并保留旧版，PDF 不进入 Git。需要重跑才能证明的实验结果会标为待验证，不会直接改写成绩或完成记录。

默认执行完整维护并提交本轮相关变更；可以限定“只检查”“维护已合入更新，不再拉取”“暂不提交”。新增技能仍先列清单供选择，已有明确授权则直接执行；推送仍需明确授权。

## 5. 论文与文献库：2 个技能

| 技能 | 用途 | 示例请求 |
|---|---|---|
| [learn-paper](learn-paper/SKILL.md) | 对照课程进度诊断论文前置知识，衔接 learn 补课，分步精读公式与官方代码；在 PAPERS.md 保存证据与断点 | “使用 learn-paper，继续 Paper01 DL-DKD。” |
| [zotero-cli](zotero-cli/SKILL.md) | 检索 Zotero 条目，读取论文全文、指定页码与批注，按请求管理文献库 | “使用 zotero-cli，找到我正在学习的 DL-DKD 论文。” |

2026-11-24 将 ResHub 已安装版本的 `SKILL.md` 和 `reference.md` 完整安装到本项目，作为独立维护的技能源码。项目发现入口只指向本项目的 `skills/zotero-cli/`；此版本不会随 ResHub 技能修改而自动更新。运行时使用本机已有的 `zotero-cli`，已加载的 Zotero MCP 也可按需使用。

2026-12-09 将本项目与 ResHub 的两份技能源码同步至官方 [Zotero MCP v0.17.5](https://github.com/54yyyu/zotero-mcp/tree/v0.17.5/src/zotero_mcp/skills/zotero-cli)，保留上游 `SKILL.md` 与 `reference.md` 原文。更新涵盖读取权限核验、PDF 页内定位与标注、笔记格式及本地 PDF 导入等操作说明。

CLI 与 MCP 由同一个 `zotero-mcp-server[semantic,pdf]` 安装包提供，本机版本为 `0.17.5`。项目 `.codex/config.toml` 通过 `zotero-mcp` 命令复用该安装，不在课程虚拟环境另装一份。更新程序后，已启动的 MCP 连接需要重新加载；以新进程的握手和文献读取结果确认可用。

本次验证通过：依赖一致性检查、CLI 文献检索与 PDF 单页读取，以及新 MCP 进程的 `0.17.5` 版本握手、38 个工具发现和真实文献检索。项目发现入口与两份官方技能文件的 SHA-256 一致。

`learn-paper` 负责论文学习流程，按需调用 `zotero-cli` 读取文献来源，使用 `course-guide` 定位补课内容，再交给 `learn` 完成课程学习。确认阻塞性缺口时保存论文断点，补课完成并通过返回核验后继续。

Zotero 管理文献、PDF 与原始批注；论文学习准备度、读码进度、补课交接与断点保存在 [PAPERS.md](../PAPERS.md)。会话按 `PaperNN-论文短标题` 命名，同篇沿用编号，新论文递增。具体学习约定见 [AGENTS.override.md](../AGENTS.override.md)。

## 在 Codex 中怎样调用

最直接的方式是在聊天中明确写出技能名和目标：

```text
请使用 learn，读取我的学习偏好和断点，继续通用课程。
请使用 blueprint-figure，画出本段代码的数据流，并注明依据。
```

Codex CLI 和 IDE 扩展也支持通过 `/skills` 选择，或用 `$技能名` 显式提及。桌面界面的选择入口以实际版本为准；直接写“使用 skill-name”不依赖选择器的位置。自然语言请求与技能描述匹配时，助手也可以自动选用技能。

`/learn` 这类独立斜杠命令是部分宿主的约定，不应当作所有客户端通用的调用语法。技能名称可跨宿主复用，调用入口由宿主决定。[Codex 官方技能说明](https://learn.chatgpt.com/docs/build-skills)

## 本项目的目录与注册方式

| 位置 | 作用 |
|---|---|
| `skills/<name>/SKILL.md` | 技能源码：用途、触发条件和执行流程 |
| `skills/<name>/references/` | 需要时读取的规范和参考资料，部分技能提供 |
| `skills/<name>/templates/`、`kit/` | 模板或工具库，部分技能提供 |
| `.agents/skills/<name>/` | 本地 Codex 的项目级发现入口；当前为指向对应源码目录的 Windows Junction |
| `.claude/skills/` | 仓库面向 Claude Code 的发现位置，不是本地 Codex 的注册入口 |

本机的 23 个入口都指向本仓库的 `skills/`，不是另外复制的一套源码。修改或同步源码后，入口会读取对应文件；若新增一个技能目录，仍需为它建立发现入口。

2026-11-24 补齐 `learn-paper` 后，通过同一 `skills/list` 流程复核项目技能共 21 个；`learn-paper` 为 `scope=repo`、`enabled=true`，路径位于本项目。技能格式、文件引用和项目入口清单检查通过。

2026-11-24 通过 Codex app-server 的 `skills/list`（`forceReload=true`）复核项目技能共 20 个；新增 `zotero-cli` 为 `scope=repo`、`enabled=true`，解析路径位于本项目 `skills/zotero-cli/SKILL.md`。技能格式校验通过，项目技能清单检查无漂移。

2026-11-15 通过 Codex app-server 的 `initialize` → `initialized` → `skills/list`（`forceReload=true`）复核全部 19 个项目技能，均为 `scope=repo`、`enabled=true`，包括本次获选注册的 `interview-prep`。Junction 目标与源码哈希一致。

2026-10-19 已通过 Codex app-server 的 `skills/list` 复核本次新增的六个技能：`blueprint-figure`、`motion-figure`、`isometric-explainer`、`course-style`、`write-manual`、`learn-reverse-engineering`，均为 `scope=repo`、`enabled=true`。项目级注册让它们能在本仓库中发现；需要其他项目使用时，另行选择注册范围。

Windows Junction 是本机文件系统入口。本仓库源码同步到新机器、目录移动或在 WSL 中运行另一份 Codex 客户端后，应重新检查发现结果，不能仅凭本机曾成功注册就认定可用。

## 本地学习约定

- 通用学习从 `LEARNING.md` 的学习偏好与 Current checkpoint 继续；专题和项目读取各自的进度文件。
- 新课先核对完整英文源文，保存完整中文译文并在聊天中完整交付，再进入分步互动教学。译文放在 [learning-artifacts/course-translations/](../learning-artifacts/course-translations/)。
- 普通答题直接反馈，文件更新集中在课末或暂停时；明确要求保存时按当次要求执行。
- 学习环境沿用当前约定的 WSL 环境；安装、迁移或删除环境按用户授权执行。
- 学习者实践使用独立产物目录或工作区，不覆盖课程参考代码。项目导师提供提示，不把参考解答当作学习者作业。
- 每课结束后，按本地约定验证并提交本课相关变更；推送需要明确授权。

本指南不保存课程成绩或断点，避免与各路线的进度文件形成两份记录。

## 更新和排查

在仓库根目录的 PowerShell 中查看入口：

```powershell
Get-ChildItem -LiteralPath .agents/skills -Directory |
    Select-Object Name, LinkType, Target

Test-Path -LiteralPath .agents/skills/blueprint-figure/SKILL.md
```

更新后检查以下事项：

1. 对应 `skills/<name>/SKILL.md` 存在，参考文件和模板齐全。
2. `.agents/skills/<name>` 指向当前仓库中的正确目录。
3. 客户端技能清单能发现它，且没有被禁用；目录存在不等于已验证客户端加载。
4. 先直接点名技能尝试调用。Codex 通常自动检测变化；仍未显示时可重启客户端。
5. 保持一份源码和对应入口，避免复制旧版后出现同名技能。维护本清单时同步增删条目。

部分上游技能介绍仍保留旧的课程总数。选择课程以当前 [README.md](../README.md)、[ROADMAP.md](../ROADMAP.md) 和路线清单为准，不根据技能描述里的历史数字推断当前课程规模。
