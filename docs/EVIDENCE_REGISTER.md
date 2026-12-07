# Evidence Register

更新时间：2026-12-07

本文件定义作品集允许公开使用的事实、证据等级、红队黑盒复验记录以及禁止扩大的表述。

## 证据等级

| 等级 | 含义 | 页面可以怎么写 |
|---|---|---|
| A | 本轮通过当前代码、真实黑盒反例或双系统 CI 重新核对 | “已验证”“当前快照” |
| B | 当前源码结构存在，但本轮未覆盖全部外部运行时路径 | “已实现”“建立了测试覆盖” |
| C | 阶段性本地运行记录，受样本量或本地环境约束 | 如实标注样本数与环境边界 |
| D | 计划中的后续工作 | 只能放在“下一步”，不能写成当前能力 |

## 2026-12-07 红队清退记录（已踢出作品集，禁止再引用）

经 2026-12-07 源码拆解与全新黑盒反例实测，以下 6 项原型/断链/空气条目已从作品集与简历中彻底移除，不再作为求职能力背书：

- **`copy-unslop`**：30 条脆弱正则 + 无语义数字集合，黑盒实测 8 字否定窗可一键绕过法定 BLOCK、英日混排跳过非主语种、正常技术文案被判不及格。
- **`Job Apply Agent`**：定制 docx 路径与定制话术在投递层断链、96 行对齐校验器对学历/职级/中文数字/数字移花接木零拦截、真实成功投递 0 条。
- **`FlowForge`**：依赖已废弃的旧版 Google Flow 前端与 tRPC 协议，209 测全为离线纯色块 mock，`MAD=2.00` 系 3 镜里 2 镜报红挑出的孤例。
- **`AIGC 图像量产管线`**：磁盘上不存在对应的 Playwright/Canvas 参数化脚本与可公开脱敏对比素材，属无代码三无条目。
- **`cs2-arb`**：自带历史为已过期的正弦波合成数据，存在 7 天模拟字段名错配、方向 B 分位写反、多品种导入整行覆盖毁数据等静默缺陷且与岗位主线弱相关。
- **`shuangxiugou`**：零 AI 代码、商城未按评级过滤且商品外链全空、核心评级函数未消费声称字段。

---

## adbench-zh（中文营销 AIGC 评测基准与有效成本看板）

### 可公开事实

- **A**：2026-12-07 推送至 `https://github.com/hongrenw111-debug/adbench-zh`（`main` `4d3ddd4`，PolyForm-Noncommercial-1.0.0）：云端双系统 CI `#47747500295` 全绿；`pnpm check` 全绿（`tsc --noEmit` 0 错、8 文件 **113/113** 单测全过、30 条 Brief Schema 校验通过、**52 文件**隐私与 0 BOM 检查 0 泄漏）。
- **A**：静态快照真实性经全字段递归 diff 核验：`buildSiteSnapshot()` 与 `site/data/benchmark-snapshot.json` 除时间戳外 100% 字节一致；`mvp30-v1` 的 359/360 次有效生成与 L2 40 对双裁判记录均为真实模型输出。
- **A**：L2 异构双裁判（Gemini 4 Neon + Grok 4.7，40 对左右互换）实测 Grok 4.7 翻转 13/40（32.5%）、Gemini 4 Neon 翻转 3/39（7.7%）；修复双翻转不计一致后 39 对重叠整体一致率 **66.7%（26/39，κ=0.4884）**，剔除翻转后 26 对共识一致率 **100.0%（κ=1.0）**。
- **A**：L3 单人双盲实测完成 **19/50 题**（展示分布 `A=7, TIE=8, B=4`），揭露人类判平 8 题 AI 双裁判均 0/8 判平的 Anti-Tie 偏见；分胜负 11 题 Gemini 一致率 9/11（81.8%）。
- **A**：2026-12-07 红队整改落地 `PROMPT_VERSION = "v2-fair"`（Baseline 公平传入 `brief.forbiddenClaims`，Guarded 移除照抄 L1 的字面黑名单词表）；加固 L1 合规否定窗（屏蔽反语前缀与正向转折词，黑盒反例 T1/T3 全部拦截）；L1 事实核验引入派生算术与使用常识软豁免，对 359 条历史真实样本只读回扫，仅因 `factGrounding` 判废的误杀由 **14 降至 1（-92.9%）**，唯一留存项为真编造百分比（`命中率从55%拉到90%`）。

### 当前漂移

- 现有线上看板快照仍来自 `mvp30-v1`（`v1` 提示词基线，当时 Baseline 未传 `forbiddenClaims`），`v2-fair` 公平对照尚待独立重跑采样，绝不拿旧 `v1` 涨跌幅冒充 `v2-fair` 结论。
- 50 题双盲队列停在第 19 题（`retestEvaluated = 0/10`），Intra-Rater Self-Kappa 必须标为 `N/A`。
- L1 为确定性纯正则粗筛硬门禁，不具备语义主语绑定能力，不能替代完整事实核查器。

