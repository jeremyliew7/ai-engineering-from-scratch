---
source_path: phases/01-math-foundations/04-calculus-for-ml/docs/en.md
source_commit: e6014b07fd44bc36f2a8e21ca9f64ce9d9309cf9
---

# 面向机器学习的微积分

> 导数告诉你往哪个方向走是下坡。原文说，神经网络学习靠的就是这一点。

**类型**　学习
**语言**　Python
**先修课程**　第 1 阶段第 01–03 课
**预计时间**　约 60 分钟

## 学习目标

- 计算常见机器学习函数（如 $x^2$、sigmoid 和交叉熵）的数值导数和解析导数。
- 从零实现梯度下降，在一维和二维中最小化损失函数。
- 推导线性回归模型的梯度，通过手动更新权重训练模型。
- 解释 Hessian 矩阵、泰勒级数近似，以及它们与优化方法的联系。

## 问题从何而来

假设你的神经网络有几百万个权重。每个权重都像一个旋钮。你要确定每个旋钮该往哪边拧，才能让模型的误差小一点。微积分给出这个方向。

原文说，没有微积分，训练神经网络就意味着随机改参数、碰运气。有了导数，就能知道每个权重怎样影响误差，每次都能把旋钮朝正确的方向拧。

## 核心概念

### 什么是导数？

导数衡量变化率。对函数 $y=f(x)$，$f'(x)$ 表示把 $x$ 改动一丁点时，$y$ 会变化多少。几何上，导数是曲线在该点的切线斜率。

对 $f(x)=x^2$：

| $x$ | $f(x)$ | $f'(x)$（斜率） |
|---|---|---|
| 0 | 0 | 0（碗底，切线水平） |
| 1 | 1 | 2 |
| 2 | 4 | 4（该点的切线斜率） |
| 3 | 9 | 6 |

在 $x=2$，斜率是 4。把 $x$ 向右挪一小段，$y$ 大约增加这段距离的 4 倍。在 $x=0$，斜率是 0，已经到了碗底。正式定义如下。

```math
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
```

在代码里，可以用一个很小的 $h$ 代替取极限的过程，得到数值导数。

### 偏导数：每次改变一个变量

实际函数通常有多个输入，例如神经网络的损失依赖许多权重。求偏导数时，固定其余变量，只对选定的变量求导。

```math
\begin{aligned}
f(x, y) &= x^2 + 3xy + y^2 \\[4pt]
\frac{\partial f}{\partial x} &= 2x + 3y \quad \text{(treat } y \text{ as a constant)} \\
\frac{\partial f}{\partial y} &= 3x + 2y \quad \text{(treat } x \text{ as a constant)}
\end{aligned}
```

第一行是原函数。对 $x$ 求偏导时固定 $y$，对 $y$ 求偏导时固定 $x$。每个偏导数回答的问题是，只微调这一个权重，损失会怎样变？

### 梯度：由全部偏导数组成的向量

梯度把所有偏导数收集成一个向量。对函数 $f(x,y,z)$，梯度为：

```math
\nabla f = \left[ \frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}, \frac{\partial f}{\partial z} \right]
```

梯度指向上升最快的方向。要最小化函数，就朝相反方向走。

$f(x,y)=x^2+y^2$ 的曲面像一个碗，等高线是同心圆，最小值在 $(0,0)$ 处取得。

| 位置 | $\nabla f$ | $-\nabla f$（下降方向） |
|---|---|---|
| $(1,1)$ | $[2,2]$（上坡，远离最低点） | $[-2,-2]$（下坡，朝向最低点） |
| $(0,0)$ | $[0,0]$（该处平坦，已到最低点） | $[0,0]$ |

这就是梯度下降的几何图景。求梯度，取反，走一步。

### 梯度下降与优化

训练神经网络是一个优化问题。损失函数 $L(w_1,w_2,\ldots,w_n)$ 衡量模型的误差，目标是使它尽可能小。

```text
Gradient descent update rule:

  w_new = w_old - learning_rate * dL/dw

For every weight:
  1. Compute the partial derivative of loss with respect to that weight
  2. Subtract a small multiple of it from the weight
  3. Repeat
```

