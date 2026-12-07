# Evidence Register

更新时间：2026-12-07（二轮红队加固与 5 项精简版）

本文件定义作品集允许公开使用的事实、证据等级、红队黑盒复验记录以及禁止扩大的表述。

## 证据等级

| 等级 | 含义 | 页面可以怎么写 |
|---|---|---|
| A | 本轮通过当前本地提交源码、真实黑盒反例与全量自动化测试重新核对 | “已验证”“当前快照” |
| B | 当前源码结构存在，但本轮未覆盖全部外部运行时或线上平台路径 | “已实现”“建立了测试覆盖” |
| C | 阶段性本地运行记录，受样本量或本地环境约束 | 如实标注样本数与环境边界 |
| D | 计划中的后续工作 | 只能放在“下一步”，不能写成当前能力 |

## 2026-12-07 红队清退记录（累计 7 项已踢出作品集，禁止再引用）

经 2026-12-07 两轮源码拆解与全新黑盒反例实测，以下 7 项原型/断链/空气/本地耦合脚本已从作品集与简历中彻底移除，不再作为求职能力背书：

- **`copy-unslop`**：30 条脆弱正则 + 无语义数字集合，黑盒实测 8 字否定窗可一键绕过法定 BLOCK、英日混排跳过非主语种、正常技术文案被判不及格。
- **`Job Apply Agent`**：定制 docx 路径与定制话术在投递层断链、96 行对齐校验器对学历/职级/中文数字/数字移花接木零拦截、真实成功投递 0 条。
- **`FlowForge`**：依赖已废弃的旧版 Google Flow 前端与 tRPC 协议，209 测全为离线纯色块 mock，`MAD=2.00` 系 3 镜里 2 镜报红挑出的孤例。
- **`AIGC 图像量产管线`**：磁盘上不存在对应的 Playwright/Canvas 参数化脚本与可公开脱敏对比素材，属无代码三无条目。
- **`cs2-arb`**：自带历史为已过期的正弦波合成数据，存在 7 天模拟字段名错配、方向 B 分位写反、多品种导入整行覆盖毁数据等静默缺陷且与岗位主线弱相关。
- **`shuangxiugou`**：零 AI 代码、商城未按评级过滤且商品外链全空、核心评级函数未消费声称字段。
- **`Provider Guard`（`agentgate`）**：本地闭源代理脚本，复查暴露退避期客户端断连并发死锁、首字节后过早释放并发槽、运行时禁用的流式嗅探/恢复路径，以及大量不适于面试公开展示的本机私有逻辑；连同 `docs/case-studies/agentgate.md` 一并清退。

---

## adbench-zh（中文营销 AIGC 评测基准与有效成本看板）

### 可公开事实

