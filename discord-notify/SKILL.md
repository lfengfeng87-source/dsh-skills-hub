---
name: discord-notify
description: Discord webhook 单向通知技能：agent turn 开始/结束、工具调用、匹配的 bash 命令触发时，向 Discord 频道下发通知——单向（只出不进），webhook 凭据隔离。
---

# dsh-discord-notify（通用版）

来源：dsh.pub 插件目录 `dsh-discord-notify`（mrbeandev，v0.1.1）。

## 单向原则

**只出不进**：webhook 只能向频道发消息，不能收——agent 侧凭据泄露面最小化（webhook URL 只写不读）。

## 触发面

- agent turn 开始 / 结束
- 工具调用（带工具名 + 参数摘要）
- 匹配的 bash 命令（用户配置的命令模式匹配）

## 消息纪律

1. **结构化消息**：事件类型 + 时间 + 会话/工作区 + 摘要——机器可解析（频道里 bot 可再处理）
2. **bash 匹配走白名单**：命令模式显式配置（`git push*` / `npm publish*`），禁全量广播
3. **失败静默降级**：webhook 不可达时降级到本地通知/日志，禁阻断主流程
4. **凭据只写不读**：webhook URL 环境注入，禁入日志

## 配置面

- 频道 webhook URL（环境变量或设置页）
- 触发开关：turn/工具/bash 分组开关
- bash 命令模式表

## 宿主适配

- 任意宿主：webhook POST 即可落地
- DSH 原生：bundle hook 会话事件
- Claude Code/Codex：Stop hook / 任务完成钩子发 webhook