对于每个权重，先求损失对它的偏导数，再从当前权重减去偏导数乘以学习率的结果，然后重复。学习率控制步长。太大会跨过目标，太小则走得很慢。

沿一个方向看损失地形，$L(w)$ 随权重 $w$ 变化形成一条有峰有谷的曲线。

| 特征 | 含义 |
|---|---|
| 全局最小值 | 整条曲线上的最低点，对应最优解。 |
| 局部最小值 | 比附近位置低的谷底，此处举的是低于邻域但高于全局最低点的情形。 |
| 斜率 | 原文描述为从任意起点沿斜率下坡。 |

梯度下降顺着斜率向下走。它可能困在局部最小值。原文认为在几百万个权重的高维空间中，这在实践里很少成为主要问题。

### 数值导数与解析导数

解析求导是手动应用微积分规则。例如 $f(x)=x^2$ 的导数为 $f'(x)=2x$，公式精确且计算快。

数值求导根据定义近似计算。在很小的 $h$ 下分别计算 $f(x+h)$ 与 $f(x-h)$，取差后除以 $2h$，得到中心差分。原文举例用 $h=0.0001$。

```text
Numerical (central difference):

f'(x) ~= f(x + h) - f(x - h)
          -----------------------
                  2h

h = 0.0001 works well in practice
```

原文把数值导数概括为较慢但可以用于任意函数。解析导数算起来快，需要先推导公式。神经网络框架还会使用第三种方法，即自动微分，按求导规则机械地计算导数。第 3 阶段会介绍它。

### 手算简单函数的导数

下面这些导数经常出现在机器学习中。

```text
Function        Derivative       Used in
--------        ----------       -------
f(x) = x^2     f'(x) = 2x      Loss functions (MSE)
f(x) = wx + b  f'(w) = x        Linear layer (gradient w.r.t. weight)
                f'(b) = 1        Linear layer (gradient w.r.t. bias)
                f'(x) = w        Linear layer (gradient w.r.t. input)
f(x) = e^x     f'(x) = e^x     Softmax, attention
f(x) = ln(x)   f'(x) = 1/x     Cross-entropy loss
f(x) = 1/(1+e^-x)  f'(x) = f(x)(1-f(x))   Sigmoid activation
```

平方项用于均方误差（MSE）。线性层 $wx+b$ 对权重、偏置、输入的偏导数分别是 $x$、$1$、$w$。指数函数用于 softmax 和注意力，自然对数用于交叉熵，最后一行是 sigmoid 及其导数。

以 $f(x)=x^2$ 为例：

```text
f(x) = x^2    f'(x) = 2x

  x    f(x)   f'(x)   meaning
  -2    4      -4      slope tilts left (decreasing)
  -1    1      -2      slope tilts left (decreasing)
   0    0       0      flat (minimum!)
   1    1       2      slope tilts right (increasing)
   2    4       4      slope tilts right (increasing)
```

表中 $x$ 从 $-2$ 到 $2$。相应导数为 $-4,-2,0,2,4$。曲线先下降，到 $0$ 处最低，再上升。

对 $f(w)=wx+b$，取 $x=3$、$b=1$：

```text
f(w) = 3w + 1    f'(w) = 3

The derivative with respect to w is just x.
If x is big, a small change in w causes a big change in output.
```

对 $w$ 求导得到的就是 $x$。当 $x$ 很大时，$w$ 的小改动也会引起输出的大变化。

### 链式法则

函数复合时，用链式法则求导。

```text
If y = f(g(x)), then dy/dx = f'(g(x)) * g'(x)

Example: y = (3x + 1)^2
  outer: f(u) = u^2       f'(u) = 2u
  inner: g(x) = 3x + 1    g'(x) = 3
  dy/dx = 2(3x + 1) * 3 = 6(3x + 1)
```

例子把 $(3x+1)^2$ 拆成外层平方和内层 $3x+1$。在内层的输出处计算外层导数，再乘内层导数。

神经网络是一串函数的复合，从输入经过线性层、激活层、线性层、激活层，最后得到损失。反向传播从输出往输入反复应用链式法则，这就是算法的核心。

