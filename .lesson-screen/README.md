# 课堂画面索引

按课程打开下面的文件夹。每门课的教学页面在 `screens/`，配套图示和源文件在 `builds/`。页面保留原编号，按文件名开头的数字顺序回顾。

| 课程 | 文件夹 | 现有内容 |
| --- | --- | --- |
| Day9 · 01/01 线性代数直觉 | [day9-linear-algebra-intuition](day9-linear-algebra-intuition/README.md) | 75 页：01–75；蓝图、主元代码轨迹 |
| Day10 · 01/02 向量、矩阵与运算 | [day10-vectors-matrices-operations](day10-vectors-matrices-operations/README.md) | 40 页：76–115；矩阵乘法蓝图 |
| Day11 · 01/03 矩阵变换 | [day11-matrix-transformations](day11-matrix-transformations/README.md) | 41 页：116–156；方格路径与复合变换 |
| Day11 · 01/04 面向机器学习的微积分 | [day11-calculus-for-ml](day11-calculus-for-ml/README.md) | 49 页：157–205；导数、梯度与训练循环 |
| Day12 · 01/09 信息论 | [day12-information-theory](day12-information-theory/) | 继续沿用原目录 |
| Paper01 · DL-DKD | [paper01-dl-dkd](paper01-dl-dkd/) | 继续沿用原目录 |

## 在浏览器中回顾

从仓库根目录运行下面的命令，将目录名换成想看的课程。启动后可在课堂历史列表中选择页面，完整地址由命令输出。

```powershell
node skills/lesson-screen/scripts/lesson-screen.mjs start --dir .lesson-screen/day9-linear-algebra-intuition --open
```

直接打开 HTML 时，部分页面是课堂框架中的片段；通过上面的服务查看可保留统一样式和交互。

## 目录维护

每门课使用独立目录；`start`、`status`、`events`、`publish`、`shot`、`stop` 等命令始终传入对应的 `--dir`。新画面继续使用该课程 `status` 返回的 `next` 编号。

页面、目录索引及 `builds/` 中的图示、生成脚本和计算示例纳入 Git。页面所需的图示素材随页面保留；预览截图不纳入 Git。

`state/` 中的服务状态、访问密钥和点击日志，`shots/` 与构建目录中的预览截图，以及 `source/`、`archive/`、根级 `_archive/` 中的旧临时资料仅保留在本机。启动课堂服务时会自动创建所需的状态目录。

学习进度仍以 [LEARNING.md](../LEARNING.md) 和 [PAPERS.md](../PAPERS.md) 为准。
