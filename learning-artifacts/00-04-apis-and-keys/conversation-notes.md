# APIs & Keys：会话整理

会话整理｜认证与密钥
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

本课完成 SDK 和原始 HTTP 调用。假密钥实验实际返回 401、Invalid API Key；应检查密钥是否设置、加载和匹配服务地址。429 通常表示限流，应等待并控制重试频率。
.env 需要被加载才进入进程环境；加入 .gitignore 不等于加密，也不会删除已经提交的密钥。诊断只显示是否设置，不打印密钥内容。
请求和响应中的 JSON 是数据表示；Python 对象与 JSON 文本的转换要区分。

来源会话：codex://threads/01a100a6-3727-7371-9e39-1e45c6ba5e4e

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F04-apis-and-keys#hl-codex-course-note-00-04-20261125
