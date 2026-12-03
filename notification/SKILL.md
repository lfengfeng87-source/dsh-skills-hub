---
name: notification
description: 完成通知技能：会话 turn 结束时弹系统级桌面通知（Notification API），可切标签页干活也知道 agent 何时完成；按结果类型开关 + 关键词 include/exclude 规则控制哪些完成触发通知。
---

# dsh-notification（通用版）

来源：dsh.pub 插件目录 `dsh-notification`（omdsh-dev，v0.1.1）。

## 机制

宿主贡献会话投影（每会话最近完成 turn 的有界摘要：reason/text/tools）→ 浏览器 watch 会话列表的完成提醒 → 按自身持久化偏好应用通知。

```
host: notification projection (last turn's reason/text/tools)
   --session/projection--> browser
```

## 偏好面

- **按结果类型开关**：成功/失败/需审批 分别开关
- **关键词规则**：include/exclude 关键词匹配 turn 摘要——点名才报的（「部署完了叫我」）+ 屏蔽噪音（「编译通过」类低价值完成）
- 偏好持久化，重启不丢

## 通知纪律

1. **通知要动作化**：内容带「下一步是什么」——「完成了」没信息量，「部署完成，Ctrl+点击打开」才有
2. **失败必报**：成功可静默（低噪音），失败显式告警
3. **审批等待必报**：卡在人身上的事最优先
4. **防误报**：投影有界摘要，不全文——标题 + 结果 + 一条关键数据

## 宿主适配

- 浏览器宿主：Notification API 原生可用
- 终端宿主：等价为终端响铃/OSC 9 桌面通知
- 无通知面的宿主：退化为「完成时输出醒目摘要行 + 建议切回」
