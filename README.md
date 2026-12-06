# 王宏仁 · 证据型作品集

面向 **AI 运营、AI 应用**岗位的证据型中文作品集，同时保留 AI 平台与可靠性工程方向的完整档案。

它不是项目截图组成的模板页，而是一组工程档案：每个案例都明确记录约束、关键决策、运行机制、验证证据和仍未完成的公开化工作。

![桌面端首页预览](artifacts/preview-desktop.png)

## 当前交付

- 暖矿石纸底（`#f4f2ec`）+ 单一深松绿（`#145c46`）出版物档案风单页作品集：衬线标题、细线分区、核心实证卷宗与可交互的故障处置轨迹
- 集成 `adbench-zh` 纯静态评测看板（`./adbench-zh/`），内置交互排行榜、帕累托象限、护栏 ROI 对比、尺子校准数据与 14 例真实 Bad Case 浏览器
- 可切换网络、配额、模型与后端故障的 Failure Atlas（明确「响应头或首个响应字节发出后禁止重放」边界）
- 十个案例的可访问详情对话框（AI 运营与开源质检向：`copy-unslop` / `adbench-zh` / `GeoShield` / 小红书内容引擎 / FlowForge / Job Apply Agent / AIGC 量产管线；工程向：Provider Guard / ego-win / cs2-arb）
- 截至 `2026-12-05` 的实测验证快照（逐项标明测试日期与来源）
- Capability × Evidence 能力矩阵
- 已验证 / 正在作品集化 / 公开边界证据账本
- 可复制的面试摘要与个人简介
- 首屏、结尾与页脚均可下载 PDF 简历（2 页，`2026-12-05` 版，与页面 10 个项目口径一致）
- Open Graph 分享卡（1200×630）、深松绿「宏」字印章 Favicon 与 canonical 元数据
- 零第三方运行依赖的静态服务器（兼容 `/adbench-zh/` 目录访问与路径穿越防御）
- 内容完整性、敏感信息与可访问性自动检查

## 本地运行

需要 Node.js 20 或更高版本。

```powershell
npm run dev
```

然后访问：

```text
http://127.0.0.1:4173
```

使用其他端口：

```powershell
$env:PORT = "4300"
npm run dev
```

## 质量检查

```powershell
npm run check
npm run build
```

检查内容包括：

- 十个项目的数据完整性与唯一 slug，以及 `./adbench-zh/` 等本地看板入口存在性
- 每个案例是否都有对应的 `docs/case-studies/<slug>.md` 深度文档
- HTML 本地资源是否存在
- 公开资源中是否出现本地绝对路径、疑似密钥、Cookie 或占位文案
- CS2 项目是否明确保持模拟语义、`adbench-zh` 是否保留 19/50 与 `N/A` 诚实边界
- 键盘跳转、对话框标签、`reduced-motion` 和移动端样式是否存在

## 简历 PDF

`assets/wang-hongren-resume.pdf`（2 页）由 [`docs/resume-source.html`](docs/resume-source.html) 渲染，改完 HTML 后在仓库根目录运行：

```powershell
$htmlUri = ([System.Uri](Resolve-Path 'docs\resume-source.html').Path).AbsoluteUri
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu `
  --no-pdf-header-footer --print-to-pdf="assets\wang-hongren-resume.pdf" $htmlUri