### Hessian 矩阵

梯度描述斜率，Hessian 描述曲率。Hessian 由二阶偏导数组成。对函数 $f(x_1,x_2,\ldots,x_n)$，其第 $(i,j)$ 项如下。

```math
H_{ij} = \frac{\partial^2 f}{\partial x_i \, \partial x_j}
```

对于二元函数 $f(x,y)$：

```math
H = \begin{bmatrix} \dfrac{\partial^2 f}{\partial x^2} & \dfrac{\partial^2 f}{\partial x \, \partial y} \\[8pt] \dfrac{\partial^2 f}{\partial y \, \partial x} & \dfrac{\partial^2 f}{\partial y^2} \end{bmatrix}
```

在梯度为零的临界点，Hessian 可以帮助判断该点的性质。

| Hessian 的性质 | 含义 | 曲面形状 |
|---|---|---|
| 正定（所有特征值均大于 $0$） | 局部极小值 | 开口向上的碗 |
| 负定（所有特征值均小于 $0$） | 局部极大值 | 倒扣的碗 |
| 不定（特征值有正有负） | 鞍点 | 马鞍 |

以鞍形函数 $f(x,y)=x^2-y^2$ 为例：

```text
df/dx = 2x       df/dy = -2y
d^2f/dx^2 = 2    d^2f/dy^2 = -2    d^2f/dxdy = 0

H = | 2   0 |
    | 0  -2 |

Eigenvalues: 2 and -2 (one positive, one negative)
--> Saddle point at (0, 0)
```

两个特征值为 $2$ 和 $-2$，所以 $(0,0)$ 是鞍点。对照碗形函数 $f(x,y)=x^2+y^2$：

```text
H = | 2  0 |
    | 0  2 |

Eigenvalues: 2 and 2 (both positive)
--> Local minimum at (0, 0)
```

两个特征值均为 $2$，所以 $(0,0)$ 是局部极小点。

牛顿法使用 Hessian 考虑曲率，来取得比只按斜率走更好的优化步。下面第一式是牛顿法更新，第二式是梯度下降更新。

```math
\begin{aligned}
\text{Newton's update:} \quad & w_{\text{new}} = w_{\text{old}} - H^{-1} \cdot \text{gradient} \\
\text{Gradient descent:} \quad & w_{\text{new}} = w_{\text{old}} - \text{lr} \cdot \text{gradient}
\end{aligned}
```

原文用 Hessian 对梯度进行“重新缩放”来解释牛顿法收敛更快。在曲率大的方向走小步，在较平坦的方向走大步。

代价是，拥有 $N$ 个参数的神经网络，其 Hessian 大小为 $N\times N$。如果有 100 万个参数，就要存 1 万亿个矩阵元素，因此实践中会使用近似方法。

| 方法 | 使用的信息 | 成本 | 收敛情况 |
|---|---|---|---|
| 梯度下降 | 一阶导数 | 每步 $O(N)$ | 较慢（线性） |
| 牛顿法 | 完整 Hessian | 每步 $O(N^3)$ | 快（二次） |
| L-BFGS | 用梯度历史近似 Hessian | 每步 $O(N)$ | 中等（超线性） |
| Adam | 每参数自适应学习率（原表称为对角 Hessian 近似） | 每步 $O(N)$ | 中等 |
| 自然梯度 | Fisher 信息矩阵（原表称为统计 Hessian） | 每步 $O(N^2)$ | 快 |

原文把 Adam 描述为深度学习实践中的默认优化器，称它通过追踪每个参数梯度的移动均值和方差，以较低成本近似二阶信息。

### 泰勒级数近似

光滑函数在局部可用多项式近似。

```math
f(x + h) = f(x) + f'(x)\,h + \frac{1}{2} f''(x)\,h^2 + \frac{1}{6} f'''(x)\,h^3 + \cdots
```

原文强调，在点 $x$ 附近保留更多项可以改善近似。离开这个邻域则要重新判断。