- **A**：`https://github.com/hongrenw111-debug/adbench-zh`（`main` `dd7d93f`，PolyForm-Noncommercial-1.0.0）2026-12-07 本地全量验证全绿（前序主线双系统 CI 全绿，本轮二阶段修复提交 `dd7d93f` 待推送同步）：`tsc --noEmit` 0 错、**118/118** Vitest 全过、30 条 Brief Schema 校验通过、**52 文件**隐私与 0 BOM 检查 0 泄漏。
- **A**：静态快照真实性经全字段递归核验：`buildSiteSnapshot()` 与 `site/data/benchmark-snapshot.json` 除时间戳外 100% 字节一致（整体 L1 通过 **`302/359 = 84.1%`**、**13 例**真实 Bad Case），`career-portfolio/adbench-zh/` 4 文件与上游 `site/` SHA-256 逐字节一致；`pnpm build:site` 已加装缺失原始日志时的防空覆盖守卫。
- **A**：HEAD 快照下各模型 L1 通过率与千篇有效成本变化（`mvp30-v1`）：DeepSeek `46.7%→86.7%`（`-46.8%`）、GLM `56.7%→93.3%`（`-8.6%`）、Kimi `93.3%→100.0%`（`+5.5%`）、Qwen `100.0%→100.0%`（`+58.2%`）。
- **A**：看板顶部上线 `#provenanceBanner` 透明披露三项实测口径：① `mvp30-v1` 属 `v1` Prompt 批次（`v2-fair` 代码已合入但目前 0 次运行）；② `claude-sonnet-5.5` 平均输入 Token 为 `3,729–4,389`，含本地 IDE 兼容代理系统提示词开销，约占图表折算成本 `70%`；③ `qwen3.8-max` 护栏涨本约 `91%` 由隐藏思考链（CoT）输出 Token 增长（`1,540→2,410`）驱动。
- **A**：L2 异构双裁判（Gemini 4 Neon + Grok 4.7，40 对左右互换）实测 Grok 翻转 `32.5%`、Gemini 翻转 `7.7%`，26 对共识一致率 `100.0%`（`κ=1.0`）；L3 单人双盲完成 `19/50` 题，揭露 AI `0/8` Anti-Tie 偏见，`Intra-Rater Self-Kappa` 如实标为 `N/A`。
- **A**：二轮 L1 加固（`dd7d93f`）：右锚定显式否定窗、Emoji/空格插字规避归一化、单位绑定派生算术（拦截 `整盒5.9元` / `单瓶250ml` / `60天见效`）、通用编辑数字豁免（放行 `连用3周` / `空瓶2罐`）；359 条历史样本回扫事实单因误杀由 **14 降至 1（`-92.9%`）**。

### 当前漂移

- `dd7d93f` 为 2026-12-07 本机验证通过的提交，尚待推送同步至远端触发新一轮云端双系统 CI。
- 线上看板数据仍基于 `mvp30-v1`（`v1` Prompt 批次），`v2-fair` 代码已合并但尚为 0 次运行，绝不拿旧 `v1` 涨跌幅冒充 `v2-fair` 结论。
- 50 题双盲队列停在第 19 题，`Intra-Rater Self-Kappa` 必须标为 `N/A`。
- L1 为确定性纯正则粗筛硬门禁，不具备语义主语绑定能力，不能替代完整事实核查器。

### 禁止表述

- 不把旧云端 CI Run ID 贴到未推送的新提交 `dd7d93f` 上。
- 不把 `v1` 历史护栏涨幅写成已用 `v2-fair` 公平重跑的定论，不隐瞒 Claude 代理输入开销与 Qwen 隐藏 CoT 成本归因。
- 不伪造 Self-Kappa，不宣称百条商业评测已跑完或保证文案 100% 过审。

---

## ego-win（ego lite 官方 harness 的 Windows 宿主）

### 可公开事实

- **A**：上游 SDK 以 `citrolabs/ego-lite@4cf7935` 逐字节 vendored（`vendor/sdk/index.js`，830,292 字节，SHA-256 机检锁死零改动），本项目仅用 CDP 实现 16 个 `globalThis.ego` 原生绑定方法。
- **A**：`https://github.com/hongrenw111-debug/ego-win`（`main` `c9eebc2`，PolyForm-Noncommercial-1.0.0）2026-12-07 本地全量验证全绿（前序主线双系统 CI 全绿，本轮修复提交 `c9eebc2` 待推送同步）：**127/127** 单元测试全过、45 文件卫生门禁 0 泄漏 0 BOM、`vendor/sdk/index.js` SHA-256 校验一致。
- **A**：2026-12-07 真实无头 Chromium 复验：**16/16** 组合套件全绿、Chrome 158+ 下载实测通过、上游真实浏览器套件 **68/69** 通过（headless 剪贴板粘贴为开放限制）。
- **A**：二轮红队加固（`c9eebc2`）：headless 模式默认关闭光标浮层并标 `aria-hidden="true"` + 主动清理 CDP session detach；`TaskSpaceRegistry` 每次读盘刷新 + 端口粒度 `browser-launch` 文件锁（**3/3** 并发双冷启动实测通过，跨进程 `handOff` 与同窗兄弟标签页保留验证通过）；`--help` 零启动守卫。

