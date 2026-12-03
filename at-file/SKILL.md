---
name: at-file
description: @file 提及技能：Composer 里打 @ 搜索工作区文件（目录可递归展开），Enter 附带，引用内容随消息进模型请求——草稿保留纯文本 @path token，宿主在 pre-step 边界展开成文件内容。
---

# dsh-at-file（通用版）

来源：dsh.pub 插件目录 `dsh-at-file`（omdsh-dev，v0.1.0）。通用化为「文件引用工作流」技能。

## 核心行为

- Composer 输入 `@` → 浮动 picker 搜索工作区文件与目录
- Enter 附带选中项；草稿保留纯文本 `@path` token（无 chip、无溢出）
- **展开点在宿主**：每个 agent 的 pre-step 边界把 `@path` 展开成文件内容进请求
- 附带目录 = 递归且有界展开（下层文件数封顶，防爆炸）

## 等价工作流（无 picker 的宿主）

本技能在 Claude Code/Codex 的等价落地：

1. 用户说「看下 @README」→ agent 解析 `@` 后路径，读文件进上下文
2. 目录引用：`@src/` → 列目录 + 有界递归读取（默认深度 2、文件数 20 封顶，可调）
3. 草稿里保留 `@path` 原文：展开发生在请求边界，不是输入时——用户可随时改引用

## 使用纪律

1. **引用要精确**：`@src/utils/` 好过 `@src/`（后者展开面大）
2. **大文件引用走行范围**：`@file:100-200` 形式，禁整文件进上下文
3. **敏感文件先确认**：`.env`/密钥类文件引用前显式警告（展开前拦截）
4. **展开结果可见**：附带的文件内容在请求里显式列出（可追溯）

## 宿主适配

- DSH 原生：bundle 提供 composer picker + host 端展开
- Claude Code：`@文件名` 语法天然支持（@-mention）
- Codex/Cursor：等价为「@ 路径提及 + agent 解析」协议
