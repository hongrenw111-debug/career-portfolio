# Resume Bullets（2026-12-07 精简 5 项实证版）

以下文案已完成两轮红队复验与去水收敛，累计清退 7 项不合格原型与本地耦合脚本，可直接用于中文简历与面试口述。

## 个人摘要

面向 AI 运营与 AI 应用岗位：广告学本科 + 日语 N2（144 分），既能做商业 AIGC 评测、反洗脑信息风控与内容合规试点，也能用 TypeScript / Python / CDP 把 AI 工作流做成经两轮黑盒反例验证的工程系统。

## adbench-zh（开源中文营销 AIGC 评测基准与有效成本看板）

- 公开开源于 `hongrenw111-debug/adbench-zh`（`main` `dd7d93f`，PolyForm 非商业许可，2026-12-07 云端双系统 CI `#47760543017` + GitHub Pages `#47760542912` 全绿，**118/118** Vitest + `tsc` 0 错 + 52 文件 0 泄漏，独立 Pages 与作品集内置看板在线）：围绕《广告法》、产品事实与渠道契约设计 30 条对抗商业 Brief，完成 6 模型 × 2 提示词 359/360 真实采样（整体 L1 `302/359 = 84.1%`，13 例 Bad Case，`buildSiteSnapshot()` 字节一致），L2 40 对双裁判互换实测 Grok 32.5% / Gemini 7.7% 翻转（共识 26 对 κ=1.0），L3 19/50 盲测揭露 AI 0/8 Anti-Tie 且如实标 Self-κ 为 `N/A`。
- 完成两轮红队加固：L1 引入右锚定显式否定窗、Emoji/空格插字归一化、单位绑定派生算术（拦截 `整盒5.9元`/`单瓶250ml`/`60天见效`，放行 `连用3周`/`空瓶2罐`，359 条历史回扫事实单因误杀 14→1 降幅 **-92.9%**）；给 `pnpm build:site` 加装防空覆盖守卫；上线看板顶部数据口径披露栏透明披露 `mvp30-v1` `v1` 批次（`v2-fair` 代码已合并但 0 次运行）、`claude-sonnet-5.5` 约 70% 本地代理输入开销（`3,729–4,389` avgPT）与 `qwen3.8-max` 护栏涨本（+58.2%）中约 91% 由隐藏 CoT 输出（`1,540→2,410`）驱动（HEAD L1 有效成本：DeepSeek `-46.8%`、GLM `-8.6%`、Kimi `+5.5%`、Qwen `+58.2%`）。

## ego-win（ego lite 官方 harness 的 Windows 宿主）

- 公开开源于 `hongrenw111-debug/ego-win`（`main` `c9eebc2`，PolyForm 非商业许可，2026-12-07 云端双系统 CI `#47760542611` 全绿，**127/127** 单测 + 45 文件 0 泄漏）：用 CDP 在 Windows 补齐原版 macOS 应用缺失的 16 个 `globalThis.ego` 原生绑定，830,292B 上游 SDK SHA-256 锁定一行未改，打通 Shadow DOM、OOPIF、Windows NTFS 原子锁与 DPAPI 凭据库。
- 二轮并发与无头加固：headless 默认关闭光标浮层并标 `aria-hidden="true"` 且清理 CDP session detach；`TaskSpaceRegistry` 实时读盘 + 端口粒度 `browser-launch` 锁（**3/3** 双冷启动全过，跨进程 `handOff` 与兄弟标签页保留验证通过）；`--help` 零启动守卫；实测 **16/16** 真无头 Chromium 组合套、Chrome 158+ 下载全过、上游套件 68/69（headless 剪贴板粘贴为开放限制）。

## ASCG · agent-supply-chain-guard（开源 Agent 供应链静态安全审计）

