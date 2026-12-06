# Case Study 11 — copy-unslop 英中日商业文案去 AI 味、事实核验与合规红线工具

## 结论

面向海外与国内商业营销场景的零运行时依赖开源工具（GitHub 公开仓库 `hongrenw111-debug/copy-unslop`，`main` 提交 `f26f425` 已上线，GNU AGPL-3.0 + 商业双许可，在线交互红线与 Playground 站 `https://hongrenw111-debug.github.io/copy-unslop/`）：在 50ms 内完成落地页、发布帖、社媒笔记与电商详情页的 0-LLM 确定性审计，同步覆盖中/美/日三地法规与事实白名单核验，输出单文件可交互 Before/After HTML 红线报告、SARIF 2.1.0 / Composite GitHub Action、零依赖纯前端浏览器 Playground，并打包为 CLI、stdio MCP 服务、跨端 Agent Skill 与 26 文件 3 宿主沙箱验证 Agensi MCP 白名单包。云端 CI `#47505255576` 4/4 全绿、Pages `#47505255611`（`/` 与 `/playground.html`）HTTP 200；全量 **40/40** 编译产物测试全绿，36 样本三语基准 Precision/Recall/F1/Locale 100% / FPR 0% / `p50=0.059ms`，零依赖 ESM 变异测试 **118/122（4 等价 / 100% 有效击杀 / 0 存活）**，**10,000 次** Fuzz 0 崩溃 + **28/28 ReDoS ≤ 25.26ms**。

## Constraint

- AI 生成的商业落地页、社媒种草与跨境商品页普遍存在三类问题：模板化 AI 腔与直译腔拉低信任度、无依据编造数据（10x、50,000+ 团队、虚构折扣与认证）引发合规风险、跨市场踩踏《广告法》/ FTC / 日本景品表示法与薬機法红线。
- 面向全球开发者和运营团队开源时，重后端与重依赖会直接劝退上手；同时正则与白名单极易在真实文档上翻车（例如否定词误放行法定红线、子串匹配导致 `$199` 放行 `$19`、全角字符绕过、英文 README 引用少量日文词被误判为 `ja`）。

## Decision

- **零运行时依赖 + 单一 `Finding` 领域模型**：仅依赖 Node.js 20+ 原生能力（0 个第三方运行时包），把 `slop`、`claim`、`compliance`、`structure` 统一收敛到带精确偏移、行号、级别与依据的 `Finding` 结构，让 CLI、JSON、MCP 与 HTML 红线零转换共享同一套输出。
- **币种隔离 + 类型化精确 Token 集合核验**：废弃原始子串 `.includes()`，改为用统一提取器从 `--facts` 构造类型化 token 集合（分离 `usd`/`eur`/`gbp`/`cny`/`jpy` 与范围端点），并把权威认证拆成 1 对 1 规则，根治子串穿透与跨认证误放行。
- **1:1 偏移保真归一化**：全角 ASCII 折叠与非社媒 Markdown 代码块/反引号遮罩均严格保持单字符等长映射，保证高亮偏移永不漂移；社媒与广告渠道强制关闭反引号遮罩，杜绝借代码格式绕过合规红线。
- **跨端原生插件与零 CDN 交互红线**：同步提供 `mcp_config.json`、`.claude-plugin/`、`.codex-plugin/`、`.gemini-plugin/` 与 `skills/copy-unslop/SKILL.md`，HTML 红线按 `BLOCK > WARN > INFO` 优先级选区并内置 XSS 与 `javascript:` 链接消毒。

## Mechanism

```text
Markdown / HTML / 纯文本 (+ 可选 --facts 白名单 / --forbidden)
            ↓
ingest：HTML 安全剥离（保留内联词与 < 比较符）+ 假名占比防劫持语种识别（EN / ZH / JA）
            ↓
rules（0-LLM 并行）：三语 AI 味与结构破绽 + 中美日广告法同句否定闸门 + 币种隔离事实白名单
            ↓
engine：确定性综合打分（BLOCK 封顶 ≤59）+ LCS 逐行对比与问题消除统计
            ↓
交付面：CLI (exit 0/1/2) / stdio MCP (3 工具) / 跨端 Skill / 单文件交互 HTML 红线与 Pages 演示站
```

## Evidence

- **全套门禁与云端 CI（2026-12-05 实测）**：`main` 提交 `f26f425` 已上线，云端 CI `#47505255576` **4/4 全绿**（Ubuntu + Windows，Node 20/22），GitHub Pages `#47505255611` 成功部署（`/` 与 `/playground.html` 返回 `HTTP 200`）；`npm run check` 全绿——`tsc --noEmit` 零错误、12 个源码文件严格 DAG 与 **97 个文件** 0 BOM 0 泄漏、编译产物 `dist/` **40/40 测试**全过；**26 文件** Agensi MCP 白名单包通过 3 宿主沙箱验证并已通过安全审核正式上架 Agensi（免费 v1.0.0 live，`https://agensi.io/skills/ai-copy-humanizer-tri-market-ad-law-checker`）。
- **36 样本三语基准实测（`npm run bench`）**：覆盖 EN/ZH/JA 18 条违规正例 + 18 条高难防误杀负例，实测 **Precision 100% / Recall 100% / F1 100% / Locale 100% / FPR 0%**，`p50 = 0.059ms`。
- **变异测试、10,000 次 Fuzz 与 ReDoS 防护**：零依赖 ESM 变异测试（8/8 NO-OP 健全门禁）达成 **118/122 原始 96.72% / 4 证明等价 / 100% 有效击杀率（0 存活）**；**10,000 次**对抗 Fuzz **0 崩溃** + **28/28 ReDoS 探针 ≤ 25.26ms**（消除二次方正则热点，最高提速约 **1,425x**）。
- **4 组英中日交互 Showcase 与零依赖浏览器 Playground**：4 份前后对比均由不可发布收口至 `100 (A)`（共消除 110 项）；纯前端 `playground.html`（TS `transpileModule` 零外部打包器 IIFE bundle）与 Node 引擎同源，已随 GitHub Pages 上线并经无头 Chromium 端到端验证 XSS 零触发。

## 证据边界

- **非法律意见边界**：确定性规则与事实白名单用于显著降低合规与数值幻觉风险，不构成法律意见，也不保证广告平台 100% 过审。
- **语义隐蔽夸大与技术词噪声**：不含词法或数值信号的隐蔽语义夸大仍需人工或模型复审；纯技术文档中的英文动词（如实测 `geo-shield/README.md` 中的 `elevate`）偶发触发 1 条 `warn`。
- **分发边界**：GitHub 仓库（`main` `f26f425`）、云端 CI 与 Pages（含 `/playground.html`）均已上线；26 文件免费包已通过安全审核正式上架 Agensi（v1.0.0 live）；尚未发布至 npm 官方仓库（`npx` 暂未开放）。