- **一阶泰勒近似与梯度下降。** $f(x+h)\approx f(x)+f'(x)h$ 是线性近似。原文将选取 $h=-\mathrm{lr}\, f'(x)$ 描述为最小化这个线性模型。
- **二阶泰勒近似与牛顿法。** $f(x+h)\approx f(x)+f'(x)h+\tfrac12 f''(x)h^2$ 是二次近似。原文通过最小化该模型得到牛顿步 $h=-f'(x)/f''(x)$。
- **损失函数设计。** MSE 和交叉熵是光滑的，因此泰勒近似表现良好。原文称这是有意的设计，因为光滑损失有助于预测优化行为。

```text
Approximation order    What it captures    Optimization method
-------------------    -----------------   -------------------
0th order (constant)   Just the value      Random search
1st order (linear)     Slope               Gradient descent
2nd order (quadratic)  Curvature           Newton's method
Higher orders          Finer structure     Rarely used in ML
```

原表将零阶、一阶、二阶、高阶分别对应到函数值、斜率、曲率、更细致的结构，并分别联系到随机搜索、梯度下降、牛顿法和机器学习中较少使用的高阶方法。原文把梯度优化概括为在局部近似损失，然后向近似函数的最小值迈步。

### 机器学习中的积分

导数描述变化率，积分计算累计量，例如曲线下的面积。在机器学习中很少手算积分，但很多地方用到它。

**概率。** 对密度为 $p(x)$ 的连续随机变量：

```math
P(a < X < b) = \int_a^b p(x) \, dx
```

密度曲线在 $a$ 到 $b$ 之间的面积就是随机变量落进该区间的概率。

**期望。** 按概率加权后的平均结果：

```math
\mathbb{E}[f(X)] = \int f(x) \, p(x) \, dx
```

数据分布上的期望损失是一个积分。训练最小化的是用观测数据得到的经验近似。

**KL 散度。** 衡量两个分布有多大差异：

```math
\mathrm{KL}(p \,\|\, q) = \int p(x) \log \frac{p(x)}{q(x)} \, dx
```

它用于变分自编码器（VAE）、知识蒸馏和贝叶斯推断。

**归一化常数。** 在贝叶斯推断中：

```math
p(w \mid \text{data}) = \frac{p(\text{data} \mid w) \, p(w)}{\int p(\text{data} \mid w) \, p(w) \, dw}
```

分母在全部可能的参数值上积分，常常难以算出。MCMC 和变分推断等方法可以用来近似处理这类推断问题。

| 积分概念 | 在机器学习中出现的位置 |
|---|---|
| 曲线下面积 | 从密度函数计算概率 |
| 期望 | 损失函数、风险最小化 |
| KL 散度 | VAE、策略优化、蒸馏 |
| 归一化 | 贝叶斯后验、softmax 分母 |
| 边际似然 | 模型比较、证据下界（ELBO） |

### 计算图中的多变量链式法则

链式法则也适用于有分支和汇合的神经网络计算图。下面的前向过程从输入 $x$ 出发，先乘 $w$、加 $b$，用 sigmoid 得到 $a$，最后用标签 $y$ 计算二元交叉熵损失。

```mermaid
graph LR
    x["x (input)"] -->|"*w"| z1["z1 = w*x"]
    z1 -->|"+b"| z2["z2 = w*x + b"]
    z2 -->|"sigmoid"| a["a = sigmoid(z2)"]
    a -->|"loss fn"| L["L = -(y*log(a) + (1-y)*log(1-a))"]
```

反向过程在图里从右到左计算梯度。

```mermaid
graph RL
    dL["dL/dL = 1"] -->|"dL/da"| da["dL/da = -y/a + (1-y)/(1-a)"]
    da -->|"da/dz2 = a(1-a)"| dz2["dL/dz2 = dL/da * a(1-a)"]
    dz2 -->|"dz2/dw = x"| dw["dL/dw = dL/dz2 * x"]
    dz2 -->|"dz2/db = 1"| db["dL/db = dL/dz2 * 1"]
```

每经过一条边，就乘上相应的局部导数。单条路径对某个参数的贡献等于该路径上局部导数的乘积。存在多条路径时，把各条路径的贡献相加。反向传播就是沿计算图从输出到输入系统地应用链式法则。

### Jacobian 矩阵

