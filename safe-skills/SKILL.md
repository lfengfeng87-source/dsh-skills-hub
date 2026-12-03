---
name: safe-skills
description: 逆向工程技能合集伞包。一次装载 APK 逆向、IDA Pro 逆向、radare2、MCP/JS 逆向剧本、通用逆向方法论共 5 个子技能的全部参考手册。
---

# safe-skills — 逆向工程技能合集

这是一个**伞形技能包**：本身不含操作步骤，作用是把 5 个成熟的逆向子技能打包在一起，一次导入即可全部到位。

## 内含子技能

| 子技能 | 目录 | 内容 |
|---|---|---|
| `apk-reverse` | `apk-reverse/` | APK 拆包、smali 定位、so 注入、v1/v2 签名重签，带 `scripts/inject_so.py`、`scripts/sign_v2.py` 与调试用 `debug.keystore` |
| `ida-reverse` | `ida-reverse/` | IDA Pro 脚本化分析：批量反编译、交叉引用提取、结构体恢复、反编译器 API 调用范式 |
| `radare2` | `radare2/` | r2 命令行工作流：分析、函数图、patch、脚本化批处理，附 `references/cheatsheet.md` |
| `mcp-js-reverse-playbook` | `mcp-js-reverse-playbook/` | JS/Node 侧的逆向与自动化剧本：AST 反混淆、环境补丁、插桩、本地重建、产物契约 |
| `reverse-engineering` | `reverse-engineering/` | 通用逆向方法论总纲：多语言/多平台、CTF 模式库、动态与静态工具链、反分析对抗、现场笔记 |

## 使用方式

按具体任务进入对应子目录读取其 `SKILL.md`：

```
safe-skills/<子技能>/SKILL.md
```

- 目标是 APK → `apk-reverse/`
- 目标是原生二进制且用 IDA → `ida-reverse/`
- 目标是原生二进制且用命令行 → `radare2/`
- 目标是 JS / Node / Electron → `mcp-js-reverse-playbook/`
- 不确定方法、需要总纲或 CTF 套路 → `reverse-engineering/`

## 装载约定

本目录含 SKILL.md，导入器会把它作为**单个技能**整体收编，不会拆散子目录。子技能以相对路径引用，不要单独移动。

体积参考：约 20 个 Markdown 参考资料，解压后 ≈ 480 KB。
