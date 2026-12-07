# Portfolio Roadmap

## Milestone 1 — Foundation & Compliance Calibration（已完成）

- 建立独立作品集仓库、自动化验证门禁与敏感信息扫描。
- 沉淀小红书合规闸门与平台真实拒稿反向校准证据。

## Milestone 2 — Two-Wave Red-Team Hardening & 5-Case Pruning（2026-12-07 完成）

- 对原有项目执行两轮源码拆解与黑盒反例审计，**累计清退 7 项实验原型、断链条目与本地耦合脚本**（`copy-unslop`、`Job Apply Agent`、`FlowForge`、`AIGC 图像量产管线`、`cs2-arb`、`shuangxiugou`、`Provider Guard`）。
- 收敛为 **5 项实证核心项目**（4 座公开开源仓库 + 1 个本地合规试点工具链），并将方法论演示区升级为覆盖 4 座开源仓库真实二轮反例的 Adversarial Boundary Atlas。
- 完成全部 5 个保留项目的二轮红队加固，且 4 座公开开源仓库均已于 2026-12-07 通过云端双系统 CI 与 GitHub Pages 全绿验证：
  - `adbench-zh`（`main` `dd7d93f`，CI `#47760543017` + Pages `#47760542912`，**118/118** Vitest）：右锚定显式否定窗、Emoji/空格规避归一化、单位绑定算术（拦 `整盒5.9元`/`单瓶250ml`/`60天见效`，放 `连用3周`/`空瓶2罐`，事实误杀 14→1 -92.9%）、`build:site` 防空覆盖守卫、看板顶部数据口径披露栏与 4 文件逐字节同步（13 例 Bad Case、整体 L1 `302/359 = 84.1%`）；
  - `ego-win`（`main` `c9eebc2`，CI `#47760542611`，**127/127** 单测）：无头默认关闭光标浮层/`aria-hidden`/CDP detach、磁盘实时 `TaskSpaceRegistry`、端口粒度 `browser-launch` 锁（3/3 双冷启动、跨进程 `handOff` 与兄弟 tab 保留）、`--help` 零启动守卫，16/16 真无头 Chromium + Chrome 158+ 下载通过；
  - `ASCG`（`main` `85aa837`，CI `#47760542975` + `agent-asset-security` `#47760542938`，**124/124** pytest + `mypy --strict` 0 错）：>256 层 JSON 嵌套跨模块 fail-closed（`ASCG205 HIGH`）、Python AST 凭证污点扩展、静态 `subprocess` 黑名单收紧、`.vsix` `package.json` 入口指向的 `node_modules` 代码扫描与 Zip-Slip 计数修正、结构化 MCP `ASCG101` 消除 `--max-tokens` 误报；
  - `GeoShield`（OSS `a011d2c` CI `#47760543350` **62/62** + 36 AST · Pro `6162ce0` **101/101** + 56 AST + 19/19 共享核一致）：锚定 `prefer ... over ...`、词边界 HTML 注释、外部 CSS/深色主题保护、7 类 CSS 隐藏绕过与 JSON-LD 审查、有界技术缺陷折减防 1 句刷分、`inspect-link` 收紧、Pro 小红书 >120 字符 SEO 空壳页 fail-closed、`v2.1` zip（`194,460 B`）打包就绪；
  - `小红书内容引擎`（`master` `3f44883`，**235/235** Vitest）：明确定位为 6 篇早期运营试点 + 3:4 卡片渲染（`2160×2880`）+ 合规 CLI/句级修复器，修补 `Claude's`/悬空「在」/`#话题#`/分号保真与 0 违规纯度，补齐 Emoji/反问否定/高频引流变体拦截与良性评论降噪，离线 Playwright 补齐 ARIA 开关模式。

## Milestone 3 — Data Depth & Packaging（进行中）

- `adbench-zh`：在干净直连 API 上基于 `v2-fair` 重跑采样，并补完剩余 31 题双盲标注测出有效 Self-Kappa。
- `GeoShield Pro`：将已通过 101/101 回归的 `v2.1` zip（`194,460 B`）上传替换 Agensi 线上 `v2.0`。

## Definition of Done

作品集只有同时满足以下条件才算可投递：

- 招聘方在 10 秒内看懂岗位方向，且页面中不存在任何一贴反例就穿帮的凑数玩具或本地耦合脚本；
- 每个保留项目都有 Constraint / Decision / Mechanism / Evidence，并显式标明开源/未开源、提交状态与黑盒实测边界；
- 页面、`./adbench-zh/` 看板与 2 页 PDF 简历口径 100% 一致，无敏感信息、本地路径或过时文案；
- 自动验证和测试通过（`npm run check` & `npm run build`），PDF 与 3 张预览图（桌面/移动/OG）在隔离无头 Chrome 中新鲜重绘并逐项核验。
