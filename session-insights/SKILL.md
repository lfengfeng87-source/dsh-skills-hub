---
name: session-insights
description: 会话复盘技能：把历史会话转成隐私优先、本地化的工作回顾报告（自包含 HTML 仪表盘 + 配套 JSON），回答「我在用 agent 做什么样的活、哪些工作最耗时、工具失败/重试/未完成工作在哪」。
---

# dsh-session-insights（通用版）

来源：dsh.pub 插件目录 `dsh-session-insights`（GreenLv，v0.2.0）。通用化为会话复盘流程技能。

## 输入

- replay-validated 的会话快照（经宿主 sessionQuery 服务读出，Python 分析核产出）
- 隐私优先：全程本地，不上传

## 产出

1. **自包含 HTML 仪表盘**（无外部依赖，开箱即看）
2. **配套 JSON**（可再加工、可 diff 跨期对比）

## 复盘问题清单（报告必须回答）

1. **工作画像**：我在用 agent 做什么类型的活（按类别分布）
2. **精力分布**：哪些项目/工作流占最多 effort（token 消耗、时间占比）
3. **摩擦点**：工具失败、重试、未完成工作集中出现在哪（定位改进面）
4. **节奏**：高频操作模式、可自动化环节（给 automation 建议）

## 报告纪律

1. **只写 replay-validated 数据**：快照校验通过才进分析，禁止拿脏数据出结论
2. **结论带证据行**：每条洞察引用具体会话 id / 轮次
3. **跨期 diff 用 JSON**：对比两期报告时 diff JSON 而非肉眼 HTML
4. **失败模式归类**：工具失败按「宿主能力缺失 / 任务规格不清 / 环境问题」三分，禁止混列

## 宿主适配

- Claude Code：会话记录 JSONL（~/.claude/projects/**/*.jsonl）即输入
- Codex：rollout-*.jsonl 同理
- DSH 原生：sessionQuery 服务读快照，bundle 提供 /session-insights 命令
- 无会话记录的宿主：本技能退化为「任务清单回顾模板」（人工填清单 → 同样四问分析）
