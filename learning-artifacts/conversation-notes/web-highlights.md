# Highlights

## Dev Environment

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F01-dev-environment

> Dev Environment

Colour: blue · Section: Dev Environment

Note: 会话整理｜环境分层与实际运行 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 系统与驱动、语言运行时、包管理器、AI 库分层检查。nvidia\-smi 能看到显卡，不等于当前 Python 环境已装好可用的 PyTorch；还需检查 torch.cuda.is\_available\(\) 和实际张量设备。 课程中在 WSL 项目环境完成 CUDA 点积，结果 14.0。改用 CPU 不改变这个例子的数学结果。Python、TypeScript、Rust、Julia 的 Hello World 均核验成功。 Shell 内外引号要配对：python \-c "print\('Hello'\)"。安装工具报告硬链接失败后回退复制，不等于安装失败，应看退出状态并验证导入。 来源会话：codex://threads/01a0f6a7\-e06d\-7523\-8237\-10d2310cfbea

## Git &amp; Collaboration

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F02-git-and-collaboration

> Git &amp; Collaboration

Colour: blue · Section: Git &amp; Collaboration

Note: 会话整理｜暂存、分支和远程 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 git add 保存文件当时的内容到暂存区；随后继续编辑，commit 提交的仍是暂存版本。分支是指向提交的引用，两个分支可以指向同一个提交，不会复制历史。 fetch 获取远程提交并更新远程跟踪引用；pull 再整合到当前分支。指定 origin main 并不表示一定更新本地 main。 提交姓名和邮箱是署名，不授予远程写权限。push 上传已提交内容，未提交修改不会上传。.gitignore 主要作用于未跟踪文件，不能清除旧历史。 历史课上使用过旧学习分支；当前项目分支与远程约定以 AGENTS.override.md 为准。 来源会话：codex://threads/01a0f6a7\-e06d\-7523\-8237\-10d2310cfbea

## GPU Setup &amp; Cloud

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F03-gpu-setup-and-cloud

> GPU Setup &amp; Cloud

Colour: blue · Section: GPU Setup &amp; Cloud

Note: 会话整理｜GPU 计时与显存 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 GPU 通常异步执行，计时结束前需要同步等待完成，否则时间可能偏小。预热先消化首次调用准备工作，再测重复运行；首次延迟应另测。 历史实验：预热 3 次、测 10 次，CPU 0.263008 秒，GPU 0.021619 秒，约 12.2 倍；不含输入传输，不能推广成所有任务的固定加速比。 fp16 权重每参数 2 字节，1B 参数约 2 GB。这只是权重，训练还要梯度、优化器状态、中间张量。batch 增大通常增加输入和中间张量占用，不会让所有显存组成同比增长。 来源会话：codex://threads/01a0f6a7\-e06d\-7523\-8237\-10d2310cfbea

## APIs &amp; Keys

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F04-apis-and-keys

> APIs &amp; Keys

Colour: blue · Section: APIs &amp; Keys

Note: 会话整理｜认证与密钥 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 本课完成 SDK 和原始 HTTP 调用。假密钥实验实际返回 401、Invalid API Key；应检查密钥是否设置、加载和匹配服务地址。429 通常表示限流，应等待并控制重试频率。 .env 需要被加载才进入进程环境；加入 .gitignore 不等于加密，也不会删除已经提交的密钥。诊断只显示是否设置，不打印密钥内容。 请求和响应中的 JSON 是数据表示；Python 对象与 JSON 文本的转换要区分。 来源会话：codex://threads/01a100a6\-3727\-7371\-9e39\-1e45c6ba5e4e

## Jupyter Notebooks

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F05-jupyter-notebooks

> Jupyter Notebooks

Colour: blue · Section: Jupyter Notebooks

Note: 会话整理｜Notebook 隐藏状态 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 页面顺序不等于实际执行顺序。先运行下方 x=10，再运行上方 print\(x\)，会掩盖依赖；Restart Kernel and Run All 才能检查从干净状态按顺序运行。 %run 执行脚本可能改变内核状态。课堂脚本启用 Agg 后，图片已保存但不能交互显示，警告不代表整个脚本失败。 Notebook 适合探索和图表，稳定的自动流水线可移入 .py。%timeit 重复测量，%%time 通常测一次单元格执行；性能结论要限定任务与环境。 课后第 2 题经解释后确认，不能记为全部无提示独立完成。 来源会话：codex://threads/01a105bc\-2d4e\-7310\-b979\-fc40d2f055ef