```

数字口径必须与 `data/portfolio.json` 保持一致；页面与简历的测试数字都标注实测日期。

## 内容事实源

| 项目 | 当前依据 | 公开状态 |
|---|---|---|
| copy-unslop 三语商业文案质检 | 零运行时依赖、0-LLM 覆盖中美日法规与币种隔离事实白名单、36 样本三语基准（P/R/F1/Locale 100%、FPR 0%、p50 0.059ms）、40 项编译产物测试、零依赖 ESM 变异测试 118/122（4 等价 / 100% 有效击杀 / 0 存活）、10,000 次 Fuzz 0 崩溃 + 28/28 ReDoS ≤ 25.26ms、97 文件 0 BOM 0 泄漏与 26 文件 3 宿主沙箱 Agensi 包（2026-12-05） | 公开开源（GNU AGPL-3.0 + 商业双许可，`hongrenw111-debug/copy-unslop`）；`main` `f26f425` 云端 CI `#47505255576` 4/4 全绿、Pages `#47505255611` HTTP 200；已通过安全审核正式上架 Agensi（免费 v1.0.0 live，`ai-copy-humanizer-tri-market-ad-law-checker`）；尚未发 npm |
| adbench-zh 评测基准 | 30 条对抗 Brief、359/360 真实采样、L1 v3 校准（零回归）、L2 40 对位置互换（修复互翻计入：66.7%→100% 共识）、19/50 盲测（Self-κ 标 N/A）、110/110 单测、102/102（100%）变异测试全杀、5,000 次 Fuzz 0 崩溃 + 23/23 ReDoS ≤ 22.77ms + 13/13 语义健全性探针与 52 文件 0 泄漏 0 BOM（2026-12-05） | 公开开源（PolyForm-Noncommercial-1.0.0，`hongrenw111-debug/adbench-zh`，`main` `eb4e456`）；云端 CI `#47508845540` 4/4 全绿（Ubuntu+Windows Node 22/24）；独立 GitHub Pages `#47508845568`（`hongrenw111-debug.github.io/adbench-zh/`）HTTP 200，并同步集成于 `./adbench-zh/` |
| GeoShield 防洗脑套件 | Deep Module 无环架构、OSS 46/46 离线测试 + `ruff` 0 错 + 34 文件 AST 边界 PASS（已推 `main` `de4fbc2` 配双系统 CI）；Pro v2.1 独立 `uv` 83/83 + 54 文件 AST 边界 + 19/19 共享文件 SHA-256 一致 + 6 模块 AST 变异 100.00% 有效击杀 + 5,000 次 Fuzz 0 失败（2,000 XML/SVG、4,250 XSS 断言）+ CJK 矩阵 >5,600x / 链接正则 >1,800x 提速，zip 已备齐待后台上传更新（2026-12-05） | 公开开源（PolyForm 非商业许可，商用需授权，`hongrenw111-debug/geo-shield`）；Pro 版于 Agensi $4.99 在架 |
| 小红书内容引擎 | 当前源码、201 测试全绿（2026-12-05 实测，较 10-22 新增 26 项）、17 条 0-LLM 合规闸门、离线 HTML Diff（`--html`）、只读演示模式（`serve --demo`）与 88 文件密钥 0 泄漏 | 未开源；流水线就绪，半自动人工确认发布，采集样本 6 篇 |
| FlowForge AI 导演 | GitHub 公开开源仓库、GitHub Actions CI 209 测试通过（最后成功运行 2026-09-01） | 公开开源（MIT）；仓库自 2026-09-01 后无提交 |
| Job Apply Agent | 当前源码、4 份 ADR、2026-12-05 `npm test` 184/184 实测（较 10-22 的 159 新增 25 项，含三平台适配层与 SQLite 控制台加固） | 本地运行 · 未开源；三平台真机选择器校准中 |
| ego-win | 上游 SDK 逐字节 vendored、洁净脱敏单提交公开于 `hongrenw111-debug/ego-win`（`main` `0bfbd10`）、云端 CI `#47509480126` 4/4 全绿（Ubuntu+Windows Node 22/24，含 DPAPI PowerShell 5.1 `PSModulePath` 隔离与 Node 22 `process.ppid` 修复）、117/117 单测、16/16 真实浏览器组合套、上游 68/69、35 条 Windows 踩坑与 44 文件 0 BOM 卫生门禁（2026-12-05） | 公开开源（PolyForm-Noncommercial-1.0.0，`hongrenw111-debug/ego-win`）；headless 剪贴板粘贴为已知限制，仅覆盖 Windows + Chromium 系 |
| AIGC 量产管线 | 当前工作流配置、产出资产与一致性方案记录 | 个人工作流 · 未开源；日用交付中 |
| Provider Guard / AgentGate | 当前源码、2026-08-30 只读运行验证（8+8 节点池、响应头/首字节不可重放边界） | 本地运行 · 未开源（通用公开版本重构准备） |
| cs2-arb | 当前源码、285 项离线测试全绿（2026-12-05，较 10-22 +27 项，含整数 FeeModel、冷却前视隔离、零依赖 HTML 看板与 80 文件隐私 0 泄漏）、3 份 ADR | 决策辅助 · 未开源；不做自动交易 |

