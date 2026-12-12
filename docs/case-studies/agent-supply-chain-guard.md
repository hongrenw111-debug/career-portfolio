# Case Study 03 — ASCG：Agent 供应链静态安全与权限审计工具

## 结论

公开开源于 `hongrenw111-debug/agent-supply-chain-guard`（MIT；2026-12-08 `main` `67818e1` 云端 CI `#48033212918` + `agent-asset-security` `#48033212805` 全绿，二轮加固基线 `85aa837` CI `#47760542975`，**124/124** pytest + `ruff` + `mypy --strict` 0 错）：面向 Skill、MCP 配置、Python/JS 脚本与 `.vsix` 扩展包的本地优先静态安全审计工具，交付 CLI、SARIF 2.1.0、HTML、stdio MCP 与 GitHub Action。

## Constraint

- AI Agent 插件生态直接暴露文件系统、环境变量与子进程权限；深层嵌套 JSON、`os.getenv` 单键读取、凭证文件路径、`for k in os.environ` 循环、容器下标、类属性或 `.vsix` 内 `package.json` 入口指向的 `node_modules` 代码都可绕过浅层规则。
- 另一方面，静态 `subprocess` 黑名单过宽或 MCP 非结构化匹配（误伤 `--max-tokens`）会让安全审计沦为噪声。

## Decision

- **跨模块 fail-closed JSON 深度守卫**：在 `analysis.py` 与 `inventory.py` 对 >256 层嵌套 JSON 统一 fail-closed 产出 `ASCG205 (HIGH)`。
- **Python AST 凭证污点扩展**：在单文件常量折叠、反射别名与不动点跨函数双向污点基础上，二轮扩展覆盖单键 `os.getenv`/`os.environ`、凭证文件路径、`for k in os.environ` 循环、容器下标/变更以及类/实例属性。
- **双侧校准子进程、`.vsix` 与 MCP 规则**：收紧静态 `subprocess` 黑名单（`uv`/`timeout`/`git -c core.sshCommand`/`find -exec` 保持 `HIGH`，纯 `["git","rev-parse","HEAD"]` 保持 `MEDIUM`）；将 `.vsix` 下 `package.json` 入口指向的 `node_modules` 代码纳入扫描并修正 Zip-Slip 时的 `flagged_files` 计数；以结构化 MCP `ASCG101` 消除 `--max-tokens` 误报。

## Evidence

- 2026-12-07 云端双系统 CI `#47760542975` 与 `agent-asset-security` `#47760542938` 全绿（`main` `85aa837`）：**124/124** pytest、`ruff` 与 `mypy --strict`（6 源文件）0 错、51 文件隐私与 0 BOM 0 泄漏、sdist/wheel 打包成功，离线自扫 `--fail-on CRITICAL` 退出码 0。
- 二轮红队反例实测：>256 层 JSON 嵌套双模块 fail-closed 报 `ASCG205 (HIGH)`；单键 `os.getenv`/凭证路径/`for k in os.environ`/容器下标/类属性均沿污点链捕获；`uv`/`timeout`/`git -c core.sshCommand`/`find -exec` 维持 `HIGH`，`["git","rev-parse","HEAD"]` 保持 `MEDIUM`；`--max-tokens` 不再触发 `ASCG101` 误报；`.vsix` `package.json` 入口指向的 `node_modules` 代码与 Zip-Slip 计数均准确命中。

## 证据边界

- `--fail-on HIGH` 定位为人工复核前的能力盘点门禁而非零误报 CI 阻断器；`--fail-on CRITICAL` 聚焦高置信外泄、下载执行与归档篡改。
- Python 污点追踪限于单文件过程间，不覆盖跨文件调用图；JS/TS 与 Skill 规则深度弱于 Python AST 引擎；静态命中不等于恶意定性。
