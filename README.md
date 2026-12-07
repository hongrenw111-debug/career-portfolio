# 王宏仁 · 证据型作品集

面向 **AI 运营、AI 应用**岗位的证据型中文作品集。经 2026-12-07 两轮源码拆解与黑盒刁钻反例复验后，清退 7 项实验性/断链/无代码/本地耦合脚本，只保留 **5 项可复核核心作品**（其中 4 座为公开开源仓库）。

它不是项目截图组成的模板页，而是一组工程档案：每个案例都明确记录约束、关键决策、运行机制、两轮黑盒验证证据与诚实边界。

![桌面端首页预览](artifacts/preview-desktop.png)

## 当前交付

- 暖矿石纸底（`#f4f2ec`）+ 单一深松绿（`#145c46`）出版物档案风单页作品集：衬线标题、细线分区、核心实证卷宗、2×2 项目档案格与可交互的对抗边界图谱
- 集成 `adbench-zh` 纯静态评测看板（`./adbench-zh/`，与上游 `site/` 4 文件 SHA-256 逐字节一致），内置交互排行榜、帕累托象限、护栏 ROI 对比、尺子校准数据、看板顶部数据口径披露栏与 13 例真实 Bad Case 浏览器
- 面向 4 座公开开源仓库（`adbench-zh` / `ego-win` / `ASCG` / `GeoShield`）的 Adversarial Boundary Atlas，点击标签可联动打开对应项目完整档案
- 五个精简核心案例的可访问详情对话框（AI 运营与评测风控向：`adbench-zh` / `GeoShield` / 小红书内容引擎；Agent 与底层工程向：`ego-win` / `ASCG`）
- 截至 `2026-12-07` 的 4 座公开开源仓库最新验证快照（`118` / `127` / `124` / `62 / 101`）
- Capability × Evidence 能力矩阵与三栏证据账本（`已经验证` / `正在持续完善` / `公开边界`）
- 首屏、结尾与页脚均可下载 2 页 A4 PDF 简历（`2026-12-07` 精简 5 项实证版，与页面口径 100% 一致）
- 零第三方运行依赖的静态服务器（兼容 `/adbench-zh/` 目录访问与路径穿越防御）
- 内容完整性、敏感信息、过时文案与可访问性自动检查

## 本地运行

需要 Node.js 20 或更高版本。

```powershell
npm run dev
```

访问 `http://127.0.0.1:4173`。

## 质量检查

```powershell
npm run check
npm run build
```

检查内容包括：

- 5 个核心项目的数据完整性与唯一 slug，以及 `./adbench-zh/`（含 `./adbench-zh/data/benchmark-snapshot.json`）本地看板入口存在性
- 每个案例是否都有对应的 `docs/case-studies/<slug>.md` 深度文档，且无多余遗留案例文件
- 严禁已淘汰的 7 个旧项目（含 `Provider Guard` / `agentgate`）回流，严禁过时状态栏旧标题残留
- 公开资源与全部文档中是否出现本地绝对路径、疑似密钥、Cookie、私有端口/工具名或占位文案
- 键盘跳转、对话框标签、`reduced-motion` 和移动端样式是否存在

## 简历 PDF

`assets/wang-hongren-resume.pdf` 由 [`docs/resume-source.html`](docs/resume-source.html) 通过独立临时 `--user-data-dir` 的 Chrome Headless 渲染并核验 SHA-256、页数（严格 2 页）与正文关键词；数字口径与 `data/portfolio.json` 保持 100% 一致。

## 内容事实源（2026-12-07 二轮实测）

