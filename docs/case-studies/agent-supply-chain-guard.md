# Case Study 03 — ASCG：Agent 供应链静态安全与权限审计工具

## 结论

公开开源于 `hongrenw111-debug/agent-supply-chain-guard`（`main` `5ff4f77`，PolyForm-Noncommercial-1.0.0，云端 CI `#47747517769` + 安全自检 `#47747517826` 双绿）：面向 Skill、MCP 配置、Python/JS 脚本与 `.vsix` 扩展包的本地优先静态安全审计工具，基于 Python AST 过程间双向污点分析与纯内存 ZIP 二进制头差分实现真实静态分析，交付 CLI、SARIF 2.1.0、HTML、stdio MCP 与 GitHub Action。

## Constraint

- AI Agent 插件生态直接暴露文件系统、环境变量与子进程权限，字符串拼接、动态反射（`getattr`）或 ZIP 归档头篡改可轻易绕过简单正则扫描。
- 盲目把所有 `subprocess.run` 标成高危会在良性工程仓库产生大量误报，导致 `--fail-on HIGH` 无法落地。

## Decision

- **Python AST 过程间双向污点引擎**：基于 `ast.NodeVisitor` 实现常量折叠、反射与别名解析、分支敏感污点传播与单文件不动点跨函数返回值/参数摘要，同时覆盖 MCP 工具声明与可达调用权限背离检查（`ASCG103`）。
- **纯内存 ZIP Local/Central Header 差分 + 确定性 JSON 深度守卫**：手写解析 Local File Header 对比 Central Directory 抓篡改（`ASCG204`）；前置 256 层确定性 JSON 嵌套深度守卫消除 Linux/Windows 平台 `RecursionError` 差异。
- **2026-12-07 红队整改三项落地**：全量 `os.environ` 读取（`dict(os.environ)` / `.copy()` / `.items()` 等）注入凭证污点并在外传时触发 `ASCG010 (CRITICAL)`；修复 `SKILL.md` 命中被误计入 `clean_files` 的统计 Bug；纯静态常量列表且非高危执行器的 `subprocess.run(["git", ...])` 降至 `MEDIUM` 降噪，保留 `shell=True` 与动态命令为 `HIGH`。

## Evidence

- 2026-12-07 推送 `main` `5ff4f77`：云端双系统 CI `#47747517769` 与 `agent-asset-security` `#47747517826` 全绿；`scripts/check.py` 全绿（`ruff` 0 错、`mypy --strict` 6 源文件 0 错、**119/119** pytest、51 文件隐私/0 BOM 0 泄漏、wheel/sdist 构建成功），离线自扫 `--fail-on CRITICAL` 退出码 0。
- 黑盒反例实测：`getattr(os,'env'+'iron')['OPENAI_'+'API_KEY']` 命中 `ASCG001 HIGH`；`dict(os.environ)` + `urlopen` POST 命中 `ASCG001 + ASCG010 CRITICAL`；恶意 `SKILL.md` 统计 `flagged_files=1, clean_files=0`；纯 `subprocess.run(["git","rev-parse","HEAD"])` `--fail-on HIGH` 退出码 0，而 `shell=True` 保持 `HIGH` 拦截。

## 证据边界

- Python 污点追踪限于单文件过程间，不覆盖跨文件调用图与 `ctypes`/`pty` 等替代执行面；JS/TS 与 Skill 规则深度弱于 Python AST 引擎。
- 静态能力命中用于预筛人工复核，不等于恶意定性。
