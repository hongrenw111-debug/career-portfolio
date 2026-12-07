# 王宏仁 · 证据型作品集

面向 **AI 运营、AI 应用**岗位的证据型中文作品集，经 2026-12-07 全量源码拆解与黑盒刁钻反例复验后，清退 6 个实验性/断链/无代码原型，只保留 **6 项可复核核心作品**（其中 4 座公开开源仓库均配齐双系统 CI）。

它不是项目截图组成的模板页，而是一组工程档案：每个案例都明确记录约束、关键决策、运行机制、黑盒验证证据与诚实边界。

![桌面端首页预览](artifacts/preview-desktop.png)

## 当前交付

- 暖矿石纸底（`#f4f2ec`）+ 单一深松绿（`#145c46`）出版物档案风单页作品集：衬线标题、细线分区、核心实证卷宗与可交互的故障处置轨迹
- 集成 `adbench-zh` 纯静态评测看板（`./adbench-zh/`），内置交互排行榜、帕累托象限、护栏 ROI 对比、尺子校准数据与 14 例真实 Bad Case 浏览器
- 可切换网络、配额、模型与后端故障的 Failure Atlas（明确「响应头或首个响应字节发出后禁止重放」边界）
- 六个精简核心案例的可访问详情对话框（AI 运营与评测风控向：`adbench-zh` / `GeoShield` / 小红书内容引擎；Agent 与底层工程向：`ego-win` / `ASCG` / `Provider Guard`）
- 截至 `2026-12-07` 的红队复验与整改快照（逐项标明测试日期、Commit SHA 与云端 CI Run ID）
- Capability × Evidence 能力矩阵与证据账本
- 首屏、结尾与页脚均可下载 PDF 简历（`2026-12-07` 精简实证版，与页面 6 个项目口径完全一致）
- 零第三方运行依赖的静态服务器（兼容 `/adbench-zh/` 目录访问与路径穿越防御）
- 内容完整性、敏感信息与可访问性自动检查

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

- 6 个核心项目的数据完整性与唯一 slug，以及 `./adbench-zh/` 本地看板入口存在性
- 每个案例是否都有对应的 `docs/case-studies/<slug>.md` 深度文档
- 严禁已淘汰的 6 个旧项目回流
- 公开资源中是否出现本地绝对路径、疑似密钥、Cookie、私有网关词或占位文案
- 键盘跳转、对话框标签、`reduced-motion` 和移动端样式是否存在

## 简历 PDF

`assets/wang-hongren-resume.pdf` 由 [`docs/resume-source.html`](docs/resume-source.html) 通过独立临时 `--user-data-dir` 的 Chrome Headless 渲染并核验 SHA-256 与页数；数字口径与 `data/portfolio.json` 保持 100% 一致。

## 内容事实源（2026-12-07 实测）

| 项目 | 当前依据 | 公开状态 |
|---|---|---|
| adbench-zh 评测基准 | 30 条对抗 Brief、359/360 真实采样（静态快照字节一致导出）、L2 40 对双裁判互换（Grok 32.5% / Gemini 7.7% 翻转，26 对共识 κ=1.0）、19/50 盲测（Self-κ 标 N/A）；2026-12-07 完成 `v2-fair` 公平对照整改与 L1 误杀校准（359 条历史样本单因事实误杀 14→1 降幅 -92.9%），**113/113** 单测与 52 文件 0 泄漏 | 公开开源（PolyForm-Noncommercial-1.0.0，`hongrenw111-debug/adbench-zh`，`main` `4d3ddd4`）；云端 CI `#47747500295` 全绿；独立 GitHub Pages 与 `./adbench-zh/` 在线；明确区分 `v1` 历史快照与 `v2-fair` 待重跑口径 |
| ego-win Windows 宿主 | 830,292 字节上游 SDK 逐字节 vendored 且 SHA-256 锁定零改动；CDP 实现 16 个原生绑定并修复跨 TaskSpace 活跃 tab 隔离；**119/119** 单测、**16/16** 真无头 Chromium 组合套、上游 68/69（headless 剪贴板限制）、44 文件 0 BOM 0 泄漏 | 公开开源（PolyForm-Noncommercial-1.0.0，`hongrenw111-debug/ego-win`，`main` `2704fbb`）；云端 CI `#47747512506` 全绿；仅覆盖 Windows + Chromium 系 |
| ASCG 供应链静态审计 | Python AST 常量折叠与单文件跨函数双向污点、全量 `os.environ` 污点外泄拦截、ZIP Local/Central Header 差分（`ASCG204`）、确定性 256 层 JSON 嵌套深度守卫、静态列表 `subprocess` 降噪与 `SKILL.md` 统计口径修复；**119/119** 单测 + `ruff` + `mypy --strict` 0 错 + 51 文件 0 泄漏 | 公开开源（PolyForm-Noncommercial-1.0.0，`hongrenw111-debug/agent-supply-chain-guard`，`main` `5ff4f77`）；云端 CI `#47747517769` + 安全自检 `#47747517826` 全绿；静态命中不等于恶意定性 |
| GeoShield 防洗脑套件 | 无环 Deep Module + AST 边界（OSS 35 / Pro 55 文件）；2026-12-07 清除自测过拟合短语、引入 WCAG 对比度与良性 UI 隐藏分层计分（良性博客 `inj=16` LOW，4 重隐蔽注入各 `82–100` 且 0 穿透）、修复 AI 链接误报倒挂（普通提问 `0` vs 排序投毒 `96` CRITICAL）与 Pro 404 空壳误判；OSS **56/56** / Pro **94/94**、19/19 共享文件 SHA-256 一致 | 公开开源（PolyForm 非商业许可，`hongrenw111-debug/geo-shield`，`main` `0f4c2c1`）；云端 CI `#47747506086` 全绿；Pro 版于 Agensi $4.99 在架（94 测新版待重新打包上传） |
| 小红书内容引擎 | 2026-12-07 本地提交 `79e2871`：`tsc --noEmit` 0 错、**225/225** 测试全绿、89 文件密钥 0 泄漏；离线 Playwright 陷阱页实测 `declareAigc()` 局部绑定 0 误勾、消除“免得”误杀、封堵隐蔽引流与 `fixer` 残句、新增 `--file/--text` 外部检测、真实模型名自检与本机 Chromium 零下载回退 | 本地未开源；平台 2 篇真实拒稿反推规则，当前发布样本 6 篇（不做增长外推），人工确认发布 |
| Provider Guard 容错状态机 | 2,331 行流式容错状态机 + 1,417 行测试；2026-12-07 实测 `node --test` **31/31** 全绿、工作区与部署 SHA-256 一致、日志密钥扫描 0 命中 | 本地自用 · 未开源；重点沉淀 7 类故障分类与响应头/首字节不可重放边界，不宣称线上生产 SLA |

详细边界与已淘汰项说明见 [`docs/EVIDENCE_REGISTER.md`](docs/EVIDENCE_REGISTER.md)。
