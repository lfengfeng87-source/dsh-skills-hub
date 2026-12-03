---
name: skills-hub
description: 全来源技能市场管理：自动发现本机所有 coding agent 的技能目录，一键收编进 DSH 用户库供 skill 工具调用；内置 6600+ ntd 技能市场可浏览搜索安装，支持注入开销统计、模型可见性治理、回收站恢复、共享池迁移与批量分发。
keywords: skills, market, skill-hub, skills-hub, ntd, 技能市场, 技能管理, 技能安装, 技能同步, 技能共享, 技能回收站, 技能池, executor, executor-settings, model-invocation
version: 0.9.3
author: lfengfeng87-source
license: MIT
---

# skills-hub — 全来源技能市场管理

DSH 技能市场管理插件。两个技能宇宙，一个 API：

- **市场 (Market)**：ntd 风格捆绑集合（GitHub 技能仓库 git checkout）。只读，安装时复制进用户库。
- **执行器 (Executors)**：本机每个 coding agent 的技能目录。自动发现 `~/.xxx/skills` 约定，扫描展示/详情，可将任意执行器技能复制进 DSH 用户库供 `skill` 工具调用。

## 核心能力

### 1. 技能市场同步 (Market Sync)

- 默认同步源：`https://gitcode.com/weibaohui/ntd-resource.git`（main 分支）
- 稀疏检出 `skills/` 子树（仓库同时携带 experts/templates，稀疏省一半流量）
- 启动时自动同步 + 每 6 小时检查一次（超过 24 小时未同步则触发）
- git clone --depth 1 首次克隆，后续 fetch + reset --hard（远程为准，本地损坏自愈）
- 支持私有仓库 token（gitcode/oauth2 风格，token 不持久化到 .git/config）
- 同步状态持久化：`~/.dsh/skills-hub-market-sync.json`（0600 权限）
- 设置页可改 URL/分支/repoDir/autoSync/syncOnStartup/publishMarket/token

### 2. 执行器自动发现 (Executor Auto-Discovery)

- 扫描家目录下所有 `.` 开头的目录，只要内含 `skills/` 子目录就是一个执行器来源
- 例：`.claude/skills` → key=`claude`, label=`Claude`；`.cursor/skills` → key=`cursor`, label=`Cursor`
- 内置表只留约定覆盖不到的：dsh（根即安装库）、mimo（`~/.local/share/mimocode/skills`）、zhanlu（`~/.local/share/zhanlu/skills`）
- 路径去重（Windows 大小写折叠）、key 冲突追加 -2/-3 后缀
- 运行时 sheet 可覆盖目录、停用、新增执行器（持久化到 settings.yaml）
- cordis 静态配置（executorDirs/disabledExecutors/extraExecutors）优先级最高

### 3. 技能扫描与注册

- 递归扫描含 `SKILL.md` 的目录，跳过 `.git`/`node_modules`，跟随 symlink
- 解析 frontmatter（YAML）：name/description/keywords/version/author/license/whenToUse
- 嵌套技能：目录名 == frontmatter name 时保留分类路径作为显示名
- 注册表候选校验：name 必须 kebab-case、description 非空（否则跳过并 warn）
- 市场货架默认不进模型目录（publishMarket=false），只进设置页浏览/安装
- 装到用户库后才对模型可见（available_skills）

### 4. 安装与批量分发

- 从市场安装：`POST /skills-hub/api/install {name, overwrite?}`
- 从执行器安装：`POST /skills-hub/api/install {name, from: executorKey, overwrite?}`
- 批量安装到其他执行器：`POST /skills-hub/api/install-to {name, from?, targets[], overwrite?}`
- 逐目标隔离结果（一个失败不拖累整批）
- 守卫：dsh 走默认安装按钮、只读来源拒绝、目标根不存在拒绝、同名无 overwrite 拒绝
- 覆盖 = 旧版进回收站再放新版（与删除语义一致，可恢复）
- copyDir 递归复制，跟随 symlink materialize 目标（安装后自包含）

### 5. 回收站 (Trash)

- 删除 = 移入 `~/.dsh/skills-hub/trash/`（与所有扫描根平级，不会被扫回）
- 每项一对：`trash/<id>/`（技能目录）+ `trash/<id>.json`（元数据：原名/来源/原始路径/删除时间）
- 同盘 rename 秒移；跨盘 EXDEV 降级复制+删除；软链移链接本身
- 恢复：按原始绝对路径放回（兼容目录名≠frontmatter 名布局）
- 原位置已被占用时拒绝恢复（用户可选择彻底删除）
- 保留期默认 30 天（惰性清理：启动时 + 读列表时）
- `config.trash === false` 关闭回收站（退回永久删除）

### 6. 共享池迁移 (Agents Pool)

- 迁移到 `~/.agents/skills` 共享池：实体目录移入池，原位置留链接
- Windows 建 junction（无需管理员权限）；POSIX 建 dir symlink
- 守卫：只读来源/已是链接/已在池里/池里同名已存在，一律拒绝
- 建链失败尽力回滚（移回原位）
- 反向链接索引：池里每个技能 → 链接它的来源列表（linkedBy）
- 池行钻取时自动挂 linkedBy 标注

### 7. 注入开销统计 (Usage Stats)

- 技能注入模型 = 名称+描述，按字符数和 token 数双指标统计
- token 数用 js-tiktoken cl100k_base 词表估算（与 tiktokenizer 同词表同值）
- 25000 条 memo 缓存（LRU 淘汰）
- 后台预热：激活后 3 秒分块扫描市场技能，避免首屏同步编码 6400 条
- 词表加载失败降级为只出字符数

### 8. 模型可见性治理 (Invocation Policy)