详细边界见 [`docs/EVIDENCE_REGISTER.md`](docs/EVIDENCE_REGISTER.md)。

## 目录

```text
career-portfolio/
├─ index.html
├─ styles.css
├─ app.js
├─ PRODUCT.md
├─ adbench-zh/
│  ├─ index.html
│  ├─ styles.css
│  ├─ app.js
│  └─ data/benchmark-snapshot.json
├─ assets/
│  ├─ favicon.svg
│  ├─ og-cover.png
│  └─ wang-hongren-resume.pdf
├─ archive/
│  ├─ visual-v1-2026-08-30/
│  ├─ visual-v2-blueprint-2026-08-30/
│  └─ visual-v3-industrial-2026-09-06/
├─ data/
│  └─ portfolio.json
├─ docs/
│  ├─ EVIDENCE_REGISTER.md
│  ├─ PORTFOLIO_ROADMAP.md
│  ├─ RESUME_BULLETS.md
│  ├─ resume-source.html
│  └─ case-studies/
├─ scripts/
│  ├─ build.mjs
│  ├─ serve.mjs
│  └─ validate.mjs
└─ tests/
   └─ portfolio.test.mjs
```

## 设计原则

1. **出版物档案质感**：暖矿石纸底（`#f4f2ec`）、亚麻卡片底（`#eae6db`）、单一深松绿强调（`#145c46`）、等宽数字与清晰留白；用边框、字重和版面节奏建立阅读秩序。
2. **一屏一个主角**：首屏聚焦主旨与右侧双焦点实证卷宗，方法区聚焦可交互的 Failure Atlas，其余区域保持信息克制。
3. **事实优先**：已实测事实、样本量局限与规划中能力分开呈现，不掩盖 `N/A` 与未验证边界。
4. **故障优先**：项目文案重点说明失败分类、恢复路径和不可重放边界。
5. **不伪装生产**：本地运行与未开源项目明示状态，历史 CI 记录标明具体日期。
6. **不暴露隐私**：公开资源不包含账号、Cookie、API key、网关路由前缀、真实节点或本地绝对路径。
7. **无框架依赖**：原生 HTML/CSS/JavaScript 构建，打包输出 `dist/`，兼容 GitHub Pages 零构建运行或直接托管。

历史视觉版已保存在归档目录：

- [`archive/visual-v1-2026-08-30`](archive/visual-v1-2026-08-30/)：初始编辑式方案
- [`archive/visual-v2-blueprint-2026-08-30`](archive/visual-v2-blueprint-2026-08-30/)：蓝图技术方案
- [`archive/visual-v3-industrial-2026-09-06`](archive/visual-v3-industrial-2026-09-06/)：工业诊断仪器方案

## 下一阶段

1. 将 `AgentGate` 抽离脱敏为独立通用公开仓，并推进 `copy-unslop` npm 官方发包与 `GeoShield Pro` v2.1 Agensi 后台更新。
2. 扩充 `adbench-zh` 商业 Brief 至百条级，并完成完整 50 题双盲标注以测出有效 Self-Kappa。
3. 真机校准 `Job Apply Agent` 三平台选择器并完成小批次验证。
4. 为核心项目各录制 60–90 秒端到端演示并补充合规纯函数闸门、Provider 故障恢复工程笔记。
