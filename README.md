# dsh-skills-hub

dsh 插件 · 技能市场（同款复刻，独立包）。

一个页面管理本机所有 coding agent 的技能（Claude、ZCode、Codex 等十余个执行器），一键收编进 DSH 用户库供 skill 工具调用；内置 6600+ ntd 技能市场可浏览搜索安装，支持注入开销（≈token/字符）统计与排序、模型可见性治理与市场每日自动同步。

> 本插件由 [@weibaohui/skills-management](https://github.com/weibaohui/skills-management)（MIT）复刻派生：功能同款，独立插件 id `skills-hub`、独立 API 路由前缀 `/skills-hub/api`、独立技能提供者 `ntd-skills-hub`、独立回收站目录与市场状态文件，可与原版共存。

## 安装

```bash
dsh plugin --profile web add dsh-skills-hub -w
```

重启 DeepSeek Harness 生效。

## 功能

- 全来源技能扫描：自动发现 `~/.xxx/skills`（dot 目录约定），支持软链/junction，聚合所有执行器的技能
- 一键收编：任意执行器技能 → DSH 用户库（`~/.dsh/skills`），模型可见（`skill` 工具可调用）
- 技能市场：内置 6600+ ntd 技能（默认 gitcode 仓库 `weibaohui/ntd-resource`），稀疏检出，每日自动同步
- 注入开销统计：≈token/字符 估算（js-tiktoken cl100k_base）与排序
- 模型可见性治理：`disable-model-invocation` 开关，市场货架默认不进模型目录
- 回收站：删除暂存 30 天，可恢复/彻底删除/清空
- 共享池：迁入 `~/.agents/skills` 原位留链接，失败自动回滚
- 批量安装：一次装到多个执行器目录
- Share-run：技能目录内跑真实 headless 任务

## 与原版共存/替换

- 共     存：两个插件同时装入，id 不同（skills-hub vs skills-management）、路由不同（/skills-hub/api vs /skills-management/api）、provider 不同（ntd-skills-hub vs ntd-skills）、回收站/状态文件不同（`skills-hub`/`skills-hub-market-sync.json`）
- 替换：先 `dsh plugin remove @weibaohui/skills-management` 再安装本包即可

## 回滚

```bash
dsh plugin --profile web remove dsh-skills-hub
```

## 许可

MIT。源码派生自 [@weibaohui/skills-management](https://github.com/weibaohui/skills-management)（作者 weibaohui），保留原署名与本派生说明。