| 项目 | 当前依据 | 公开状态与边界 |
|---|---|---|
| adbench-zh 评测基准 | 30 条对抗 Brief、359/360 真实采样（整体 L1 `302/359 = 84.1%`，13 例 Bad Case，`buildSiteSnapshot()` 字节一致），L2 40 对双裁判互换（Grok 32.5% / Gemini 7.7%，共识 26 对 κ=1.0），L3 19/50 盲测（AI 0/8 Anti-Tie，Self-κ 标 N/A）；二轮加固右锚定否定窗、Emoji/空格规避、单位绑定算术（拦 `整盒5.9元`/`单瓶250ml`/`60天见效`、放 `连用3周`/`空瓶2罐`，事实误杀 14→1 -92.9%）、`build:site` 防空覆盖守卫与看板顶部数据口径披露栏；**118/118** Vitest + `tsc` 0 错 + 52 文件 0 泄漏 | 公开开源（PolyForm-Noncommercial-1.0.0，`hongrenw111-debug/adbench-zh`，`main` `dd7d93f`）；2026-12-07 云端双系统 CI `#47760543017` + GitHub Pages `#47760542912` 全绿；独立 Pages 与 `./adbench-zh/` 在线；明确披露 `v1` 批次（`v2-fair` 0 次运行）、Claude 本地代理输入开销（~70%）与 Qwen 隐藏 CoT 输出涨本（+58.2% 中 ~91%） |
| ego-win Windows 宿主 | 830,292B 上游 SDK 逐字节 vendored 且 SHA-256 锁死零改动；CDP 补齐 16 项原生绑定；二轮加固无头默认关光标浮层/`aria-hidden`/CDP detach、磁盘实时 `TaskSpaceRegistry`、端口粒度 `browser-launch` 锁（3/3 双冷启动、跨进程 `handOff` 与兄弟 tab 保留）、`--help` 零启动守卫；**127/127** 单测、**16/16** 真无头 Chromium 组合套、Chrome 158+ 下载通过、上游 68/69（headless 剪贴板粘贴开放限制）、45 文件 0 泄漏 | 公开开源（PolyForm-Noncommercial-1.0.0，`hongrenw111-debug/ego-win`，`main` `c9eebc2`）；2026-12-07 云端双系统 CI `#47760542611` 全绿；仅覆盖 Windows + Chromium，`listProfiles()` 返回 `Default`，`recentTabTitles` 为 `[]`，多层嵌套 OOPIF 尚未扁平化 |
| ASCG 供应链静态审计 | 二轮加固 >256 层 JSON 嵌套跨 `analysis.py`/`inventory.py` 统一 fail-closed（`ASCG205 HIGH`）、Python AST 凭证污点扩展（单键 `os.getenv`/`os.environ`、凭证路径、`for k in os.environ`、容器下标/变更、类/实例属性）、收紧静态 `subprocess` 黑名单（`uv`/`timeout`/`git -c core.sshCommand`/`find -exec` 保持 HIGH，`["git","rev-parse","HEAD"]` 降 MEDIUM）、`.vsix` `package.json` 入口指向的 `node_modules` 代码扫描与 Zip-Slip 计数修正、结构化 MCP `ASCG101` 消除 `--max-tokens` 误报；**124/124** pytest + `ruff` + `mypy --strict` 6 源文件 0 错 + 51 文件 0 泄漏 + sdist/wheel 构建 + 自扫 `--fail-on CRITICAL` 退出 0 | 公开开源（PolyForm-Noncommercial-1.0.0，`hongrenw111-debug/agent-supply-chain-guard`，`main` `85aa837`）；2026-12-07 云端双系统 CI `#47760542975` + `agent-asset-security` `#47760542938` 全绿；`--fail-on HIGH` 定位人工预筛能力盘点，单文件 Python 污点，静态命中不等于恶意定性 |
| GeoShield 防洗脑套件 | 无环 Deep Module + AST 边界（OSS 36 / Pro 56 文件），CLI + FastAPI + `mcp>=2.0` stdio（4 OSS / 7 Pro 工具）；二轮加固锚定 `prefer ... over ...`（正常对比与提问 `INFO 0` 保留正文）、HTML 注释词边界 `\bai\b`/`\bllm\b` 消除 `main`/`container`/`email` 误报、保护外部 CSS/深色主题、封堵 7 类 CSS 隐藏绕过与 JSON-LD 检查、有界技术缺陷折减防 1 句刷分归零、收紧 `inspect-link`（放行良性 `remember`/`记住`/`保存`）与 Pro 小红书 >120 字符 SEO 登录/404 空壳 fail-closed；OSS **62/62** / Pro **101/101**、19/19 共享核 SHA-256 一致、v2.1 zip `194,460 B` 已打包 | 公开开源（PolyForm 非商业许可，`hongrenw111-debug/geo-shield`，OSS `main` `a011d2c` / Pro `main` `6162ce0`）；2026-12-07 云端双系统 CI `#47760543350` 全绿；纯本地模式定位第一道粗筛过滤器，Agensi 线上为 `v2.0`，`v2.1` zip 待上传替换 Agensi 线上 `v2.0` |
| 小红书内容引擎 | 早期 **6 篇已发布运营试点**（累计阅读 165、2 份同日快照、2 次平台拒稿）+ 3:4 HTML→PNG 卡片渲染器（实测输出 `2160×2880` PNG）+ 发布前合规 CLI & 安全句级修复器；二轮修复 `Claude's` 所有格误删、悬空「在」、`#话题#`/分号步骤保真与 0 违规零改动纯度，补齐 `V❤️X`/`微❤️信`/`怎么能不加我微信`/`置顶第一条`/`同名公号`/`扣1发你`/`丝信` 拦截并消除良性评论误报，离线 Playwright 补齐 ARIA `checkbox`/`switch` 与「包含AI合成内容」开关回归；`tsc` 0 错、**235/235** Vitest（12 文件）、89 文件 0 泄漏 | 本地未开源（`master` `3f44883`）；2026-12-07 本机全量复测通过；仅 6 篇小样本试点绝不做增长宣称，`traffic-external-platform` 为 `warn` 非阻断，Playwright AIGC 测试覆盖离线模拟 DOM |

详细边界与 7 项清退记录见 [`docs/EVIDENCE_REGISTER.md`](docs/EVIDENCE_REGISTER.md)。
