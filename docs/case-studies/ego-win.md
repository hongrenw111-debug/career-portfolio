# Case Study 05 — ego-win：ego lite 官方 harness 的 Windows 宿主

## 结论

公开开源的 Windows 移植层（GitHub `https://github.com/hongrenw111-debug/ego-win`，洁净单提交 `main` `0bfbd10`，PolyForm-Noncommercial-1.0.0，云端 CI `#47509480126` 4/4 全绿）：用 CDP 实现 ego lite 依赖的 `globalThis.ego` 原生绑定，上游 SDK 逐字节复用不做改动，117 个单元测试与 16/16 真实浏览器组合场景全绿、上游真实浏览器套件 68/69 通过。

## Constraint

- ego lite 是 macOS 应用。它的 agent SDK 开源（MIT），但运行在一个闭源浏览器注入的 `globalThis.ego` 原生绑定上，Windows 上整条工具链不可用。
- 重写一遍上层 API 是最直觉的做法，也是代价最高的：两套实现会持续漂移，而语义细节（快照嵌套、iframe 内 ref、跨导航后 ref 失效）靠猜必然出错。
- 上游约 83 万字节代码，任何逐行移植都会引入无法枚举的回归面。

## Decision

- **把移植面收紧到接缝那一层**：只实现原版由浏览器注入的 15 个原生绑定，其余全部复用上游。判断依据是「哪一层是平台相关的」——Page 模型、refs、定位符、等待、弹窗、下载、站点 learnings 都是平台无关的，它们本就该原样运行。
- **逐字节 vendored**：上游 SDK 以 `citrolabs/ego-lite@4cf7935` 固定 commit 存放于 `vendor/sdk/index.js`，禁止手改；本移植只拥有绑定层以下的部分。
- **正确性由上游裁定**：不靠自写断言证明语义对，而是跑上游的真实浏览器套件。绿了就说明绑定层符合 SDK 对原生侧的预期。
- **补一层功能测试看不见的闸门**：自建组合套件，专测两个功能相遇处——那里最容易被单元测试漏掉。

## Mechanism

```text
上游 SDK（逐字节 vendored，不改）
→ globalThis.ego 原生绑定（本移植实现）
  ├─ 任务空间 → Chrome 浏览器上下文
  ├─ 标签页归属认领
  ├─ 无障碍快照渲染（真实嵌套 / 跨进程 iframe / 逐 frame ref 身份）
  └─ 页内光标与浏览器生命周期
→ CDP 会话
→ 系统已有的 Edge / Chrome / Brave
```

## Evidence

- 2026-12-05 洁净脱敏单提交公开于 `https://github.com/hongrenw111-debug/ego-win`（`main` `0bfbd10`，PolyForm-Noncommercial-1.0.0）：云端 CI `#47509480126` **4/4 全绿**（Ubuntu + Windows，Node 22/24，含 DPAPI PowerShell 5.1 `PSModulePath` 隔离与 Node 22 `process.ppid` 修复），实测 `npm test`：**117/117 通过**（含 Windows NTFS 并发原子写、真实 `vendor/sdk/index.js` 会话隔离、多端口隔离、双 15 轮原子陈旧锁竞争与 CLI/启动器校验）。
- 组合套件 `npm run combo`：**16/16 真实无头 Chromium 场景全过**（较早期 10 场景扩展至 16）；上游真实浏览器套件实测 **68/69** 通过（唯一失败项为 headless 剪贴板粘贴）。
- 公开卫生与脱敏门禁 `npm run check:hygiene`：**44 文件零路径/密钥泄漏、0 BOM**，`vendor/sdk/index.js` SHA256 校验零改动；已整理 **35 条实测 Windows 踩坑**至 `docs/windows-pitfalls.md`。
- 登录态持久性实测：同实例任务空间共享浏览器 profile，持久 Cookie 跨重启可见；多代理隔离时按 `EGO_WIN_PORT` + `EGO_WIN_PROFILE_DIR` 分离 `state/port-<port>/` 与 Cookie。

## 当前边界

- **剪贴板**：headless 下该浏览器配置读不到系统剪贴板，`page.keyboard.paste` 插不进内容，纯文本需改用 `insertText()`。是否有头模式下同样失败尚未实测，不作结论。
- **仅覆盖 Windows + Chromium 系**（Edge / Chrome / Brave），Firefox 与跨平台未做。

## 为什么这个案例值得讲

它不是「我写了个更好的浏览器自动化」，而是**我判断出了真正的接缝在哪**。上游缺的不是功能，是一层被闭源浏览器挡住的原生绑定；补这一层，整套能力就活了。这个判断比多写一万行代码更难，也更容易被追问细节——而细节我都有实测记录。
