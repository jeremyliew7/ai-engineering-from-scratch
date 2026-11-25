# Terminal & Shell：会话整理

会话整理｜重定向按从左到右处理
助手整理于 2026-11-25；来自本课学习对话的已核对片段及 LEARNING.md，不代表逐条重审全部历史。

> file 改变 stdout 去向；2>&1 复制 stdout 当时的去向，不会持续跟随。
command > first.log 2>&1 > second.log：stdout 最终进入 second.log，stderr 进入 first.log。后一次 > 替换去向，不增加副本。
command > first.log > second.log 2>&1：两种输出最终都进 second.log；first.log 仍可能被创建或清空。
作业编号写成 bg %1。tmux 保留终端会话，但服务器重启仍会终止进程。

来源会话：codex://threads/01a124ef-bfad-7551-ab7d-9baf7c887cd2

课程定位：http://127.0.0.1:8795/lesson.html?path=phases%2F00-setup-and-tooling%2F10-terminal-and-shell#hl-codex-course-note-00-10-20261125