## Python Environments

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F06-python-environments

> Python Environments

Colour: blue · Section: Python Environments

Note: 会话整理｜解释器与依赖隔离 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 确认实际 Python 应看 sys.executable；安装依赖时 python \-m pip 能明确使用同一解释器对应的 pip。新建虚拟环境隔离 Python 依赖，不会升级机器 GPU 驱动。 课程实际做过两个环境的依赖版本对照，以及依赖声明、锁文件与环境重建。不要随意让 pip 与 conda 交替修改同一环境。 CUDA 不可用需分别检查 PyTorch 是否为 CPU 构建、驱动兼容性和当前解释器。 来源会话：codex://threads/01a1061b\-816c\-7510\-a354\-be7b3365375e

## Docker for AI

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F07-docker-for-ai

> Docker for AI

Colour: blue · Section: Docker for AI

Note: 会话整理｜容器与宿主机存储 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 完成 GPU 镜像、bind mount、Compose 服务通信和端口映射实践。构建命令所在盘符不决定 Docker 镜像的存储位置，Docker Desktop 有自己的数据盘。 bind mount 指向的项目文件仍在宿主机原目录；镜像、容器可写层、命名卷与构建缓存由 Docker 管理。Docker 数据盘迁移和 Ubuntu 发行版迁移是两件事。 历史讨论了整体 WSL 迁移保持 Linux 内部路径的原理；迁移建议不应等同于已执行结果。runtime 镜像大小对比当时未实际重建验证。 来源会话：codex://threads/01a1067a\-fbe3\-7fd1\-b13c\-a4897aeaaccb

## Editor Setup

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F08-editor-setup

> Editor Setup

Colour: blue · Section: Editor Setup

Note: 会话整理｜编辑器提示与运行行为 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 Pylance basic 类型检查能在编辑时发现部分类型不匹配，不保证识别张量形状错误；Python 类型注解也不会自动强制运行时类型。 编辑器竖线是行宽参考，不影响程序执行，也不自动换行。Black 整理格式，Ruff 检查代码，职责需区分。 Notebook 输出滚动用于限制长日志占据的页面空间。Remote SSH 连接远程编辑环境，本课未把远程 GPU 异常记作已修复。 来源会话：codex://threads/01a11b80\-7c2c\-79e1\-9d3f\-d9924d925694

## Data Management

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F09-data-management

> Data Management

Colour: blue · Section: Data Management

Note: 会话整理｜流式读取与数据历史 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 streaming=True 是按需读取记录，不是追踪数据源实时更新。Parquet 的重点是列式存储、压缩和按列读取。 课程脚本将 500 条样本划分为 400/50/50，完成 CSV、JSON、Parquet 导出及回读。两阶段划分时，第二次比例必须针对剩余集合计算。 停止 Git 跟踪可保留本地文件，但旧提交仍保留历史。需要数据版本与跨机器复现时，可考虑数据版本管理；缓存存在不保证任何请求都完全离线。 来源会话：codex://threads/01a1246f\-df29\-7a51\-aea9\-bdfe8b44c268

## Terminal &amp; Shell

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F10-terminal-and-shell

> Terminal &amp; Shell

Colour: blue · Section: Terminal &amp; Shell

Note: 会话整理｜重定向按从左到右处理 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 &gt; file 改变 stdout 去向；2&gt;&amp;1 复制 stdout 当时的去向，不会持续跟随。 command &gt; first.log 2&gt;&amp;1 &gt; second.log：stdout 最终进入 second.log，stderr 进入 first.log。后一次 &gt; 替换去向，不增加副本。 command &gt; first.log &gt; second.log 2&gt;&amp;1：两种输出最终都进 second.log；first.log 仍可能被创建或清空。 作业编号写成 bg %1。tmux 保留终端会话，但服务器重启仍会终止进程。 来源会话：codex://threads/01a124ef\-bfad\-7551\-ab7d\-9baf7c887cd2

