---
name: github-ops
description: GitHub 高级操作技能：releases、tags、受保护的通用 API pass-through、workflow runs、secrets 浏览、净化镜像发布——agent 从会话直接操作仓库运维。
---

# dsh-github-ops（通用版）

来源：dsh.pub 插件目录 `@goodandready/dsh-github-ops`（GooDAnDReaDY，v0.1.2）。通用化为 agent 侧 GitHub 运维工作流技能。

## 能力面

1. **Releases**：版本发布、打 tag、说明文档上传
2. **受保护的通用 API pass-through**：受控的通用 API 通道（护栏内放行，禁止裸奔全 API）
3. **workflow runs**：CI 运行状态查看、日志拉取、失败诊断
4. **secrets**：凭据元数据浏览（不回显值）
5. **净化镜像发布**：仓库内容净化后镜像发布（脱敏检查后出）

## 运维纪律

1. **写操作先 dry-run**：release/tag/镜像发布先出预览（对象/目标/回滚点），人确认再执行
2. **pass-through 有护栏**：通用 API 通道限白名单操作，护栏外显式失败
3. **secrets 不回显**：只允许键名列表与元数据；值走环境注入
4. **镜像发布先净化**：脱敏扫描（token/密钥/内网地址）零命中才允许发布
5. **workflow runs 失败先看日志再重跑**：禁止盲重跑烧 Actions 分钟数

## 流程模板（发版）

```
盘点变更范围 → 建议版本号（semver 合规）
→ dry-run：release 预览（tag/file/note）
→ 人确认 → 执行：tag + release 建 + 文件上传
→ 验证：release 页面 200 + 资产齐
→ 收尾：changelog 归档 + 镜像同步触发
```

## 宿主适配

- 任意宿主（GitHub CLI/API 凭据在手）：本技能纪律全量落地
- 无 gh 的宿主：curl GitHub REST API，纪律不变
- DSH 原生：bundle 提供工具集
