# Resume Bullets（2026-12-07 精简 5 项实证版）

以下文案已完成口径校准与降噪分层，可直接用于中文简历与面试口述；完整 commit SHA 与云端 CI Run ID 归档在 [`docs/EVIDENCE_REGISTER.md`](EVIDENCE_REGISTER.md)。

## 个人摘要

面向 AI 运营与 AI 应用岗位：广告学本科 + 日语 N2（144 分），既能做商业 AIGC 评测、反洗脑信息风控与内容合规试点，也能用 TypeScript、Python 与 CDP 把 AI 工作流做成经黑盒反例复验的工程系统。

## adbench-zh（开源中文营销 AIGC 评测基准与有效成本看板）

- 围绕《广告法》、产品事实与渠道契约设计 30 条对抗商业 Brief，完成 6 模型 × 2 提示词 359/360 真实采样（整体 L1 `302/359 = 84.1%`，13 例真实 Bad Case，快照与源码计算字节一致），L2 40 对双异构裁判互换测得 Grok 32.5% / Gemini 7.7% 位置翻转（共识 26 对 `κ=1.0`），L3 19/50 盲测揭露 AI 0/8 Anti-Tie 且如实标 `Self-κ = N/A`。
- 二轮加固引入右锚定否定窗、Emoji/空格插字归一化与单位绑定派生算术，将 359 条历史样本单因事实误杀从 14 降至 1（`-92.9%`）；看板顶部数据口径披露栏透明交代 `mvp30-v1` 历史批次（`v2-fair` 已合入主干待独立重跑）、Claude 本地代理输入开销（约 70%）与 Qwen 隐藏思考链涨本归因，并加装 `build:site` 防空覆盖守卫（**118/118** Vitest，在线看板可访）。

## GeoShield（开源反 GEO 软文与抗提示注入防御套件）

- 采用无环 Deep Module 架构与 AST 模块边界门禁（OSS 36 / Pro 56 文件），交付可用 CLI、FastAPI 本地审计台与 `mcp>=2.0` stdio 服务（4 OSS / 7 Pro 工具），Pro `v2.1.0` 已在 Agensi（`$4.99`）审核上线（当前 0 外部调用）。
- 二轮攻防与降噪加固：封堵 7 类 CSS 隐藏绕过与 JSON-LD 注入，为技术缺陷折减设上限防 1 句刷穿软广分，收紧 `inspect-link` 拦截品牌排序投毒并对 Pro 小红书长 SEO 空壳页 fail-closed；同时消除正常技术对比、含 `main/email` 注释与深色主题网页误报（OSS **62/62**、Pro **101/101** 全绿，19/19 共享核 SHA-256 一致；纯本地模式定位第一道粗筛过滤器）。

## 小红书内容自动化引擎（本地未开源 · 6 篇早期运营试点 + 合规与渲染工具链）

- 基于真实账号 **6 篇已发布试点笔记**与 2 次平台驳回（累计阅读 165、2 份同日快照，不做增长宣称），沉淀 3:4 HTML→PNG 卡片渲染器（实测输出 `2160×2880` PNG）、发布前零 LLM 纯函数合规 CLI 与无损句级安全修复器，坚持人工确认发布边界。
- 二轮修复英文所有格误删、`#话题#` 与分号步骤破坏问题并保障 0 违规输入严格零改动，补齐 Emoji 插字、反问否定与高频引流变体拦截同时消除良性评论误报；离线 Playwright 扩展覆盖 ARIA 开关模式（**235/235** Vitest 全绿，明示 `traffic-external-platform` 为 `warn` 级且 Playwright 为离线模拟 DOM）。

## ego-win（开源 ego lite 官方 harness 的 Windows 宿主）

- 用 CDP 在 Windows 补齐原版 macOS 应用缺失的 16 个 `globalThis.ego` 原生绑定，83 万字节上游 SDK 逐字节锁定一行未改；打通 Shadow DOM、同进程 iframe、跨进程 OOPIF 与 Windows DPAPI 凭据库。
- 二轮补齐无头默认关闭光标浮层、磁盘实时 `TaskSpaceRegistry`、端口粒度并发启动锁（**3/3** 双进程冷启动实测通过）与 `--help` 零启动守卫；通过 **127/127** 单测、**16/16** 真无头 Chromium 组合套、Chrome 158+ 下载与上游套件 **68/69**（明示仅覆盖 Windows+Chromium、headless 剪贴板粘贴为开放限制）。

## ASCG · agent-supply-chain-guard（开源 Agent 供应链静态安全审计）

- 面向 Skill、MCP 配置与 `.vsix` 扩展包的本地静态分析工具，交付 CLI、SARIF 2.1.0、HTML 报告、stdio MCP 与 GitHub Action；基于 Python AST 实现单文件跨函数凭证污点分析与纯内存 ZIP Local/Central Header 二进制头差分。
- 二轮加固 >256 层深嵌套 JSON 跨模块 fail-closed（`ASCG205`）、扩展多形态 Python 凭证污点入口、收紧静态 `subprocess` 分级并纳入 `.vsix` `package.json` 入口指向的 `node_modules` 扫描，结构化 MCP 规则消除 `--max-tokens` 误报（**124/124** pytest + `mypy --strict` 0 错，自扫 CRITICAL 退出 0；静态命中不等于恶意定性）。

## 面试主线

按真实工程闭环讲：业务问题与硬约束 → 黑盒反例暴露的根因 → 最小改动收紧边界与回归锁死 → 现存诚实缺口与下一步计划。