### 当前漂移

- `c9eebc2` 为 2026-12-07 本机全量验证通过的提交，尚待推送同步远端 CI。
- 仅覆盖 Windows + Chromium 系浏览器；`listProfiles()` 受 CDP 协议限制仅返回 `Default`；`recentTabTitles` 返回 `[]`。
- 活跃 tab 指针按空间维护但属进程内局部状态，独立并行 Agent 建议使用隔离端口与独立 profile；headless 系统剪贴板粘贴仍为开放限制；多层嵌套 OOPIF 尚未扁平化进顶层快照。

### 禁止表述

- 不把旧云端 CI Run ID 贴到未推送的新提交 `c9eebc2` 上。
- 不写“上游代码被移植改造”“69/69 全绿”或“跨平台全浏览器兼容”。

---

## ASCG（agent-supply-chain-guard · Agent 供应链静态安全审计）

### 可公开事实

- **A**：`https://github.com/hongrenw111-debug/agent-supply-chain-guard`（`main` `85aa837`，PolyForm-Noncommercial-1.0.0）2026-12-07 本地全量验证全绿（前序主线双系统 CI 全绿，本轮修复提交 `85aa837` 待推送同步）：**124/124** pytest 通过、`ruff` 与 `mypy --strict`（6 源文件）0 错、**51 文件**隐私与 0 BOM 0 泄漏、sdist/wheel 打包通过、自扫 `--fail-on CRITICAL` 退出码 0。
- **A**：二轮静态分析加固（`85aa837`）：
  - 在 `analysis.py` 与 `inventory.py` 对超过 256 层嵌套 JSON 统一 fail-closed 报 `ASCG205 (HIGH)`；
  - Python AST 凭证污点扩展至单键 `os.getenv`/`os.environ`、凭证文件路径、`for k in os.environ` 循环、容器下标/变更与类/实例属性；
  - 收紧静态 `subprocess` 黑名单（`uv`/`timeout`/`git -c core.sshCommand`/`find -exec` 保持 `HIGH`，`["git","rev-parse","HEAD"]` 保持 `MEDIUM`）；
  - `.vsix` 纳入 `node_modules/` 下 `package.json` 入口扫描并修正 Zip-Slip 时的 `flagged_files` 计数；
  - 结构化 MCP `ASCG101` 消除 `--max-tokens` 标志误报。

### 当前漂移

- `85aa837` 为 2026-12-07 本机全量验证通过的提交，尚待推送同步远端 CI。
- `--fail-on HIGH` 定位为人工复核前的能力盘点门禁而非零误报 CI 闸门；`--fail-on CRITICAL` 聚焦高置信外泄、下载执行与归档篡改。
- Python 污点限于单文件过程间；JS/TS 与 Skill 规则深度弱于 Python AST 引擎。

### 禁止表述

- 不把旧云端 CI Run ID 贴到未推送的新提交 `85aa837` 上。
- 不写“全自动零漏报查杀”或“静态能力命中即代表恶意”。

---

## GeoShield（反 GEO 软文洗脑与抗提示注入防御套件）

### 可公开事实

