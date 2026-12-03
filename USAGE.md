# 使用指南（通用版）

> 本指南适用于任意 dsh 环境。文中 `GITHUB_USER`、`REPO_NAME` 为占位符——你自己的部署请替换为实际值（示例见文末）。

## 1. 安装

### 方式 A：GitHub 仓库安装（推荐）

```bash
dsh plugin --profile web add github:GITHUB_USER/REPO_NAME -w
```

- `-w` = 写入 profile 配置（持久生效）
- 默认拉取 `main` 分支最新代码

### 方式 B：插件市场仓库（monorepo 子目录）

若插件位于市场仓库的 `plugins/` 子目录：

```bash
dsh plugin --profile web add github:GITHUB_USER/MARKET_REPO -w --sub plugins/REPO_NAME
```

### 方式 C：本地路径（开发调试）

```bash
dsh plugin --profile web add file:C:\path\to\REPO_NAME -w
```

### 方式 D：npm 发布后（全球可装）

```bash
npm publish                      # 发布者操作
dsh plugin --profile web add REPO_NAME -w    # 任意机器安装
```

## 2. 生效

插件装配在 bundle 层，**不热加载**——安装后重启 DeepSeek Harness。

重启后侧边栏/导航出现「技能市场」入口，API 基址：

```
http://127.0.0.1:6557/skills-hub/api
```

自检：浏览器打开 `.../skills-hub/api/health` 返回 200 即装配成功。

## 3. 页面功能

| 功能 | 操作 |
|---|---|
| 扫描本机技能 | 打开页面自动聚合 `~/.xxx/skills`（dot 目录约定）下所有执行器技能（Claude、ZCode、Codex 等） |
| 收编进 DSH 用户库 | 选技能 → 「收编」→ 写入 `~/.dsh/skills`，此后本会话的 `skill` 工具即可调用 |
| 浏览/安装市场技能 | 「市场」标签 → 内置 6600+ 技能（默认 gitcode 仓库 `weibaohui/ntd-resource`，稀疏检出）→ 搜索/浏览 → 安装 |
| 注入开销统计 | 卡片显示 ≈token/字符（js-tiktoken cl100k_base 估算），可按开销排序 |
| 模型可见性治理 | 技能详情里开关 `disable-model-invocation`，市场货架默认不进模型目录 |
| 回收站 | 删除的技能进 `~/.dsh/skills-hub/trash`，保留 30 天，可恢复/彻底删除/清空 |
| 共享池 | 迁入 `~/.agents/skills`（原位留链接，失败自动回滚） |
| 批量安装 | 勾选多个技能 → 一次安装到多个执行器目录 |
| Share-run | 技能目录内跑真实 headless 任务，验证技能可用性 |

## 4. 运维

```bash
dsh plugin --profile web list                                  # 列出已装插件
dsh plugin --profile web remove REPO_NAME                      # 卸载（回滚）
dsh plugin --profile web add github:GITHUB_USER/REPO_NAME -w   # 重装（拉最新 main）
```

## 5. 数据位置

| 数据 | 路径 |
|---|---|
| DSH 用户技能库 | `~/.dsh/skills` |
| 回收站 | `~/.dsh/skills-hub/trash` |
| 市场同步状态 | `~/.dsh/skills-hub-market-sync.json` |
| 共享池 | `~/.agents/skills` |

## 6. 示例

| 占位符 | 示例值 |
|---|---|
| `GITHUB_USER` | `lfengfeng87-source` |
| `REPO_NAME` | `dsh-skills-hub` |
| `MARKET_REPO` | `cjsc` |

```bash
# 示例：独立仓库
dsh plugin --profile web add github:lfengfeng87-source/dsh-skills-hub -w

# 示例：插件市场子目录
dsh plugin --profile web add github:lfengfeng87-source/cjsc -w --sub plugins/dsh-skills-hub
```

## 7. 常见问题

- **安装后界面没有入口** → 未重启；或 bundle 未装配（检查 `dsh plugin --profile web list`）
- **`github:` 源拉取失败** → 本机 git 代理失效时改用 `file:` 本地路径装
- **与 dshmarket「插件市场」混淆** → 技能市场管的是技能（skills），插件市场管的是 dsh 插件本体
- **与原版 skills-management 共存** → 本插件 id/路由/provider 全部独立，可同装；需替换则先 `dsh plugin --profile web remove @weibaohui/skills-management`