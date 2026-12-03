---
name: plugin-notify
description: turn 完成/报错/审批等待的综合通知技能：音效 + 跨会话 toast + 桌面推送 + IM webhooks（企业微信/Slack/Discord 自定义机器人），多通道可组合开关。
---

# dsh-plugin-notify（通用版）

来源：dsh.pub 插件目录 `@goodandready/dsh-plugin-notify`（GooDAnDReaDY，v0.3.0）。通用化为「多通道完成通知」编排技能。

## 通道矩阵

| 通道 | 场景 | 延迟 |
|---|---|---|
| 音效 | 人就在机器前 | 即时 |
| 跨会话 toast | 同宿主多会话并行 | 即时 |
| 桌面推送 | 切了标签页/窗口 | 近即时 |
| IM webhooks | 人离开机器（企微/Slack/Discord 机器人） | 秒级 |

## 事件类型

1. **turn 完成**（成功/失败分别配置）
2. **报错**（工具失败/构建失败/agent 中断）
3. **审批等待**（卡在人身上的动作——最优先）

## 编排纪律

1. **审批等待全通道**：卡人的事不挑通道——桌面 + IM 双发
2. **成功走轻通道**：音效/toast 即可，IM 走摘要规则（防刷屏）
3. **报错走重通道**：桌面推送 + IM 显式告警
4. **webhook 凭据隔离**：各 IM 机器人凭据独立配置、独立开关，一个通道挂不拖死其他通道
5. **降级链**：首选通道失败 → 次选通道，禁静默丢

## 配置面

- 每通道：开关 + 事件类型订阅 + 免打扰时段
- IM webhooks：机器人 URL + 消息模板（markdown）

## 宿主适配

- 浏览器宿主：Notification API + Web Audio + fetch webhook 三通道
- 终端宿主：响铃 + OSC 9 + webhook
- Claude Code：Stop hook 触发，通道按宿主能力选
- DSH 原生：bundle 全通道
