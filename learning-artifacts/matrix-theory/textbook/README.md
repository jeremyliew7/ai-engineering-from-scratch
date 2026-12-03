# 矩阵论学习教材源稿

对应成品：[打开教材 PDF](矩阵论-从具体例子到结构与应用.pdf)。

## Zotero 入口

- 教材条目：[史荣昌、魏丰《矩阵分析》第 3 版](zotero://select/library/items/NJCCZFP9)，位于个人文库的“工程矩阵论”分类。
- 本书附件：[矩阵论：从具体例子到结构与应用 — 初学者学习教材（52页）](zotero://open-pdf/library/items/VRSIJUXQ)，作为上述教材条目的子附件保存。

2026-12-03 已导入并核对附件与本目录 PDF 的 SHA-256 一致。Zotero 保存的是导入副本，本地重新构建 PDF 后不会自动更新该附件；更新时应核对版本并保留已有批注。

## 文件布局

```text
textbook/
├── 矩阵论-从具体例子到结构与应用.pdf  最终教材
├── README.md           使用与修改说明
├── book.tex            正文源稿（主要编辑入口）
├── build.py            排版与 PDF 构建
├── figures.py          图示生成脚本
├── requirements.txt    构建依赖版本
├── figures/            10 幅 SVG 矢量图
├── fonts/              中文字体及授权文件
└── generated/          自动生成的 Typst 排版稿
```

最终 PDF 与源稿统一放在本目录，PDF 只保留一份。临时依赖、预览图片和恢复脚本不纳入源稿。

## 修改入口

- `book.tex`：正文、公式、例题、练习答案和资料校注。修改内容以此文件为准。
- `build.py`：将正文转换为 Typst，设置字体、字号、行距、段距、页边距、目录和分页，再输出 PDF。
- `figures.py`：生成 10 幅数学图示；`figures/` 下的 SVG 是实际排版使用的矢量图。
- `generated/book.typ`：本地生成的完整排版稿，不纳入 Git。可检查转换结果，但下次构建会覆盖；长期修改请落在正文或构建脚本中。
- `requirements.txt`：构建依赖版本。

## 构建

从仓库根目录，在已安装 Python 的终端运行：

```powershell
python -m venv tmp/matrix-book-venv
.\tmp\matrix-book-venv\Scripts\python.exe -m pip install -r learning-artifacts/matrix-theory/textbook/requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple
.\tmp\matrix-book-venv\Scripts\python.exe learning-artifacts/matrix-theory/textbook/figures.py
.\tmp\matrix-book-venv\Scripts\python.exe learning-artifacts/matrix-theory/textbook/build.py
```

仅改文字或排版时，可以跳过重新生成图示。PDF 会覆盖同名成品。

## 字体与间距

正文为思源宋体 Regular，标题及图中文字为思源黑体 Regular。两者来自 Adobe 的 Source Han 官方字体仓库，授权见 `fonts/` 下两份 LICENSE 文件。

`fonts/MatrixTextSerif.otf` 是思源宋体 Regular 的本地字体名称别名版，仅修改字体名称记录，用于避免系统中同名字体的可变字重版本被误选；字形未修改。思源黑体文件保持原样。英文正文使用 Windows Cambria，数学公式使用 Typst 自带 New Computer Modern Math。复用本工程建议在同一 Windows 环境构建；其他平台应先配置英文替代字体。

正文 12 pt，行间额外间距由 0.65 em 增至 0.9 em，段间距由 0.8 em 增至 1.15 em；这两个值是 Typst 的排版参数，不是 Word 的倍数行距。导读、综合例题和资料页分别微调间距以改善分页。

2026-12-03 校验：52 页；127 个目录书签；页面文本边界检查通过；中文文字序列与前版一致；已检查渲染预览、数学公式和主要图示。此前例题通过 17 项数值核验。本次修改仅涉及字体、排版及源稿保存。
