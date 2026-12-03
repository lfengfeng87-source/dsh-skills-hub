---
name: skin
description: 皮肤技能：宿主 Web 客户端的主题覆盖——CSS 变量重写、背景图、主题切换，原生 Cordis 插件加载（不需要浏览器扩展或 CDP 注入）。
---

# dsh-skin（通用版）

来源：dsh.pub 插件目录 `dsh-skin`（huyansheng3，v0.3.0，已在 @deepseek-ai/dsh@0.1.0-rc.6 Web profile 验证）。

## 可移植说明（诚实标注）

UI 主题注入不可移植（需宿主 CSS 变量面）。本技能可移植的是**主题管理纪律**——任何宿主允许自定义样式时按此管理。

## 主题纪律

1. **CSS 变量优先**：主题覆盖走宿主设计 token（`--dsw-alias-*` 一类），禁硬编码色值（升级宿主 token 改名即碎）
2. **深色/浅色双适配**：一套皮肤两主题都要验，禁只测浅色
3. **背景图走设置**：用户显式选图，禁默认塞图（加载开销 + 视觉噪音）
4. **变量可逆**：卸载皮肤 = 变量还原（皮肤只覆盖不替换原值）
5. **验证基线**：换肤前后截图 diff（防覆盖意外吃掉宿主样式）

## 宿主适配

- DSH 原生：Cordis bundle 加载 CSS 覆盖（验证基线 dsh 0.1.0-rc.6）
- Claude Code/VS Code：等价为 settings 里 accentColor/theme 文件
- 浏览器类宿主：user CSS/Stylus 等价
- 无样式面的宿主：本技能退化为「输出排版偏好」纪律（代码块/表格/分隔样式约定）
