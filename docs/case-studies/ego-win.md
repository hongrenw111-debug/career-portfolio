# Case Study 02 — ego-win：ego lite 官方 harness 的 Windows 宿主

## 结论

公开开源于 `hongrenw111-debug/ego-win`（`main` `c9eebc2`，PolyForm-Noncommercial-1.0.0，2026-12-07 本地全量验证 **127/127** 单测全绿、前序主线双系统 CI 全绿、本轮修复提交待推送同步）：用 Chrome DevTools Protocol 在 Windows 补齐原版 macOS 应用缺失的 16 个 `globalThis.ego` 原生绑定，830,292 字节上游 SDK 逐字节 vendored 且 SHA-256 锁定零改动；二轮红队加固覆盖无头光标抑制、CDP session detach、磁盘实时注册表、端口粒度冷启动锁与 `--help` 零启动守卫。

## Constraint

- 上游 `ego-lite` 开源了 830,292B 浏览器自动化 SDK，但仅提供 macOS 闭源浏览器注入原生绑定，Windows 整条工具链不可用。
- 重写 API 会持续漂移；多进程并发冷启动、跨进程 `handOff` 共享状态、无头光标遮罩污染快照与 Chrome 158+ 下载兼容都会在真实场景下暴露竞态。

## Decision

- **只补接缝层、不改上游一行代码**：改动面严格锁死在 `globalThis.ego` 16 个原生绑定方法，通过 SHA-256 门禁保证 `vendor/sdk/index.js`（830,292B）逐字节不变。
- **二轮并发与无头加固（`c9eebc2`）**：headless 模式默认关闭光标浮层并标 `aria-hidden="true"`、结束时主动执行 CDP session detach；`TaskSpaceRegistry` 改为每次读盘刷新，并引入按调试端口隔离的 `browser-launch` 并发文件锁；给 CLI 增加 `--help` 零启动守卫，避免查帮助意外拉起浏览器。
- **用真实无头 Chromium 组合套裁定正确性**：不只跑单测，额外跑 16 个真浏览器组合场景、3/3 并发双冷启动、Chrome 158+ 下载实测与上游 69 项真实套件。

## Evidence

- 2026-12-07 本地全量验证全绿（`main` `c9eebc2`，前序主线双系统 CI 全绿、本轮提交待推送同步）：**127/127** 单测通过、45 文件卫生门禁 0 泄漏 0 BOM 且 `vendor/sdk/index.js` SHA-256 校验一致。
- 真实无头 Chromium 复验：**16/16** 组合套件全绿、Chrome 158+ 下载实测通过、**3/3** 并发双冷启动试验全过，跨进程 `handOff`、同窗兄弟标签页保留与 `--help` 零启动守卫均经实测通过。
- 上游真实浏览器套件实测 **68/69** 通过（唯一开放限制为 headless 剪贴板粘贴）；已沉淀 35 条 Windows 实测踩坑文档。

## 当前边界

- 仅覆盖 Windows + Chromium 系浏览器（Edge / Chrome / Brave）；`listProfiles()` 受 CDP 协议限制仅返回 `Default`；`recentTabTitles` 返回 `[]`。
- 活跃 tab 指针按空间维护但属进程内状态，独立并行 Agent 建议使用隔离端口与独立 profile；headless 系统剪贴板粘贴仍为开放限制；多层嵌套 OOPIF 尚未扁平化进顶层快照。
