# Highlights

## Calculus for Machine Learning

Source: http://127.0.0.1:8795/lesson.html?path=phases%2F01-math-foundations%2F04-calculus-for-ml

> Calculus for Machine Learning

Colour: blue · Section: Calculus for Machine Learning

Note: 会话整理｜微积分与训练循环 助手整理于 2026\-11\-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。 Day11 学习笔记（2026\-11\-25，助手根据学习对话整理） 1. 梯度是各方向的斜率，负梯度给出局部下降方向；学习率过大会越走越远。对 x²\+y²，从 \(4,3\) 用 0.1 更新得到 \(3.2,2.4\)，损失从 25 降为 16。 2. Hessian 描述梯度如何随位置改变。对 x²\+3xy\+y²，H=\[\[2,3\],\[3,2\]\]。第二列表示只改变 y 时，两个梯度分量分别怎样变化。变化率必须用变化量除以步长。 3. Newton 步是在局部二次模型里找零坡度位置：一维 Δx=−f′/f″。多维一般要解 HΔ=−g，只有在对角 Hessian 或特征方向中，才能分别除以对应曲率。驻点处 Hessian 特征值有正有负说明是鞍点。 4. 链式法则沿一条路径乘导数，多条路径的贡献相加。Jacobian 的一列表示一个输入变化对全部输出的影响；反传 Jᵀg 把每条输出路径的贡献加起来。 5. 平方损失是 error²：预测 2、目标 5 时，error=−3，损失是 9。线性回归 dw=2\*error\*x，db=2\*error。每轮清零累计量，保留已更新的 w、b。原脚本打印的 loss 来自更新前，w、b 来自更新后。 6. NumPy 中 2\*error 是标量广播；同形状 error\*x 是逐元素相乘，np.mean 再求平均。与原循环使用相同初始化后，结果一致：w=2.0757，b=0.7268。 7. 二阶数值求导传入斜率函数 g，而不是数值 g\(x\)。x³ 在 2 处实测 12.000000104706032。平移碗 \(x−3\)²\+\(y\+1\)² 的首步独立算出 \(0.6,−0.2\)，运行收敛到 \(3,−1\)。 8. 动量 v=βv−lr\*grad，梯度反向不代表移动立即反向。旧 v=−0.28、grad=−1 时新 v=−0.152；旧 v=−0.05 时新 v=0.055。x⁴−3x² 的本次实验普通法 138 步、动量 0.9 用 265 步，都到约 1.224745；动量不保证更快。 待隔日复测：多路径反传、Jacobian 变化率、Hessian/Newton、更新时机、动量符号。课后选择题 3/3；练习为独立预测后按引导运行，尚非独立实现完整训练器。 来源会话：codex://threads/01a1f3ce\-235a\-7ad1\-8f71\-181880ad9c60

> The gradient points in the direction of steepest ascent. To minimize a function, go in the opposite direction.

Colour: yellow · Section: The gradient: vector of all partial derivatives
