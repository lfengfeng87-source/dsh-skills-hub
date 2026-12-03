---
name: xiaolv-skills
description: 小律同学 Agent Skills 目录技能：每个 skill 一个目录，跨 DeepSeek Harness / OpenClaw / Hermes / SkillHub / Cursor / Claude Code 共用——同一份技能多宿主分发。
---

# xiaolv-skills（通用版）

来源：dsh.pub 插件目录 `xiaolv-skills`（xltxai/skills，v1.0.3，MIT-0）。通用化为「技能目录管理 + 多宿主分发」技能。

## 目录结构（每 skill 一目录）

```
skills/
└── <skill-name>/
    ├── SKILL.md        # frontmatter（name/description）+ 正文
    └── ...             # 附属资源（脚本/参考）
```

## 多宿主分发原则

**技能文件是单一真相源，宿主适配靠路径映射，不靠复制**：

| 宿主 | 技能位置 |
|---|---|
| DeepSeek Harness | skills 目录（dsh plugin add 或原生加载） |
| OpenClaw / Hermes / SkillHub | 各自 skills 根目录 |
| Cursor | `~/.cursor/skills/` |
| Claude Code | `~/.claude/skills/`（或项目 `.claude/skills/`） |
| Codex | `~/.codex/skills/` |

## 目录管理纪律

1. **SKILL.md 头部 frontmatter 是发现面**：name + description 决定触发时机，description 写「何时用」不是「是什么」
2. **一 skill 一职责**：目录膨胀时拆分，禁巨型 SKILL.md
3. **版本化**：技能目录入 git，semver 升版
4. **互不复制**：多宿主共用的技能只维护一份，各宿主路径指过去
5. **退役明示**：弃用技能标 deprecated + 替代指针，禁静默删

## 新增技能流程

```
1. 名称查重：skills/<name> 是否已存在
2. 写 SKILL.md：frontmatter + 正文（触发条件/流程/边界）
3. 本地实测：至少在一个宿主触发一次
4. commit + tag（首个版本 v0.1.0）
5. 各宿主路径接入（按上表映射）
```