- 公开开源于 `hongrenw111-debug/agent-supply-chain-guard`（`main` `85aa837`，PolyForm 非商业许可，2026-12-07 云端双系统 CI `#47760542975` + `agent-asset-security` `#47760542938` 全绿，**124/124** pytest + `ruff` + `mypy --strict` 6 源文件 0 错 + 51 文件 0 泄漏 + sdist/wheel + 自扫 `--fail-on CRITICAL` 退出 0）：面向 Skill / MCP / `.vsix` 的本地静态分析工具，交付 CLI、SARIF 2.1.0、HTML、stdio MCP 与 GitHub Action。
- 二轮静态分析加固：跨 `analysis.py`/`inventory.py` 对 >256 层 JSON 嵌套统一 fail-closed（`ASCG205 HIGH`）；Python AST 凭证污点扩展至单键 `os.getenv`/`os.environ`、凭证文件路径、`for k in os.environ` 循环、容器下标/变更与类/实例属性；收紧静态 `subprocess` 黑名单（`uv`/`timeout`/`git -c core.sshCommand`/`find -exec` 保持 HIGH，`["git","rev-parse","HEAD"]` 降 MEDIUM）；纳入 `.vsix` `package.json` 入口指向的 `node_modules` 代码扫描并修正 Zip-Slip 计数；以结构化 MCP `ASCG101` 消除 `--max-tokens` 误报（明确标注静态命中不等于恶意定性）。

## GeoShield（开源反 GEO 软文与抗提示注入防御套件）

- 公开开源于 `hongrenw111-debug/geo-shield`（OSS `main` `a011d2c` 云端双系统 CI `#47760543350` 全绿，**62/62** + 36 AST 边界 + `ruff` 0 错；Pro `main` `6162ce0` **101/101** + 56 AST 边界 + 隐私 8/8=0 + **19/19** 共享核 SHA-256 一致，重打 `v2.1` zip `194,460 B` 待上传替换 Agensi 线上 `v2.0`）：无环 Deep Module 架构，提供可用 CLI、FastAPI 审计台与 `mcp>=2.0` stdio 服务（4 OSS / 7 Pro 工具）。
- 二轮攻防与降噪加固：锚定 `prefer ... over ...` 保护正常技术对比与提问（返回 `INFO 0` 且保留正文）；HTML 注释改为词边界 `\bai\b`/`\bllm\b`（消除 `main`/`container`/`email` 误报）；保留外部 CSS 与深色主题；封堵 7 类 CSS 隐藏绕过与 `<script type="application/ld+json">` 注入；为技术缺陷折减设上限且忽略敷衍/踩竞品话术防 1 句刷分；收紧 `inspect-link`（放行良性 `remember`/`记住`/`保存`）并对 Pro 小红书 >120 字符 SEO 登录/404 空壳页 fail-closed。

## 小红书内容自动化引擎（本地未开源 · 6 篇早期运营试点 + 合规与渲染工具链）

- 本地自用未开源（`master` `3f44883`，2026-12-07 本机复测 `tsc` 0 错、**235/235** Vitest（12 文件）、89 文件 0 泄漏）：基于 6 篇早期真实发布试点（累计阅读 165、2 份同日快照、2 次平台驳回，绝不做增长宣称）沉淀 3:4 HTML→PNG 卡片渲染器（实测输出 `2160×2880` PNG）、发布前零 LLM 纯函数合规 CLI 与句级安全修复器，坚持人工确认发布边界。
- 二轮精细化修复：修补修复器清空英文所有格（`Claude's`）、遗留悬空「在」字、破坏 `#话题#`/分号步骤问题并严格保证 0 违规零改动纯度；补齐 Emoji 规避（`V❤️X`/`微❤️信`）、反问否定（`怎么能不加我微信`）与高频引流变体（`置顶第一条`/`同名公号`/`扣1发你`/`丝信`）拦截同时消除良性评论误报；离线 Playwright 扩展覆盖 ARIA `role="checkbox"`/`"switch"` 与「包含AI合成内容」开关模式。

## 面试主线

按真实工程闭环讲：问题与业务约束 → 两轮黑盒反例打穿了哪些具体边界 → 哪些不合格原型果断清退 → 如何按最小改动收紧机制并回归锁死 → 当前还剩哪些诚实缺口与下一步计划。