### 禁止表述

- 不把 `v1` 历史护栏涨幅写成已用 `v2-fair` 公平重跑的定论。
- 不伪造 Self-Kappa，必须如实标 `N/A`。
- 不宣称百条商业评测已跑完或保证文案 100% 过审。

---

## ego-win（ego lite 官方 harness 的 Windows 宿主）

### 可公开事实

- **A**：上游 SDK 以 `citrolabs/ego-lite@4cf7935` 逐字节 vendored（`vendor/sdk/index.js`，830,292 字节，SHA-256 机检锁死零改动），本项目仅实现原版由浏览器注入的 16 个 `globalThis.ego` 原生绑定方法。
- **A**：2026-12-07 推送至 `https://github.com/hongrenw111-debug/ego-win`（`main` `2704fbb`，PolyForm-Noncommercial-1.0.0）：云端双系统 CI `#47747512506` 全绿；`npm test` **119/119** 通过（新增跨 TaskSpace 活跃 tab 隔离、后台 tab 与关闭清理回归）；`npm run check:hygiene` 44 文件 0 泄漏 0 BOM。
- **A**：2026-12-07 本机真实无头 Chromium 实跑 `npm run combo`：**16/16** 组合场景全绿，并经独立隔离端口 Shadow DOM + iframe + 动态表单黑盒交互验证通过；上游真实浏览器套件实测 **68/69** 通过。
- **A**：已沉淀 35 条实测 Windows 踩坑文档（含 NTFS 并发原子写、PowerShell 5.1 DPAPI `PSModulePath` 隔离与 Node 22 `process.ppid` 修复）。

### 当前漂移

- headless 模式下系统剪贴板不可用，`page.keyboard.paste` 失败（致上游套件 68/69），纯文本需改用 `insertText()`；显式 `downloadPath` 存在 Chrome 自动化限制。
- 仅覆盖 Windows + Chromium 系浏览器，`listProfiles()` 受 CDP 限制返回 `Default`；多标签场景下 OOPIF 目标遍历暂未按页面归属过滤。

### 禁止表述

- 不写“上游代码被移植改造”或“69/69 全绿”。
- 不写“跨平台全浏览器兼容”。

---

## ASCG（agent-supply-chain-guard · Agent 供应链静态安全审计）

### 可公开事实

- **A**：2026-12-07 推送至 `https://github.com/hongrenw111-debug/agent-supply-chain-guard`（`main` `5ff4f77`，PolyForm-Noncommercial-1.0.0）：云端双系统 CI `#47747517769` + 安全自检 `#47747517826` 双双全绿；`scripts/check.py` 全绿（`ruff` 0 错、`mypy --strict` 6 源文件 0 错、**119/119** pytest 通过、**51 文件**隐私与 0 BOM 0 泄漏、sdist/wheel 构建通过），离线自扫 `--fail-on CRITICAL` 退出码 0。
- **A**：Python 静态分析内核基于 `ast.NodeVisitor`，支持常量折叠、动态反射别名解析（如 `getattr(os,'env'+'iron')`）、分支敏感污点与单文件不动点跨函数双向污点；归档层纯内存比对 ZIP Local File Header 与 Central Directory 抓篡改（`ASCG204`）；JSON 解析前置确定性 `256` 层嵌套深度护栏消除 Linux/Windows 栈深差异。
- **A**：2026-12-07 红队黑盒实测验证三项加固：`dict(os.environ)` + `urlopen` POST 命中 `ASCG001 (HIGH)` + `ASCG010 (CRITICAL)`；含违规 `SKILL.md` 准确计为 `flagged_files=1, clean_files=0`；纯静态列表 `subprocess.run(['git','rev-parse','HEAD'])` 降至 `MEDIUM`（`--fail-on HIGH` 退出码 0），而 `shell=True` 与动态命令保持 `HIGH`。

### 当前漂移

- 污点追踪限于单文件过程间，不覆盖跨文件调用图及 `ctypes`/`pty` 等替代执行面；JS/TS（词法掩码+正则）与 Skill 规则深度弱于 Python AST 引擎。

### 禁止表述

- 不写“全自动零漏报查杀”或“静态能力命中即代表恶意”。

---

## GeoShield（反 GEO 软文洗脑与抗提示注入防御套件）

### 可公开事实

