---
name: llm-autorouter
description: LLM 路由网关适配技能：agent 宿主直连 AutoRouter 中转（/v1/chat/completions），routing、渠道故障转移、计费、可观测性全部发生在网关侧——宿主只注册一个 provider 路由。
---

# dsh-llm-autorouter（通用版）

来源：dsh.pub 插件目录 `dsh-llm-autorouter`（autorouter0-ai，v0.1.0）。通用化为「LLM 流量经网关治理」的部署技能。

## 架构原则

**治理在网关，不在宿主**：routing / channel failover / billing / observability 全部在中转网关内完成；宿主只注册一个 provider 路由（默认名 `autorouter`），对模型列表无感。

## 接入流程

```
1. 网关就绪：AutoRouter 实例（或等价中转）跑在已知地址
2. 宿主注册 provider：ctx.llm / 模型配置里加一条指向网关的路由
3. 模型列表：adapter 从 GET /v1/models 实时发现网关模型（禁写死）
4. 验证：一次小请求走通 → 日志里看到网关计费/路由记录
5. failover 验证：手动断一条渠道，确认自动转移
```

## 纪律

1. **模型列表必须实时发现**：写死的模型清单会在网关侧加模型后失真
2. **计费对账**：网关账与宿主侧用量定期对账（禁止单源记账）
3. **failover 要测**：断链演练至少一次——没测过的故障转移等于没有
4. **可观测性接上**：网关指标接入宿主现有监控面

## 已知边界

- 本技能是部署配置技能，不是运行时限速技能（限速另见 rate-limiter）
- 网关自身的高可用不在本技能范围（运维面）

## 宿主适配

- OpenAI 兼容端点的宿主：只改 base_url + api_key，流程不变
- DSH 原生：adapter 注册 ctx.llm provider 路由
- Claude Code/Codex：env 变量切换 base_url 即可
