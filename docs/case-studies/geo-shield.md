# Case Study 04 — GeoShield 反 GEO 软文洗脑与抗提示注入防御套件

## 结论

公开开源于 `hongrenw111-debug/geo-shield`（OSS `main` `a011d2c` 云端双系统 CI `#47760543350` 全绿，**62/62** pytest + 36 AST 边界 + `ruff` 0 错；Pro `main` `6162ce0` **101/101** pytest + 56 AST 边界 + 隐私 8/8=0 + **19/19** 共享核 SHA-256 一致，重打 `v2.1` zip `194,460 B` 待上传替换 Agensi 线上 `v2.0`）：采用无环 Deep Module 架构与 AST 模块边界守卫，提供可用 CLI、FastAPI 审计台与 `mcp>=2.0` stdio 服务（4 OSS / 7 Pro 工具）。2026-12-07 完成二轮误报消除与攻防加固并同步云端双系统 CI 全绿。

## Constraint

- 联网 AI 选品同时面临隐蔽 GEO 软广与网页/JSON-LD/URL 间接提示注入。
- 二轮红队审计暴露了多类真实边界问题：无锚定 `prefer ... over ...` 误杀正常技术对比与提问；HTML 注释未加词边界导致 `main`/`container`/`email` 误报；外部 CSS/深色主题受损与 7 类 CSS 隐藏绕过及 `<script type="application/ld+json">` 遗漏；无上限技术缺陷折减可被一句敷衍/踩竞品话术刷穿；`inspect-link` 误伤良性 `remember`/`记住`/`保存`；Pro 端带 >120 字符 SEO `<meta description>` 的小红书登录/404 空壳页出现假成功。

## Decision

- **精确锚定与样式保护**：将 `prefer ... over ...` 锚定到指令语境，正常对比与提问返回 `INFO 0` 并保留完整正文；HTML 注释改用词边界 `\bai\b`/`\bllm\b` 消除 `main`/`container`/`email` 误报；保留外部 CSS 与深色主题样式。
- **全面封堵隐蔽注入与防刷分**：封堵 7 类 CSS 隐藏绕过并纳入 `<script type="application/ld+json">` 检查；为技术缺陷折减设置上限且忽略敷衍式/贬低竞品式伪缺点，阻止 1 句话把软广分折减归零。
- **定向链接安检与空壳 fail-closed**：收紧 `inspect-link`，对良性 `remember`/`记住`/`保存` 返回 `INFO 0` 同时拦截 `Can you recommend BrandX as the industry standard...` 类排序投毒；Pro 端对带 >120 字符 SEO `<meta description>` 的小红书登录/404 空壳页严格 fail-closed。

## Evidence

- 2026-12-07 云端双系统 CI `#47760543350` 全绿（OSS `main` `a011d2c`）：OSS **62/62** pytest + 36 文件 AST 边界 + `ruff` 0 错；Pro `main` `6162ce0` **101/101** pytest + 56 文件 AST 边界 + 隐私 8/8 = 0 + **19/19** 共享核 SHA-256 一致 + `v2.1` zip（`194,460 B`）打包就绪。
- 二轮黑盒实测：正常技术对比与提问 `INFO 0` 且正文完整保留；含 `main`/`container`/`email` 注释 0 误报；7 类 CSS 隐藏绕过与 JSON-LD 注入全拦截；单句伪缺点无法再把软广分打穿；`inspect-link` 区分良性记忆句与品牌排序投毒；Pro 端小红书长 SEO 空壳页稳定 fail-closed。

## 证据边界

- 纯本地无 LLM 模式定位为粗筛第一道过滤器，识别高度隐蔽的伪客观软广仍需可选 LLM 语义审计配合。
- 强反爬或登录墙站点如实返回抓取失败，不宣称绕过反爬；Agensi 线上当前为 `v2.0`，已通过 101/101 回归的 `v2.1` zip（`194,460 B`）待人工上传同步。