如果函数把向量映射为向量，例如神经网络的一层，它的导数是一个矩阵。Jacobian 收录每个输出对每个输入的偏导数。对 $f:\mathbb R^n\to\mathbb R^m$，$J$ 的形状为 $m\times n$。

| | $x_1$ | $x_2$ | … | $x_n$ |
|---|---|---|---|---|
| $f_1$ | $\partial f_1/\partial x_1$ | $\partial f_1/\partial x_2$ | … | $\partial f_1/\partial x_n$ |
| $f_2$ | $\partial f_2/\partial x_1$ | $\partial f_2/\partial x_2$ | … | $\partial f_2/\partial x_n$ |
| … | … | … | … | … |
| $f_m$ | $\partial f_m/\partial x_1$ | $\partial f_m/\partial x_2$ | … | $\partial f_m/\partial x_n$ |

神经网络的 Jacobian 不需要手算，PyTorch 可以处理。理解它有助于检查反向传播中的形状。一层从 $\mathbb R^n$ 映到 $\mathbb R^m$，Jacobian 为 $m\times n$。梯度向后传播时，按列向量约定乘以这个矩阵的转置。

### 微积分为什么对神经网络重要？

损失对各个权重的梯度告诉我们局部怎样调整参数可以降低损失。

```mermaid
graph LR
    subgraph Forward["Forward Pass"]
        I["input"] --> W1["W1"] --> R["relu"] --> W2["W2"] --> S["softmax"] --> L["loss"]
    end
```

```mermaid
graph RL
    subgraph Backward["Backward Pass"]
        dL["dL/dloss"] --> dW2["dL/dW2"] --> d2["..."] --> dW1["dL/dW1"]
    end
```

第一张图是前向过程，从输入经过权重 $W_1$、ReLU、权重 $W_2$、softmax，得到损失。第二张图是反向过程，从损失向前面的权重传回导数。每次对权重执行：

- `W1 = W1 - lr * dL/dW1`
- `W2 = W2 - lr * dL/dW2`

前向传播计算预测和损失，反向传播计算损失对每个权重的梯度，再用梯度让每个权重朝下坡走一小步。把这一过程反复执行，可以训练深度神经网络。

```figure
derivative-tangent
```

课程交互图用于观察曲线上的切线和斜率。

## 动手构建

### 第 1 步：从零实现数值求导

```python
def numerical_derivative(f, x, h=1e-7):
    return (f(x + h) - f(x - h)) / (2 * h)

def f(x):
    return x ** 2

for x in [-2, -1, 0, 1, 2]:
    numerical = numerical_derivative(f, x)
    analytical = 2 * x
    print(f"x={x:2d}  f'(x) numerical={numerical:.6f}  analytical={analytical:.1f}")
```

用中心差分计算 $x^2$ 在五个点的数值导数，对照解析导数 $2x$。两个结果的小数位非常接近。

### 第 2 步：偏导数和梯度

```python
def numerical_gradient(f, point, h=1e-7):
    gradient = []
    for i in range(len(point)):
        point_plus = list(point)
        point_minus = list(point)
        point_plus[i] += h
        point_minus[i] -= h
        partial = (f(point_plus) - f(point_minus)) / (2 * h)
        gradient.append(partial)
    return gradient

def f_multi(point):
    x, y = point
    return x**2 + 3*x*y + y**2

grad = numerical_gradient(f_multi, [1.0, 2.0])
print(f"Numerical gradient at (1,2): {[f'{g:.4f}' for g in grad]}")
print(f"Analytical gradient at (1,2): [2*1+3*2, 3*1+2*2] = [{2*1+3*2}, {3*1+2*2}]")
```

逐个复制并扰动坐标，其余坐标维持原值。每次求出一个数值偏导数，最后和点 $(1,2)$ 处的解析梯度比较。

### 第 3 步：用梯度下降求 $f(x)=x^2$ 的最小值

```python
x = 5.0
lr = 0.1
for step in range(20):
    grad = 2 * x
    x = x - lr * grad
    print(f"step {step:2d}  x={x:8.4f}  f(x)={x**2:10.6f}")
```