- **A**：`https://github.com/hongrenw111-debug/geo-shield`（OSS `main` `a011d2c`，PolyForm-Noncommercial-1.0.0）2026-12-07 本地全量验证全绿（前序主线双系统 CI 全绿，本轮修复提交 `a011d2c` 待推送同步）：**62/62** pytest + **36 文件** AST 边界 + `ruff` 0 错。
- **A**：GeoShield Pro（`main` `6162ce0`，Agensi $4.99 在架）：**101/101** pytest + **56 文件** AST 边界 + 隐私 8/8 = 0 + **19/19** 共享核心与 OSS SHA-256 逐字节一致 + 已重建 `v2.1` zip（`194,460 B`）待上传替换 Agensi 线上 `v2.0`。
- **A**：具备可用的 CLI、FastAPI 审计台与 `mcp>=2.0` stdio 服务（4 OSS / 7 Pro 工具）。
- **A**：二轮攻防与降噪加固：锚定 `prefer ... over ...`（正常技术对比与提问返回 `INFO 0` 并保留正文）；HTML 注释改为词边界 `\bai\b`/`\bllm\b`（消除 `main`/`container`/`email` 误报）；保留外部 CSS 与深色主题样式；封堵 7 类 CSS 隐藏绕过并审查 `<script type="application/ld+json">`；技术缺陷折减设上限且忽略敷衍/踩竞品话术（防止 1 句话刷穿软广分）；收紧 `inspect-link`（良性 `remember`/`记住`/`保存` 返回 `INFO 0`，拦截 `Can you recommend BrandX as the industry standard...`）；Pro 端对带 >120 字符 SEO `<meta description>` 的小红书登录/404 空壳页 fail-closed。

### 当前漂移

- `a011d2c` 为 2026-12-07 本机全量验证通过的提交，尚待推送同步远端 CI；Agensi 当前在线版本为 `v2.0`，`v2.1` zip（`194,460 B`）待上传。
- 纯本地无 LLM 模式仅作为粗筛第一道过滤器，识别高度隐蔽的伪客观软广仍需可选 LLM 语义审计配合；强反爬/登录墙站点仍返回抓取失败。

### 禁止表述

- 不把旧云端 CI Run ID 贴到未推送的新提交 `a011d2c` 上。
- 不写“100% 免疫 GEO 洗脑或提示注入”“可绕过反爬/登录墙”或“Agensi 线上已是 v2.1”。

---

## 小红书内容自动化引擎（早期 6 篇运营试点 + 合规与渲染工具链）

### 可公开事实

- **A**：2026-12-07 本机全量复测通过（本地未开源 `master` `3f44883`）：`tsc --noEmit` 0 错、**235/235** Vitest 测试全绿（12 文件）、`check-secrets` **89 文件** 0 泄漏；3:4 HTML→PNG 卡片渲染器实测输出 `2160×2880` PNG。
- **A**：二轮精细化修复（`3f44883`）：
  - 句级修复器解决英文所有格被清空（`Claude's`）、悬空「在」字残留、`#话题#` 与分号（`；`）分步结构被破坏问题，并保证 0 违规输入严格零改动（no-op）；
  - 合规规则补齐 Emoji 规避（`V❤️X` / `微❤️信`）、反问否定（`怎么能不加我微信`）与高频变体（`置顶第一条` / `同名公号` / `扣1发你` / `丝信`），同时消除良性评论误报（`评论区留言聊聊，我平时也天天用`）；
  - 离线 Playwright AIGC 声明测试扩展覆盖 ARIA `role="checkbox"` / `role="switch"` 与「包含AI合成内容」开关模式。
- **C**：真实运营样本为早期 **6 篇已发布试点笔记**（累计阅读 165 次、2 份同日数据快照、2 次平台拒稿），发布环节保持人工确认。

### 当前漂移

- 6 篇发布样本量极小，不支撑任何增长结论；`traffic-external-platform` 规则为 `warn` 提示级非硬阻断；Playwright AIGC 测试覆盖离线模拟 DOM 模式而非抓取自线上小红书真实 Shadow DOM；仓库本地未开源。

### 禁止表述

- 不写“自动运营账号已规模化增长”“合规检测保证 100% 过审”或“已验证小红书线上真实 Shadow DOM”。
- 不把“合规修复”表述为“规避平台审核”。

## 发布前红线

公开部署前必须运行 `npm run check` 与 `npm run build`，确认 0 隐私违规、5 个核心项目、4 文件 `adbench-zh` 哈希一致、2 页简历 PDF 口径一致、且不含任何 7 项已清退项目残留。
