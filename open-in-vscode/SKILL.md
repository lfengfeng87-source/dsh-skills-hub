---
name: open-in-vscode
description: 工作区入口技能：侧边栏每个真实工作区行的 ⋯ 菜单新增「Open in VS Code」——从 Web GUI 一键把工作区目录开进 VS Code。
---

# dsh-open-in-vscode（通用版）

来源：dsh.pub 插件目录 `dsh-open-in-vscode`（omdsh-dev，v0.1.5）。

## 机制

客户端半 = 宿主的 `sidebar.workspaces.row-menu` slot——每个真实 Workspace 行（排除虚拟组行）的 ⋯ 溢出菜单里新增一项。

## 可移植说明（诚实标注）

菜单注入不可移植（需宿主 UI slot）。通用价值 = **多工具工作区衔接纪律**。

## 工作区衔接纪律（可移植部分）

1. **行级动作进溢出菜单**：常用动作（⋯）做次级入口，不占主行——主行只留最高频
2. **真实行才挂动作**：虚拟分组行/占位行禁挂（点了没目录）
3. **多编辑器衔接**：Web GUI ↔ VS Code ↔ 终端 三面同工作区——动作面板是唯一入口
4. **路径传递走 URI**：跨工具传目录用 `vscode://` URI 协议，禁剪贴板中转（竞态）
5. **打开后不抢焦点**：打开编辑器后宿主保持原界面（非模态唤起）

## 宿主适配

- DSH 原生：bundle 挂 row-menu slot（webServer + client slot 依赖）
- VS Code 类宿主：等价为「外部打开」URI handler（`vscode://file/<path>`）
- Claude Code/Codex：无 GUI 菜单面——退化为「工作区路径直出」纪律（随时可复制的绝对路径）
- 文件管理器类：等价为「在系统文件管理器中显示」