从 $x=5$ 出发，每一步都更接近取得最小值的 $x=0$。

### 第 4 步：对二维函数做梯度下降

```python
def f_2d(point):
    x, y = point
    return x**2 + y**2

point = [4.0, 3.0]
lr = 0.1
for step in range(30):
    grad = numerical_gradient(f_2d, point)
    point = [p - lr * g for p, g in zip(point, grad)]
    loss = f_2d(point)
    if step % 5 == 0 or step == 29:
        print(f"step {step:2d}  point=({point[0]:7.4f}, {point[1]:7.4f})  f={loss:.6f}")
```

从 $(4,3)$ 开始，用数值梯度更新两个坐标。每隔 5 步以及最后一步打印位置和损失。日志从第 0 步编号，第一条已经完成一次更新。

### 第 5 步：比较数值导数与解析导数

```python
import math

test_functions = [
    ("x^2",      lambda x: x**2,          lambda x: 2*x),
    ("x^3",      lambda x: x**3,          lambda x: 3*x**2),
    ("sin(x)",   lambda x: math.sin(x),   lambda x: math.cos(x)),
    ("e^x",      lambda x: math.exp(x),   lambda x: math.exp(x)),
    ("1/x",      lambda x: 1/x,           lambda x: -1/x**2),
]

x = 2.0
print(f"{'Function':<12} {'Numerical':>12} {'Analytical':>12} {'Error':>12}")
print("-" * 50)
for name, f, df in test_functions:
    num = numerical_derivative(f, x)
    ana = df(x)
    err = abs(num - ana)
    print(f"{name:<12} {num:12.6f} {ana:12.6f} {err:12.2e}")
```

在 $x=2$ 处测试平方、立方、正弦、指数和倒数函数。表中显示数值导数、解析导数和绝对误差。

### 第 6 步：用数值方法计算 Hessian

```python
def hessian_2d(f, x, y, h=1e-5):
    fxx = (f(x + h, y) - 2 * f(x, y) + f(x - h, y)) / (h ** 2)
    fyy = (f(x, y + h) - 2 * f(x, y) + f(x, y - h)) / (h ** 2)
    fxy = (f(x + h, y + h) - f(x + h, y - h) - f(x - h, y + h) + f(x - h, y - h)) / (4 * h ** 2)
    return [[fxx, fxy], [fxy, fyy]]

def saddle(x, y):
    return x ** 2 - y ** 2

def bowl(x, y):
    return x ** 2 + y ** 2

H_saddle = hessian_2d(saddle, 0.0, 0.0)
H_bowl = hessian_2d(bowl, 0.0, 0.0)
print(f"Saddle Hessian: {H_saddle}")  # [[2, 0], [0, -2]] -- mixed signs
print(f"Bowl Hessian:   {H_bowl}")    # [[2, 0], [0, 2]]  -- both positive
```

分别沿 $x$、沿 $y$ 和同时扰动两个坐标，近似三个二阶偏导数。鞍形函数的 Hessian 有特征值 $2$ 和 $-2$，确认原点为鞍点。碗形函数的 Hessian 有两个特征值 $2$，确认原点为极小点。

### 第 7 步：实际使用泰勒近似

```python
import math

def taylor_approx(f, f_prime, f_double_prime, x0, h, order=2):
    result = f(x0)
    if order >= 1:
        result += f_prime(x0) * h
    if order >= 2:
        result += 0.5 * f_double_prime(x0) * h ** 2
    return result

x0 = 0.0
for h in [0.1, 0.5, 1.0, 2.0]:
    true_val = math.sin(h)
    t1 = taylor_approx(math.sin, math.cos, lambda x: -math.sin(x), x0, h, order=1)
    t2 = taylor_approx(math.sin, math.cos, lambda x: -math.sin(x), x0, h, order=2)
    print(f"h={h:.1f}  sin(h)={true_val:.4f}  order1={t1:.4f}  order2={t2:.4f}")
```

在 $x_0=0$ 附近，$\sin(x)\approx x$。$h$ 较小时近似很好，$h$ 大时误差变大。原文把这个现象与较小学习率联系起来，每一步依赖局部线性近似足够准确。