- frontmatter 键 `disable-model-invocation: true` → 模型不可调用（userInvocable 仍可）
- frontmatter 键 `user-invocable: false` → 用户不可调用（modelInvocable 仍可）
- API 开关：`PUT /skills-hub/api/invocation {name, modelInvocable}`
- 解析范围：用户库优先，找不到再查 `~/.agents/skills`
- 写完靠宿主 watcher 失效，无需 invalidate

### 9. Share-Run（技能试用）

- `POST /skills-hub/api/share/run {prompt, dir}` → 真实 headless 运行
- 通过 `dsh --profile headless "<task>"` 执行，cwd = 技能目录
- 202 返回 jobId，GET 轮询状态/输出（tail 32KB）
- 同进程 Agent services 注入（agents/agentDefaultModel/sessions）

## API 路由表

| 方法 | 路径 | 功能 |
|---|---|---|
| GET | `/skills-hub/api` | 市场+已安装列表（按来源聚合） |
| GET | `/skills-hub/api/detail?name=&executor=` | 技能详情（正文+文件列表+元数据） |
| GET | `/skills-hub/api/file?name=&path=&executor=` | 技能内文件内容 |
| GET | `/skills-hub/api/executors` | 本机执行器列表（?mode=summary 仅计数 / ?executor=key 钻取） |
| GET | `/skills-hub/api/executor-settings` | 执行器目录管理面板 |
| GET | `/skills-hub/api/market/status` | 市场同步状态 |
| GET | `/skills-hub/api/trash` | 回收站列表 |
| POST | `/skills-hub/api/install` | 安装技能（市场或执行器） |
| POST | `/skills-hub/api/install-to` | 批量安装到其他执行器 |
| POST | `/skills-hub/api/migrate-to-pool` | 迁移到共享池 |
| POST | `/skills-hub/api/share/run` | 技能试用运行 |
| POST | `/skills-hub/api/market/sync` | 手动触发市场同步 |
| POST | `/skills-hub/api/trash/restore` | 恢复回收项 |
| DELETE | `/skills-hub/api` | 删除技能（移入回收站） |
| DELETE | `/skills-hub/api/trash` | 彻底删除回收项（?all=true 清空） |
| PUT | `/skills-hub/api/market/settings` | 市场同步设置 |
| PUT | `/skills-hub/api/executor-settings` | 执行器目录设置（整体替换） |
| PUT | `/skills-hub/api/invocation` | 模型可见性开关 |

## 路径约定

| 用途 | 路径 |
|---|---|
| DSH 用户库（安装目标） | `~/.dsh/skills`（或 `$DSH_HOME/skills`） |
| 市场仓库 | `~/.dsh/skills-hub/market` |
| 回收站 | `~/.dsh/skills-hub/trash` |
| 共享池 | `~/.agents/skills`（或 `$DSH_AGENTS_HOME/skills`） |
| 同步状态 | `~/.dsh/skills-hub-market-sync.json` |
| 设置持久化 | `~/.dsh/settings.yaml`（skills-hub 命名空间） |

## 依赖

- `@weibaohui/dsh-plugin-kit` — share-run job 工厂
- `js-tiktoken` — token 开销估算（cl100k_base 词表）
- `yaml` — frontmatter 解析
- `@deepseek-ai/schemastery` — settings schema（可选，缺失降级）
- `git` — 市场同步

## 配置 (cordis.yml)

```yaml
- id: skills-hub
  config:
    marketDirs: []              # 自定义市场根（覆盖默认 repoDir/skills）
    marketRepoDir: ''           # 市场仓库目录（默认 ~/.dsh/skills-hub/market）
    marketSparsePaths: ['skills']  # 稀疏检出子树；null 关闭
    installedDir: ''            # 用户库（默认 ~/.dsh/skills）
    trash: true                 # 回收站开关
    trashDir: ''                # 回收站目录
    trashRetentionDays: 30      # 保留天数；0/null = 永久
    marketModelInvocable: false # 市场技能是否进模型目录
    autoDiscoverExecutors: true # 自动发现 ~/.xxx/skills
    executorDirs: {}            # 执行器目录覆盖
    disabledExecutors: []       # 停用执行器
    extraExecutors: []          # 自定义执行器 [{key, label, dir}]
    executorHomeDir: ''         # 执行器根的家目录（测试用）
    marketSync:                 # 市场同步设置
      url: 'https://gitcode.com/weibaohui/ntd-resource.git'
      branch: main
      gitBinary: git
      autoSync: true
      syncOnStartup: true
      publishMarket: false
      token: ''
```

## 技能目录格式

每个技能是一个目录，内含 `SKILL.md`（YAML frontmatter + Markdown 正文）：

```
skill-name/
  SKILL.md      # frontmatter: name, description, keywords, version, author, license, whenToUse
  reference.md  # 可选：详细参考文档
  scripts/      # 可选：辅助脚本
```

frontmatter 必填：`name`（kebab-case）、`description`（非空）。其余可选。

## 使用流程

1. **浏览市场**：打开技能页 → 市场 tab → 浏览/搜索 6600+ ntd 技能
2. **安装**：点安装 → 复制到 `~/.dsh/skills/` → 注册表刷新 → 模型可见
3. **管理执行器**：设置页 → 执行器目录 → 覆盖/停用/新增来源
4. **收编**：从其他 agent（Claude/Cursor/...）的技能目录一键复制进 DSH 用户库
5. **共享池**：迁移技能到 `~/.agents/skills`，多 agent 通过链接共享
6. **批量分发**：选一个技能 → 批量安装到多个执行器的 skills 目录
7. **回收站**：删除的技能可恢复（30 天保留）或彻底删除
8. **试用**：share-run 在技能目录下 headless 运行验证
