# PAX 产品影片分镜拆解

Motion Library 首页和 Insight Orbit Network 页面都有本批分镜的入口。目录按 Solution UI 交互与 Problem 问题铺垫分组；各镜头有原片入出点、镜头内动作时码、复用建议和复刻要点。

- `workflow.json`：工作流玻璃返修及对应源镜头。
- `solution-a.json`：按钮、输入、仪表盘与状态反馈等交互。
- `solution-b.json`：生成预览、工具执行及数据展示等交互。
- `problem.json`：前段问题铺垫。

原片归内部参考库管理。公开页面的播放器以可编辑的 Remotion 代码重绘，画面不包含参考视频帧、原水印或音乐。各条的“查看关键动作与画面说明”说明有意替换的内容及已知差异。

更新方式：从仓库根目录运行 `node sites/build-shot-breakdowns.mjs`。有本地切分库读权限时可用 `python3 scripts/check-pax-shot-sources.py /path/to/split` 核对不重复的源镜头和时码。