### 第 8 步：把这些用到模型训练

```python
import random

random.seed(42)

w = random.gauss(0, 1)
b = random.gauss(0, 1)
lr = 0.01

xs = [1.0, 2.0, 3.0, 4.0, 5.0]
ys = [3.0, 5.0, 7.0, 9.0, 11.0]

for epoch in range(200):
    total_loss = 0
    dw = 0
    db = 0
    for x, y in zip(xs, ys):
        pred = w * x + b
        error = pred - y
        total_loss += error ** 2
        dw += 2 * error * x
        db += 2 * error
    dw /= len(xs)
    db /= len(xs)
    total_loss /= len(xs)
    w -= lr * dw
    b -= lr * db
    if epoch % 40 == 0 or epoch == 199:
        print(f"epoch {epoch:3d}  w={w:.4f}  b={b:.4f}  loss={total_loss:.6f}")

print(f"\nLearned: y = {w:.2f}x + {b:.2f}")
print(f"Actual:  y = 2x + 1")
```

目标数据来自 $y=2x+1$。用随机权重和偏置起步，计算所有样本的平均平方损失和两个平均梯度，再一起更新两个参数。基于梯度的训练循环遵循同一模式：预测、计算损失、计算梯度、更新权重。

## 使用现成库

NumPy 让同样的批量运算更简洁，向量化也可以提高速度。

```python
import numpy as np

x = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([3, 5, 7, 9, 11], dtype=float)

w, b = np.random.randn(), np.random.randn()
lr = 0.01

for epoch in range(200):
    pred = w * x + b
    error = pred - y
    loss = np.mean(error ** 2)
    dw = np.mean(2 * error * x)
    db = np.mean(2 * error)
    w -= lr * dw
    b -= lr * db

print(f"Learned: y = {w:.2f}x + {b:.2f}")
```

`np.mean` 把逐样本的平均运算换成了数组归约。刚才已经从零实现了梯度下降。PyTorch 可以自动计算梯度，基本的参数更新模式相同。

## 练习

1. 实现 `numerical_second_derivative(f, x)`，嵌套调用两次 `numerical_derivative`。验证 $x^3$ 在 $x=2$ 处的二阶导数为 $12$。
2. 从 $(0,0)$ 出发，用梯度下降最小化 $f(x,y)=(x-3)^2+(y+1)^2$。结果应趋近 $(3,-1)$。
3. 为梯度下降加入动量。维护一个累计过去梯度的速度向量。在 $f(x)=x^4-3x^2$ 上比较有动量和无动量的收敛速度。

### 提示

**练习 1。** 定义一个辅助函数，返回 `numerical_derivative(f, x)`，再把这个辅助函数传给 `numerical_derivative`。结果噪声较大时，两次调用都试用较大的步长，例如 `h=1e-4`。$x=2$ 处的结果应接近 $12$。

**练习 2。** 写出梯度 $(2(x-3),2(y+1))$，或使用 `numerical_gradient`，再从 $(0,0)$ 调用 `gradient_descent_nd`。每 10 步打印一次位置，检查它是否趋向 $(3,-1)$，损失是否降到接近 $0$。

**练习 3。** 保留速度 `v`，先用 `v = momentum * v - lr * grad` 更新速度，再把 `v` 加到 `x`。统计两种方法各需要多少步才能到达梯度接近 $0$ 的位置。函数在 $x=\pm\sqrt{1.5}\approx\pm1.225$ 处取得最小值。

## 关键术语