## Linux for AI

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F11-linux-for-ai

> Linux for AI

Colour: blue · Section: Linux for AI

Note: 会话整理｜权限与换行分别排查 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 直接执行脚本缺少执行权限，可用 chmod \+x；/bin/bash^M: bad interpreter 则可能是 CRLF 的回车混进解释器路径，应改为 LF，增加执行权限不能修复文件内容。 显式调用解释器读取脚本与直接执行脚本的权限要求不同。du 查看目录占用，结合排序定位大目录；缓存能否清理要看用途。 tmux 可使远程进程不依赖客户端连接持续存在，前提是进程不依赖客户端提供数据；服务器重启后仍需重新启动并从检查点恢复。 来源会话：codex://threads/01a12971\-f881\-7821\-889b\-b651ebd7664a

## Debugging and Profiling

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F12-debugging-and-profiling

> Debugging and Profiling

Colour: blue · Section: Debugging and Profiling

Note: 会话整理｜定位首次异常与测量边界 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 课堂把模型输出除以零，异常沿实际前向计算进入损失，再经 backward 传到梯度。打印标签 Normal loss 不保证值正常，要读取实际数值。 仅构造新损失对象不会重新计算梯度；未再次 backward 时，参数上的 grad 可能仍是旧结果。 99% 准确率本身不能证明数据泄漏，需核对数据来源与划分。性能瓶颈应实测，不能预设数据加载一定最慢。tracemalloc 不代表所有张量底层内存。 来源会话：codex://threads/01a13e5d\-7f99\-7fa2\-b7b0\-969f891962b6

## Python for AI Engineering

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F13-python-for-ai-engineering

> Python for AI Engineering

Colour: blue · Section: Python for AI Engineering

Note: 会话整理｜共享对象、生成器与标准化 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 可变默认参数在函数定义时创建，重复调用会共享同一列表。需要独立列表时用 None 并在函数内新建。 生成器通常只能消耗一次。把 stream=\(x for x in data\) 放在 epoch 外，第一轮 sum 后第二轮可能得到 0；若 data 是可重复遍历的列表，可在每轮重新创建生成器。 标准化均值和标准差只用训练集计算，再应用到验证和测试集。keepdims=True 保留轴，便于按预期广播。 原会话收尾时扩展练习尚未完成；现行 LEARNING.md 记录它们及 Phase 0 综合测验已在 2026\-11\-19 补齐。 来源会话：codex://threads/01a16747\-b786\-79a0\-b9ed\-0b23e3933703

## Linear Algebra Intuition

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F01-math-foundations%2F01-linear-algebra-intuition

> Linear Algebra Intuition

Colour: blue · Section: Linear Algebra Intuition

Note: 会话整理｜列空间、投影和低秩更新 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 矩阵 \[\[1,0,0\],\[0,1,0\],\[1,1,0\]\] 的列是 \(1,0,1\)、\(0,1,1\)、零向量；前两行相加等于第三行，不是前两列相加等于第三列。列空间是 z=x\+y 平面，秩为 2。 把 a=\(1,2,3\) 投影到 b=\(1,1,1\) 的直线，p=\(2,2,2\)，残差 a−p=\(−1,0,1\)。残差从投影点指向原来的点，与目标直线垂直。 余弦相似度找最大值时，初值用负无穷能处理全部负分。LoRA 低秩约束作用于更新 BA，不要求原权重也低秩。 来源会话：codex://threads/01a1be28\-473e\-7e93\-967f\-a882e7751870

## Vectors, Matrices &amp; Operations

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F01-math-foundations%2F02-vectors-matrices-operations

> Vectors, Matrices &amp; Operations

Colour: blue · Section: Vectors, Matrices &amp; Operations

