---
name: tiddlywiki
description: TiddlyWiki 5 知识库存技能：agent 经 tiddlywiki_* 工具读写 tiddler（检索/批量/重命名/标签/git 同步），人类在嵌入式编辑器或快速笔记卡片里维护，wiki 文件夹即 git 仓库——数据即备份。
---

# dsh-tiddlywiki（通用版）

来源：dsh.pub 插件目录 `dsh-tiddlywiki`（bbqisbbq，v0.13.0）。通用化为「AI 与人共维知识库」的工作流技能。

## 角色分工

- **Agent 侧**：`tiddlywiki_search / get / put / batch_put / rename / delete / recent / list_tags / git_sync / git_resolve` 十个工具——检索、读写、批量、重命名、删除、git 同步与冲突解决
- **人侧**：嵌入式 TW 5 编辑器（中央列，同源代理——Tailscale/内网/域名/HTTPS 均可）或右下角「知识库」快速笔记卡片（CodeMirror 6 Markdown、语法高亮、草稿自动保存、Ctrl+Enter 保存、「🕘 最近」载入旧笔记）
- **发送给 Agent**：笔记工具栏「发送给 Agent」——把当前笔记作为消息注入所选会话（按工作区分组、可新建工作区/会话、可选 Agent 预设模式），消息自动附待办说明

## 记忆纪律（agent 侧）

1. **检索优先于直写**：put 前先 search/get 查重，禁止重复建 tiddler
2. **批量走 batch_put**：多条目一次提交，禁止循环单 put
3. **标签是检索面**：写 tiddler 必带语义 tag（禁止无标签条目——它将不可被 list_tags 找回）
4. **冲突走 git_resolve**：git_sync 报冲突时显式解决，禁止拿本地覆盖远端
5. **人写的笔记不碰**：human-edited 条目只读，agent 修改先经人确认

## git 纪律

- wiki 文件夹本身就是 git 仓库；自动 commit（60s 防抖，可关）
- 「同步」= pull → commit → push，FAB 状态点实时反映 git 状态（已同步/待提交/可更新/离线）
- 配置随宿主迁移走，不入 wiki

## 生命周期

- 随宿主自动启停；TW 子进程崩溃自动重启（退避）
- 端口/目录/首次 git init 全自动
- 跟随宿主深浅主题（纯内存切换，不写回 wiki）

## 宿主适配

- 有 git + 文件访问的宿主：技能核心（工具纪律）可全量落地
- Claude Code：skills/ 下维护 facts.md + git，纪律等价
- DSH 原生：bundle 提供十工具 + 内嵌编辑器 + 快速笔记