| 术语 | 常见说法 | 准确含义 |
|---|---|---|
| 导数 | “斜率” | 函数在一点的变化率，描述该处输入单位变化对应的输出变化率。 |
| 偏导数 | “对一个变量求导” | 固定其他变量时，函数对该变量的导数。 |
| 梯度 | “最快上升方向” | 所有偏导数组成的向量，指向函数局部上升最快的方向。 |
| 梯度下降 | “下坡” | 从参数中减去乘了学习率的梯度来降低损失，是神经网络训练的核心方法。 |
| 学习率 | “步长” | 控制梯度下降每一步大小的标量。太大会发散，太小则收敛慢。 |
| 链式法则 | “把导数相乘” | 复合函数的求导规则 $df/dx=(df/dg)(dg/dx)$，是反向传播的数学基础。 |
| Jacobian | “导数组成的矩阵” | 向量到向量的映射中，每个输出对每个输入的偏导数组成的矩阵。 |
| 数值导数 | “有限差分” | 在相邻两点计算函数值，用两点间的斜率近似导数。 |
| 反向传播 | “反向模式自动微分” | 用链式法则从输出向输入逐层计算梯度。神经网络用这些梯度学习。 |
| Hessian | “二阶导数矩阵” | 所有二阶偏导数组成的矩阵，描述函数曲率。在临界点正定意味着局部极小。 |
| 泰勒级数 | “多项式近似” | 用一点处的函数值和导数近似其附近的函数值。$f(x+h)\approx f(x)+f'(x)h+\frac12 f''(x)h^2+\cdots$，有助于理解梯度下降和牛顿法。 |
| 积分 | “曲线下面积” | 一个量在某范围上的累计值。机器学习用积分定义概率、期望与 KL 散度。 |

## 延伸阅读

- [3Blue1Brown《微积分的本质》](https://www.3blue1brown.com/topics/calculus)，用图形理解导数、积分和链式法则。
- [Stanford CS231n《反向传播》](https://cs231n.github.io/optimization-2/)，解释梯度怎样沿神经网络的各层传播。

## 译者校注

- 负梯度提供的是局部一阶下降方向，实际更新还依赖步长。对可微函数，非零梯度的反方向是欧氏度量下局部下降最快的单位方向。零梯度也可能出现在局部极大点、鞍点和平坦区域。高维问题中的优化困难取决于损失地形、参数化和算法。
- 有限差分要求扰动点在定义域内，用来近似导数时还要求对应点可导。步长过大会增加截断误差，过小会加剧浮点消减，合适的值取决于精度、输入尺度和差分阶数。自动微分按计算图和局部求导规则计算，结果仍受浮点舍入及不可导点所选规则影响。
- Hessian 的正定、负定和不定判据在本课用于二阶连续可微函数的临界点。存在零特征值且其余特征值同号时，通常要进一步判断。牛顿法在 Hessian 正定时对局部二次模型给出最小点，且可用线性方程求更新量。在非凸区域可能要加阻尼或线搜索。表里的成本和收敛阶依赖条件，$O(N^3)$ 对应通用稠密求解，二次收敛是满足正则性条件时的局部性质。自然梯度的 $O(N^2)$ 可对应稠密矩阵的存储或给定逆矩阵后的矩阵向量乘法，构造并求解系统还有额外成本。
- Adam 追踪梯度的一阶矩与未中心化的二阶矩，后者是平方梯度的移动平均。把它称为梯度方差或对角 Hessian 近似并不准确。Fisher 信息矩阵也只在特定条件下与期望 Hessian 有对应关系。
- 不带约束的一阶泰勒模型在梯度非零时没有有限最小点。加上二次步长惩罚 $\|h\|^2/(2\,\mathrm{lr})$，才可通过最小化该模型推出标准梯度下降步。二阶模型的一维公式要求 $f''(x)>0$ 才对应最小值。有限阶泰勒近似关注局部余项，光滑性本身不保证无限级数收敛至原函数。示例中 $\sin''(0)=0$，所以一阶与二阶的结果相同，下一项改进来自三阶。
- 二元交叉熵直接用概率写时，公式和表中的导数要求 $0<a<1$。常见的按 logits 计算的实现可以避免在饱和概率处直接取对数。KL 散度有方向，交换 $p,q$ 通常会改变结果。标准 softmax 的分母是在有限个类别上求和。ELBO 是对对数边际似然的下界。
- 线性回归的纯 Python 片段设定了随机种子，NumPy 片段独立随机初始化。做逐步对照时应固定相同的起始权重和偏置。打印的损失来自该轮更新前的参数，同一行的权重和偏置已经更新。库中还提供 `gradient_descent_nd`；练习 3 应从同一非零点开始，并同时检查损失或位置，避免把 $x=0$ 的驻点当成最小点。
