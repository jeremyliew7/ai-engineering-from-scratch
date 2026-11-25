# Data Management：会话整理

会话整理｜流式读取与数据历史
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

streaming=True 是按需读取记录，不是追踪数据源实时更新。Parquet 的重点是列式存储、压缩和按列读取。
课程脚本将 500 条样本划分为 400/50/50，完成 CSV、JSON、Parquet 导出及回读。两阶段划分时，第二次比例必须针对剩余集合计算。
停止 Git 跟踪可保留本地文件，但旧提交仍保留历史。需要数据版本与跨机器复现时，可考虑数据版本管理；缓存存在不保证任何请求都完全离线。

来源会话：codex://threads/01a1246f-df29-7a51-aea9-bdfe8b44c268

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F09-data-management#hl-codex-course-note-00-09-20261125