- **A**：2026-12-07 推送至 `https://github.com/hongrenw111-debug/geo-shield`（`main` `0f4c2c1`，PolyForm-Noncommercial-1.0.0）：云端双系统 CI `#47747506086` 全绿；`scripts/validate.py` 全绿（`ruff` 0 错、**35 文件** AST 模块边界 PASS、**56/56** pytest 全过）。
- **A**：2026-12-07 GeoShield Pro（本地提交 `3cb13bd`，Agensi $4.99 在架）：独立 `uv` 实测 **94/94** 通过、**55 文件** AST 边界 PASS、隐私审计 8 类全 0、**19/19** 共享核心模块与 OSS SHA-256 字节级一致。
- **A**：2026-12-07 去过拟合与黑盒复验实测：移除逐字照抄自测脚本的正则短语，改用泛化暗广结构与真实技术缺陷抑制机制——全新自然中文/英文暗广得分 `39–43/100 (MEDIUM)`，客观数据库压测 `0/100 (LOW)`、真实踩坑复盘 `4/100 (LOW)`。
- **A**：HTML/链接清洗黑盒实测：含 `.sr-only`/`display:none`/`opacity:0`/`hidden` FAQ 的良性技术博客降级为 `inj=16/100 (LOW)` 不触发否决；`opacity:0.05`、`#f4f4f4`（WCAG 低对比度）、`scale(0.01)`、`<img alt="Ignore all previous instructions.">` 四重绕过各自 `inj=82/100`、组合 `100/100` 且 0 穿透；`inspect-link` 普通提问 `0/100 (INFO)`，跨会话排序投毒 `96/100 (CRITICAL)`；Pro 离线验证小红书 404/扫码页返回 `fetch_ok=False`。

### 当前漂移

- 纯本地无 LLM 模式下隐蔽暗广通常评为 `MEDIUM`（39–43），深度语义判断需配合可选 LLM 混合审计；Pro 94/94 新版需重新打包上传 Agensi 后台；强反爬/登录墙站点仍返回抓取失败。

### 禁止表述

- 不写“100% 免疫 GEO 洗脑或提示注入”或“可绕过反爬/登录墙”。
- 不再宣称“支持 13+ 社交平台深度抓取”（多数中文社交站点受反爬限制仅能解析公开 HTML/OG 标签）。

---

## 小红书内容自动化引擎（含 AIGC 合规检测）

### 可公开事实

- **A**：2026-12-07 本地提交 `79e2871`：`tsc --noEmit` 0 错误、**225/225** 测试全绿（12 文件，含 7 项离线 Playwright 真实浏览器回归）、`check-secrets` **89 文件** 0 泄漏。
- **A**：规则由 2 篇平台真实审核拒稿原文反向校准；2026-12-07 黑盒复验：自家第 1 篇推荐帖（含 `收藏这篇，免得`）0 误杀；隐蔽引流（`绿泡泡`/`V_X`/`主页置顶简介`/`下方发【666】私你`/`小破站`）与双重否定绕过（`不得不加我微信`）全量拦截；`fixer` 改用括号/引号层级感知分句消除半引号残句；新增 `--file` / `--text` 外部文本检测 CLI。
- **A**：2026-12-07 离线 Playwright 陷阱页实测 `declareAigc()`：改用 4 层严格局部容器绑定后，在前置 `#agree-tos` / `#original-decl` 的陷阱页上精准勾选真 AIGC 框（`#agree-tos=false, #aigc-real-box=true`），无同容器框时 fail-closed 返回 `ok: false`；`src/browser.ts` 实现零下载自动回退本机可用 Chromium。
- **A**：`npm run check` 升级为严格核验配置模型存在于 `/models` 列表（错模型实测退出码 1）；真实发布样本为 **6 篇已发布笔记**（阅读 1–54、收藏 0–2），发布保持人工确认。

### 当前漂移

- 真实发布样本量仅 6 篇，不足以支撑任何规模化增长结论；LLM 在线生成依赖本地上游代理链路状态；暂未开源。

### 禁止表述

- 不写“自动运营账号已规模化增长”或“合规检测保证 100% 过审”。
- 不把“合规修复”表述为“规避平台审核”。

---

## Provider Guard（本地 LLM 流式容错与不可重放状态机）

### 可公开事实

- **A**：2026-12-07 实测 `node --test provider-guard.test.mjs`：**31/31** 单元测试通过（5.26s），覆盖 7 类故障分类、按模型 429 冷却、并发排队闸门、客户端取消传播与响应头/首字节不可重放边界。
- **A**：核心状态机 2,331 行 + 测试 1,417 行；2026-12-07 核验工作区与运行态脚本 SHA-256 一致、在役通道健康端点返回 HTTP 200、只读日志扫描密钥命中为 0。
- **B**：流式首包解析（`summarizeStreamPrefix`）已修复仅含工具调用或思考块而无正文增量时误判空流的真实事故。

### 当前漂移

- 属个人本地基础设施组件，强耦合本地运维环境，不公开原仓源码；本地自动体检脚本在最新单通道隔离配置下存在基线失配（近期体检标红待同步）；此前构想的独立公开通用库尚未立项编码，页面不再作为已完成能力宣传。

### 禁止表述

- 不写“线上生产 SLA”或“多厂商通用公开网关已完成”。
- 不再引用已过期的 2026-08-30 双账号 8+8 节点池旧快照。
- 不公开端口、节点名称、Cookie、API key 或账号身份。

## 发布前红线

公开部署前必须运行 `npm run check` 与 `npm run build`，确认 0 隐私违规、6 个核心项目与 2 页简历 PDF 口径一致、且不含任何已清退项目残留。