Note: 会话整理｜逆矩阵与网络形状 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 逆矩阵由伴随矩阵除以行列式得到；伴随矩阵要转置代数余子式矩阵，因此索引会交换。课堂 3×3 示例逆矩阵第一行第二列为 −6/11，并与 NumPy 和单位矩阵乘积核验一致。 列向量约定下，3→4→2 网络：W1=\(4,3\)、b1=\(4,1\)、W2=\(2,4\)、b2=\(2,1\)。中间激活 h 有 4 个分量。 本次 ReLU 仅保留第二个隐藏单元，输出层未加 ReLU，所以输出可为负。广播兼容还需符合计算意图，不能只看是否报错。 来源会话：codex://threads/01a1de26\-ab00\-7f60\-a47f\-22e84ba872af

## Matrix Transformations

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F01-math-foundations%2F03-matrix-transformations

> Matrix Transformations

Colour: blue · Section: Matrix Transformations

Note: 会话整理｜特征方向与反复作用 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 对 A=\[\[2,1\],\[1,2\]\]，\(1,1\) 的特征值为 3，\(1,−1\) 的特征值为 1。V⁻¹ 换到特征基坐标，D 分别缩放，V 换回标准坐标。 反复作用 n 次时，每个初始分量 c 变成 cλⁿ。\|λ\|&gt;1 只放大实际存在的非零分量，零分量仍为零；负 λ 使该分量翻转。 负坐标与负特征值不是一回事。特征基坐标 \(2,−1\) 连续缩放两次得到 \(18,−1\)。 矩阵复合顺序一般不能交换。旋转、缩放、剪切依次执行写为 HSR；课堂复合例的面积倍率为 det\(M\)=1.2。 来源会话：codex://threads/01a1eedf\-b87c\-7b32\-b3ff\-fa7fa663589b

## Calculus for Machine Learning

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F01-math-foundations%2F04-calculus-for-ml

> Calculus for Machine Learning

Colour: blue · Section: Calculus for Machine Learning

Note: 会话整理｜微积分与训练循环 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 Day11 学习笔记（2026\-11\-25，助手根据学习对话整理） 1. 梯度是各方向的斜率，负梯度给出局部下降方向；学习率过大会越走越远。对 x²\+y²，从 \(4,3\) 用 0.1 更新得到 \(3.2,2.4\)，损失从 25 降为 16。 2. Hessian 描述梯度如何随位置改变。对 x²\+3xy\+y²，H=\[\[2,3\],\[3,2\]\]。第二列表示只改变 y 时，两个梯度分量分别怎样变化。变化率必须用变化量除以步长。 3. Newton 步是在局部二次模型里找零坡度位置：一维 Δx=−f′/f″。多维一般要解 HΔ=−g，只有在对角 Hessian 或特征方向中，才能分别除以对应曲率。驻点处 Hessian 特征值有正有负说明是鞍点。 4. 链式法则沿一条路径乘导数，多条路径的贡献相加。Jacobian 的一列表示一个输入变化对全部输出的影响；反传 Jᵀg 把每条输出路径的贡献加起来。 5. 平方损失是 error²：预测 2、目标 5 时，error=−3，损失是 9。线性回归 dw=2\*error\*x，db=2\*error。每轮清零累计量，保留已更新的 w、b。原脚本打印的 loss 来自更新前，w、b 来自更新后。 6. NumPy 中 2\*error 是标量广播；同形状 error\*x 是逐元素相乘，np.mean 再求平均。与原循环使用相同初始化后，结果一致：w=2.0757，b=0.7268。 7. 二阶数值求导传入斜率函数 g，而不是数值 g\(x\)。x³ 在 2 处实测 12.000000104706032。平移碗 \(x−3\)²\+\(y\+1\)² 的首步独立算出 \(0.6,−0.2\)，运行收敛到 \(3,−1\)。 8. 动量 v=βv−lr\*grad，梯度反向不代表移动立即反向。旧 v=−0.28、grad=−1 时新 v=−0.152；旧 v=−0.05 时新 v=0.055。x⁴−3x² 的本次实验普通法 138 步、动量 0.9 用 265 步，都到约 1.224745；动量不保证更快。 待隔日复测：多路径反传、Jacobian 变化率、Hessian/Newton、更新时机、动量符号。课后选择题 3/3；练习为独立预测后按引导运行，尚非独立实现完整训练器。 来源会话：codex://threads/01a1f3ce\-235a\-7ad1\-8f71\-181880ad9c60
