# Portfolio Roadmap

## Milestone 1 — Foundation & Compliance Calibration（已完成）

- 建立独立作品集仓库、自动化验证门禁与敏感信息扫描。
- 沉淀小红书合规闸门与平台真实拒稿反向校准证据。

## Milestone 2 — Red-Team Audit, Hardening & 6-Case Pruning（2026-12-07 完成）

- 对原有全部 12 项项目执行源码拆解与全新黑盒刁钻反例实测，**果断清退 6 项经不起反例检验或无代码实证的条目**（`copy-unslop`、`Job Apply Agent`、`FlowForge`、`AIGC 图像量产管线`、`cs2-arb`、`shuangxiugou`）。
- 将 **ASCG**（`agent-supply-chain-guard`）正式提拔为核心项目，与 `adbench-zh`、`ego-win`、`GeoShield`、`小红书内容引擎`、`Provider Guard` 组成 6 项精简实证阵型。
- 完成全部保留项目针对红队发现的实质性源码整改并经黑盒反例复验全绿：
  - `adbench-zh`（`4d3ddd4`，CI `#47747500295` 绿）：`v2-fair` 去泄题 + L1 历史事实误杀 `-92.9%`（14→1），113/113 测；
  - `ego-win`（`2704fbb`，CI `#47747512506` 绿）：按 `spaceId` 隔离活跃 tab，119/119 测 + 16/16 真无头浏览器组合套；
  - `ASCG`（`5ff4f77`，CI `#47747517769` + `#47747517826` 绿）：确定性 JSON 深度护栏 + 全量 `os.environ` 外泄拦截 + `SKILL.md` 统计修正 + 静态 `subprocess` 降噪，119/119 测；
  - `GeoShield`（OSS `0f4c2c1` CI `#47747506086` 绿 56/56 · Pro `3cb13bd` 94/94）：去自测过拟合 + WCAG 隐藏 DOM 分层 + 4 重绕过封堵 + AI 链接倒挂与 Pro 404 修复；
  - `小红书内容引擎`（`79e2871`，225/225 测）：`declareAigc()` 局部容器绑定离线 Playwright 实测 0 误勾 + 合规/fixer/check/浏览器兜底修复；
  - `Provider Guard`：收口为诚实本地容错状态机案例（31/31 单测，去除过期 8+8 快照与未落地画饼）。

## Milestone 3 — Data Depth & Packaging（进行中）

- `adbench-zh`：完成剩余 31 题双盲标注测出有效 Self-Kappa，并基于 `v2-fair` 公平提示词扩充并重跑百条商业 Brief 采样。
- `GeoShield Pro`：基于 94/94 共享内核重新打包并上传 v2.1 至 Agensi 后台。
- `Provider Guard`：同步本机自动体检脚本配置基线。

## Definition of Done

作品集只有同时满足以下条件才算可投递：

- 招聘方在 10 秒内看懂岗位方向，且页面中不存在任何一贴反例就穿帮的凑数玩具；
- 每个保留项目都有 Constraint / Decision / Mechanism / Evidence，并显式标明开源/未开源与黑盒实测边界；
- 页面与下载 PDF 简历口径 100% 一致，无敏感信息、本地路径或不可证明的夸大词；
- 自动验证和测试通过（`npm run check` & `npm run build`），PDF 通过独立 `--user-data-dir` 渲染并核验 SHA-256 与页数。
