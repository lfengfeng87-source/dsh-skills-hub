---
name: task-memory
description: 任务隔离的长期记忆技能：记忆按任务 vault 存储，remember/recall/search 不跨任务边界，prompt 注入只在 agent scope 生效——一个会话只看得见自己任务的记忆。
---

# dsh-task-memory（通用版）

来源：dsh.pub 插件目录 `dsh-task-memory`（wangyihao0001-oss）。通用技能：任何宿主的 agent 会话都可以按此纪律管理长期记忆。

## 核心原则

**任务（task）是记忆隔离边界，不是全局或工作区级。** 大部分记忆插件是全局或工作区级——这导致跨任务串扰：A 任务记住的项目事实泄漏进 B 任务。本技能把隔离边界收到任务粒度。

## 工具表（按任意等价实现对齐）

| 工具 | 用途 |
|---|---|
| memory_bind_task | 把当前会话绑定到某个任务 vault |
| memory_current_task | 显示当前 vault（绑定态或默认） |
| memory_remember | 按 key 写入/更新事实 |
| memory_recall | key 精确读取 |
| memory_search | 关键词搜索（EN + 中文 bigram） |
| memory_forget | 删除单个 key |
| memory_list_tasks | 列出全部 vault |
| memory_clear_task | 清空一个 vault（需确认） |

## 记忆纪律

1. **写之前先绑定**：会话开头 `memory_bind_task <任务名>`，之后再 remember
2. **key 用稳定标识**：`项目:模块:事实` 形式，禁止时间戳式 key（会膨胀且搜不准）
3. **事实写断言句**：「API 基址是 X」「该模块无单元测试」——禁止写意图（「以后要处理 X」不是事实，是 TODO）
4. **prompt 注入在 agent scope**：系统提示只注入当前任务 vault 的记忆——这是隔离的技术落点，不是约定
5. **清理走 forget/clear**：任务结束时清 vault，不留半截记忆进下一个任务

## 数据位置

记忆存于 `~/.dsh/storages/task-memory/` 下的 per-task vault——纯文件，人可读可审计，迁移随 dsh-market 走。

## 宿主适配

- Claude Code：等价实现 = 每个任务一个 `MEMORY.md` + 记忆工具纪律（本技能的工具表即纪律）
- Codex：`memory_bind_task` 等价为会话开始时的 vault 选择，remember/recall/search 走文件
- 无记忆机制的宿主：退化为「任务目录内维护 `facts.md」，会话开头读取、结束时归档
- DSH 原生：bundle 提供上表工具集，注入在 agent scope
