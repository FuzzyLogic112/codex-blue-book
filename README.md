# Codex 蓝皮书

> 一本写给开发者、独立开发者和 AI 工具重度用户的 OpenAI Codex 非官方开源中文指南。

**[📖 在线阅读](https://fuzzylogic112.github.io/codex-blue-book/)** · [Markdown 原稿](./Codex蓝皮书.md)

> 版本 v0.1.0，**2026-09-03 快照版**，最后校验 2026-09-03；命令、配置与枚举取自 openai/codex 当日源码，云端部分覆盖较浅（见正文）。此后未逐项复核，请以官方文档与 `codex --help` 为准。

![Codex 蓝皮书在线阅读首屏，v0.1.0 快照版（2026-12-16 捕获）](docs/assets/screenshot-home.png)

## 这是什么

《Codex 蓝皮书》围绕 Codex CLI 的真实使用场景整理，目标是帮你把编码代理真正放进日常工作和软件项目里，而不是停留在"问一句答一句"。

它不是 OpenAI 官方文档，也不代表官方产品承诺。

**本书的事实基础主要来自 [openai/codex](https://github.com/openai/codex) 仓库的源码**——命令定义、配置字段、沙箱与审批模式、斜杠命令及其官方描述，都是从实现里直接读出来的，而不是凭记忆写的。

## 内容包括

- **基础认知**：CLI / IDE / 桌面 / 云端四个入口的区别，代理循环的心智模型，与 Cursor、Copilot、Claude Code 的对照。
- **安装与配置**：各平台安装、认证、**沙箱 × 审批两个正交维度**、CLI 与斜杠命令全表、推理投入档位、配置文件位置。
- **核心能力**：AGENTS.md 发现规则、配置分层与 Profile、沙箱细节、Skills、Plan 模式与长任务、MCP、Hooks、会话管理、云端与自动化、日志排查。
- **标准工作流**：探索 → 计划 → 实现 → 验证 → 交付的完整链路，提示词模板库，反模式清单。
- **实战案例**：读懂陌生仓库、给脚本加健壮性、把 Codex 接进 CI、用 Profile 管理多套工作姿态、写自己的 Skill。
- **附录**：速查表、**从 Claude Code 迁移对照**、常见问题。

## 仓库结构

```text
.
├── Codex蓝皮书.md               # 完整正文，唯一的内容来源
├── tools/
│   └── build_site.py            # 构建脚本：Markdown → docs/index.html
├── docs/                        # GitHub Pages 站点（构建产物 + 手写样式）
│   ├── index.html               # 由 build_site.py 生成，不要手改
│   ├── assets/site.css          # 手写样式，可直接改
│   ├── assets/site.js           # 目录高亮、阅读进度、窄屏折叠目录
│   ├── favicon.svg
│   └── .nojekyll                # 让 Pages 跳过 Jekyll 处理
├── .github/workflows/
│   └── pages.yml                # 构建并部署到 GitHub Pages
├── LICENSE
└── README.md
```

## 本地构建

```bash
pip install markdown
python tools/build_site.py
```

产物写到 `docs/index.html`。本地预览：

```bash
python -m http.server -d docs 8000
# 打开 http://localhost:8000
```

**改内容**只动 `Codex蓝皮书.md`，然后重新构建；**改样式**只动 `docs/assets/site.css`，构建脚本不会覆盖它。

## 部署到 GitHub Pages

### 方式一：GitHub Actions（推荐）

1. 打开仓库的 **[Settings → Pages](https://github.com/FuzzyLogic112/codex-blue-book/settings/pages)**。
2. **Source** 选 **GitHub Actions**。这一步只需做一次。
3. 把改动推到 `main` 分支，或在 **Actions** 页面手动点 **Run workflow**。

> 第 2 步没法用工作流代劳：`actions/configure-pages` 的 `enablement: true` 需要
> `GITHUB_TOKEN` 去调建站点的 API，而该调用会被拒绝（`Resource not accessible by
> integration`）。所以首次启用必须手点一次。

### 方式二：从分支部署（不用 Actions）

1. 先在本地跑一次 `python tools/build_site.py`，把 `docs/` 的改动提交上去。
2. **Settings → Pages** → **Source** 选 **Deploy from a branch**。
3. 分支选 `main`，目录选 **`/docs`**，保存。

这种方式部署的是仓库里已提交的 `docs/index.html`，所以每次改完正文都**必须记得重新构建并提交**。

## 姊妹篇

- 《Claude 红皮书》— [仓库](https://github.com/FuzzyLogic112/claude-red-book) · [在线阅读](https://fuzzylogic112.github.io/claude-red-book/)

## 说明

Codex 更新很快，安装方式、模型名称、额度、入口位置和命令参数都可能变化。涉及具体功能、价格和账号能力时，请以 [Codex 官方文档](https://developers.openai.com/codex)、`codex --help` 和你账号实际显示为准。

发现过时或错误的内容，欢迎提 issue 或 PR。

## License

本项目采用 [MIT License](./LICENSE) 开源。
