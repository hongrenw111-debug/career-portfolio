# Case Study 02 — ego-win：ego lite 官方 harness 的 Windows 宿主

## 结论

公开开源于 `hongrenw111-debug/ego-win`（`main` `2704fbb`，PolyForm-Noncommercial-1.0.0，云端双系统 CI `#47747512506` 全绿）：用 Chrome DevTools Protocol 在 Windows 上补齐原版 macOS 应用缺失的 16 个 `globalThis.ego` 原生绑定方法，830,292 字节上游 SDK 逐字节 vendored 且 SHA-256 锁定一行未改，经真实无头 Chromium 16/16 组合套件与独立黑盒交互验证可用。

## Constraint

- 上游 `ego-lite` 开源了 830KB 的浏览器自动化 SDK，但仅提供 macOS 闭源浏览器注入原生绑定，Windows 整条工具链不可用。
- 重写 API 会持续漂移，且 Shadow DOM、同进程 iframe、跨进程 OOPIF、React Portal 0×0 容器裁剪与 Windows NTFS 并发锁细节极易出错。

## Decision

- **只补接缝层、不改上游一行代码**：将改动面锁死在 `globalThis.ego` 16 个原生绑定方法，通过 SHA-256 门禁保证 `vendor/sdk/index.js` 逐字节不变。
- **CDP 会话与按空间活跃 tab 隔离**：基于 Node 22 原生 WebSocket 隔离内部与 SDK 会话队列；2026-12-07 响应红队黑盒审计，将 `#activeTargetId` 从全局单标量改为按 `spaceId` 分桶的 `Map`，消除跨 TaskSpace 切回时活跃 tab 静默翻转缺陷。
- **用真实浏览器组合套件裁定正确性**：不只跑单测，额外用真实无头 Chromium 跑 16 个功能接缝组合场景与上游 69 项真实套件。

## Evidence

- 2026-12-07 云端 CI `#47747512506` 全绿；本地实测 `npm test` **119/119** 通过、`npm run check:hygiene` 44 文件 0 泄漏 0 BOM 且上游 SDK SHA-256 校验一致。
- 2026-12-07 本机真实无头 Chromium 实跑 `npm run combo` **16/16** 全绿，独立隔离端口 Shadow DOM + iframe + 动态表单黑盒交互验证全通。
- 上游真实浏览器套件实测 **68/69** 通过；已沉淀 35 条实测 Windows 踩坑文档（含 PowerShell 5.1 DPAPI `PSModulePath` 隔离与 Node 22 `process.ppid` 修复）。

## 当前边界

- 仅覆盖 Windows + Chromium 系浏览器（Edge / Chrome / Brave），`listProfiles()` 受 CDP 协议限制仅返回 `Default`。
- headless 模式下系统剪贴板不可用（`page.keyboard.paste` 致上游套件 68/69，纯文本改用 `insertText()`）；Chrome 自动化显式 `downloadPath` 存在平台限制；多标签 OOPIF 目标遍历暂未按页面归属过滤。
