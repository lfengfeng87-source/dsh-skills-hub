---
name: codex-sync
description: Codex ↔ DSH 迁移同步技能：自动导入 Codex 项目会话、Live Skills Bridge（~/.codex/skills 直接注册进宿主技能目录，编辑即生效）、MCP 双向镜像、bundled 迁移助手技能。
---

# dsh-codex-sync（通用版）

来源：dsh.pub 插件目录 `dsh-codex-sync`（Walvez，v0.9.5）。通用化为「跨 agent 宿主迁移」工作流技能。

## 能力一：会话历史导入

- 按项目分组，instant search，子代理嵌套结构完整保留
- 继续导入（re-import）支持续接线程——旧会话不丢上下文

## 能力二：Live Skills Bridge

`~/.codex/skills/*/SKILL.md` 直接注册进 DSH 原生技能目录——**编辑即生效，无副本、无漂移**。技能文件是单源真相。

## 能力三：MCP 双向镜像

| 方向 | 行为 |
|---|---|
| Codex → DSH | 动态镜像 config.toml 的 `[mcp_servers.*]`，实时文件监听 |
| DSH → Codex | 接线 `[mcp_servers.dsh-plugins]`，Codex 可发现、检查、安装宿主插件（反向 MCP） |

## bundled 迁移助手技能

随包 ship 一个 out-of-the-box skill：宿主 agent 可自主完成 dry-run 导入、开关同步功能、检查 MCP 状态。

## 迁移流程（通用版）

```
1. 盘点：~/.codex/skills/*/SKILL.md + config.toml [mcp_servers.*] + 历史会话目录
2. dry-run：导入预览（分组/数量/冲突清单），人确认
3. 技能桥接：源技能目录注册为宿主技能（单源，不复制）
4. MCP 镜像：双向接线，旧配置原样保留
5. 会话导入：按项目批量，续接线程用 re-import
6. 验证：旧宿主关键技能在新宿主可触发（实测一个即可）
7. 收尾：源宿主保留 N 周，确认无回退需要后再清理
```

## 宿主适配

- Claude Code ↔ Codex：技能目录路径映射 + MCP 配置迁移（~/.claude.json ↔ ~/.codex/config.toml）
- 同构宿主互换：流程不变，路径替换
- DSH 原生：bundle 提供 composer 内 Sync ▾ 控制面板
