# 计算机视觉补充路线：成像、标定与多视图几何

整理日期：2026-11-29。状态：路线已建立，尚未开始学习或实践。

本路线补充现有 Phase 04 的几何基础，保留原有 28 课。主课采用 Shree Nayar 的 First Principles of Computer Vision（FPCV）；Richard Szeliski 的教材用于配读与深入推导。进入多帧 SfM 时，以教材第 11 章为主要材料，FPCV 的分解法作为入门。

## 材料入口与分工

- [FPCV 官方课程目录与视频](https://fpcv.cs.columbia.edu/)：按下表英文单元名定位，先用图示和例子建立直觉。
- [FPCV 官方讲义目录](https://fpcv.cs.columbia.edu/lecture_notes)：每个单元对应可阅读的 PDF。
- [Szeliski 教材官网](https://szeliski.org/Book/)：Computer Vision: Algorithms and Applications，第 2 版；本地阅读定位见下方 Zotero 索引。
- [OpenCV Python 相机标定教程](https://legacy-docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html)：棋盘格、内参、畸变、去畸变与误差检查。
- [COLMAP 官方教程](https://colmap.github.io/tutorial.html)：增量式 SfM 与多视图重建实践。

选择理由：当前学习以中文、具体例子、分步问答为主，FPCV 适合作为概念入口；教材更适合查阅公式、算法条件和较完整的多视图几何。无需先通读整本教材或重学已有深度学习视觉课程。

## 学习顺序

以下编号为本地补充路线编号，不是原仓库课号。练习和验收项是本地学习建议，不冒充官方作业。各步均未完成。

| 顺序 | 主材料 | 教材配读（PDF 页码） | 练习与验收目标 |
|---|---|---|---|
| G0 前置检查 | 矩阵乘法、坐标变换、最小二乘；进入分解法前检查 SVD | 附录 A，PDF 945 起；SVD 946 起，线性最小二乘 952 起 | 用小例子解释坐标变换与最小二乘；有实际缺口再补课 |
| G1 光学成像 | FPCV：Image Formation；按需要加入 Image Sensing | 第 2 章，PDF 59 起；投影 77 起、镜头畸变 89 起、光学 100 起 | 画出三维点到像素的投影，解释针孔、透镜、焦距与景深 |
| G2 相机标定 | FPCV：Camera Calibration；随后做 OpenCV 标定实践 | 第 11 章 Geometric intrinsic calibration，PDF 711 起；Pose estimation，718 起 | 解释 K、R、t；获得棋盘格标定结果，检查去畸变和重投影误差 |
| G3 两视图几何与三角化 | FPCV：Uncalibrated Stereo；Simple Stereo 位于上一单元 | 11.2.4 Triangulation，PDF 727 起；11.3 两帧 SfM，729 起；12.1 极几何，779 起 | 解释极线约束；从对应点恢复三维点，检查噪声和基线对结果的影响 |
| G4 双目立体 | 继续 FPCV：Finding Correspondences、Computing Depth；教材第 12 章补齐校正和匹配 | 极线校正 PDF 781 起；稠密匹配 788 起；局部方法 792 起；全局优化 796 起 | 得到视差图并转换为深度；解释遮挡、弱纹理与错误匹配 |
| G5 光流与特征跟踪 | FPCV：Optical Flow | Optical flow，PDF 604 起；Feature tracking，478 起 | 跟踪连续图像中的点，解释亮度恒定假设及其失效条件 |
| G6 运动恢复结构 | 先看 FPCV：Structure from Motion，再以教材 11.3–11.4 为主；最后做 COLMAP 实践 | 两帧 SfM，PDF 729 起；多帧 SfM 741 起；束调整 743 起；不确定性与歧义 749 起 | 解释分解法与透视多视图恢复的区别；获得稀疏点云和相机位姿；解释束调整及尺度歧义 |

如果 G3 前不熟悉匹配与异常点，插入 FPCV 的 SIFT Detector、Image Stitching 中的 RANSAC。教材可查 Feature matching（PDF 466 起）、Robust least squares and RANSAC（PDF 536 起）。

## 覆盖边界与实践要求

- FPCV 的 Uncalibrated Stereo 单元假设内参已知，主要恢复未知相机相对旋转和平移；不能把它理解成所有相机参数都未知。
- FPCV 的 SfM 单元主要讲观测矩阵和 Tomasi–Kanade 分解。教材第 11 章补充两帧、多帧恢复与束调整；运行 COLMAP 只能证明完成了工具操作，需另以解释或推导确认理解。
- 双目几何与光度立体（Photometric Stereo）是不同问题。本路线以双目几何为必修；反射模型和光度立体作为可选扩展。
- 不将“张正友平面标定完整推导”视为已被 FPCV 单元保证覆盖。若课程或作业要求该方法，需要另按原论文与教材实际内容补齐。
- 实践先用示例图像与小规模数据；是否需要 GPU、额外依赖或真实拍摄，进入练习时再检查。WSL 练习由学习者按完整命令手动执行。
- 此文件保存路线和材料定位。实际学习、成绩与断点独立记入 [FPCV-LEARNING.md](../../FPCV-LEARNING.md)，由 [learn-fpcv](../../skills/learn-fpcv/SKILL.md) 管理；保留通用课程的 Current checkpoint。

## Zotero 教材索引

- 书名：Computer Vision: Algorithms and Applications。
- 作者：Richard Szeliski；书目记录为第 2 版，2022，Springer International Publishing。
- DOI：[10.1007/978-3-030-34372-9](https://doi.org/10.1007/978-3-030-34372-9)。
- 文库：My Library；条目键：`BA5Q6A7X`；PDF 附件键：`UGPMIEKW`；集合键：`KDCXUB89`。
- [在 Zotero 中选择教材](zotero://select/library/items/BA5Q6A7X)；[打开教材 PDF](zotero://open-pdf/library/items/UGPMIEKW)。
- 版本差异：库内 PDF 共 1232 页，目录页标注 “2nd ed. (final draft, Sept. 2021)”。书目年份与附件版本分别记录，不把该附件宣称为 2022 出版版排版。
- 上表页码为该附件的 PDF 物理页序，从 1 开始，不是书页印刷页码。定位来自实际读取的 PDF outline；第 11、12 章章节编号另核对了 PDF 21–24 页目录。更换附件后须重新核对。
- 教材仅核对了书目、附件列表、PDF 大纲与目录页；未精读正文、未读取批注，教材条目未修改。

## FPCV 讲义的 Zotero 附件

合集标题：First Principles of Computer Vision；Zotero 类型为“报告”，作者 Shree K. Nayar，机构 Columbia University。学习者随后补入其他讲义，2026-11-29 核对到共 24 个 PDF 附件。完整附件目录和学习安排保存在子笔记“课程说明、学习路线与讲义索引”（`M3ZIWAIS`）；下表仅列本路线优先学习的五份，新增附件未逐份精读或校验。

2026-11-29 导入并核验，位于“计算机视觉学习资料”（`KDCXUB89`）。按学习者要求，五份本地 PDF 统一归入[一个课程条目](zotero://select/library/items/L6VZH4N6)（`L6VZH4N6`），附件键保持不变；以下页数为 PDF 物理页数。五份附件大小与官方文件长度一致，并已逐页解析检查；该检查不代表已精读或掌握内容。

| 讲义 | 官方版本 | Zotero PDF | 页数 |
|---|---|---|---|
| Image Formation，FPCV-1-1 | 2022-02-15 | [打开 PDF](zotero://open-pdf/library/items/XS37HYW6) | 37 |
| Camera Calibration，FPCV-4-1 | 2025-04 | [打开 PDF](zotero://open-pdf/library/items/3A79X5AE) | 18 |
| Uncalibrated Stereo，FPCV-4-2 | 2025-04 | [打开 PDF](zotero://open-pdf/library/items/G2IX3G9K) | 23 |
| Optical Flow，FPCV-4-3 | 2025-04 | [打开 PDF](zotero://open-pdf/library/items/XCK4PJ45) | 19 |
| Structure from Motion，FPCV-4-4 | 2025-04 | [打开 PDF](zotero://open-pdf/library/items/WM22JZAM) | 20 |

PDF 保存在 Zotero 文库，不复制到 Git 仓库。上述记录更新了此前“仅查阅文库”的状态；原有 Szeliski 教材及其批注未改动。

## 与现有课程衔接

- [04/01 图像基础](../../phases/04-computer-vision/01-image-fundamentals/docs/en.md)：像素与颜色表示，和 G1 成像几何互补。
- [04/13 点云与 NeRF](../../phases/04-computer-vision/13-3d-vision-nerf/docs/en.md)、[04/22 3DGS](../../phases/04-computer-vision/22-3d-gaussian-splatting/docs/en.md)：G2–G6 可帮助理解它们所用的相机参数和点云来源。
- [04/26 单目深度](../../phases/04-computer-vision/26-monocular-depth/docs/en.md)：结合 G3–G4 比较单目预测与双目几何恢复的条件和尺度问题。
- CNN、检测、分割、ViT 等深度学习内容继续沿用原 Phase 04。

## 开始学习的请求

“使用 learn-fpcv，开始计算机视觉补充路线。”

继续时说“使用 learn-fpcv，从当前断点继续”。技能读取独立进度文件；首次调用先检查基础，再进入 G1 Image Formation。

外部讲义保持原文链接；本地解释与学习笔记单独保存。本索引不代表已完成中文译文交付。
