# ez_skill

通用、跨模型、可组合的工程 Agent Skill 集合，参考 [mattpocock/skills](https://github.com/mattpocock/skills) 的开放技能规范设计。

所有 Skill 遵循最小可移植契约（仅使用通用 `SKILL.md` YAML Frontmatter 字段 + 可选 `agents/openai.yaml` 元数据），零框架锁定，开箱兼容 **ChatGPT / Codex、Claude / Claude Code、Gemini / Gemini CLI、DeepSeek、HoneyS、Cursor、Windsurf、OpenCode** 等主流 Agent 与对话模型。

## 技能清单

| Skill 名称 | 核心能力 | 典型触发场景 |
| :--- | :--- | :--- |
| [`ask-ez`](./skills/ask-ez/SKILL.md) | **智能路由与工作流导航** | 不确定该用哪个 Skill 或如何串联流程时，给出精准路由、边界区分与上下文切换建议（只推荐，不越权执行） |
| [`first-principles-root-cause`](./skills/first-principles-root-cause/SKILL.md) | **第一性原理根因分析** | 穿透表象与隐含假设，用可证伪因果链锁定最本质原因 |
| [`first-principles-deep-fix`](./skills/first-principles-deep-fix/SKILL.md) | **第一性原理深度修复** | 找根因 + 跨领域最优解对比 + 推演一/二/三阶影响（相邻模块、用户行为、复杂度、维护成本）后修复 |
| [`codebase-archaeology-cognitive-audit`](./skills/codebase-archaeology-cognitive-audit/SKILL.md) | **代码库历史考古与认知成本审计** | 分析 Git 历史与关键 PR，区分有意设计/历史遗留/过期包袱；模拟“明天入职的高阶工程师”评估认知税并给简化方案 |
| [`pr-bottleneck-and-rework-retro`](./skills/pr-bottleneck-and-rework-retro/SKILL.md) | **PR 瓶颈与返工复盘沉淀** | 分析最近 XX 天最慢 PR 卡顿与 Bug/返工/回滚的共同根因，沉淀为项目规则、自动化检查或 Skill |
| [`first-principles-issue-audit`](./skills/first-principles-issue-audit/SKILL.md) | **第一性原理项目巡检与去重提单** | 全面审计项目核心不变量，强制检索全部 Open/Closed Issue 去重，确认无同类后提交高质量 Issue |
| [`recent-issues-deep-fix`](./skills/recent-issues-deep-fix/SKILL.md) | **近期 Issue 批量深度分析与最优修复** | 分析最近 XX 天全部 Issue，第一性原理聚类根因，跨领域方案对比 + 多阶推演后系统性修复 |

## 安装与使用（全平台通用）

### 1. 通用命令行安装（Cursor / Windsurf / OpenCode / Claude Code / Codex 等）

```bash
npx skills@latest add zhaikr/ez_skill
```

按需只安装单个 Skill：

```bash
npx skills@latest add zhaikr/ez_skill --skill first-principles-deep-fix
```

### 2. Gemini CLI

```bash
gemini skills install https://github.com/zhaikr/ez_skill.git --path skills
```

### 3. Claude Code

```bash
claude plugin marketplace add zhaikr/ez_skill
claude plugin install ez-skill@zhaikr
```

或直接将 `skills/<skill-name>` 复制到项目的 `.claude/skills/` 或用户目录 `~/.claude/skills/`。

### 4. Codex（OpenAI）

```bash
codex plugin marketplace add zhaikr/ez_skill
```

每个 Skill 目录均附带标准 `agents/openai.yaml`，且 `SKILL.md` 仅使用 Codex 校验器允许的通用 Frontmatter 字段（`name`、`description`、`license`、`metadata`）。

### 5. ChatGPT / Claude Web / DeepSeek / HoneyS 等任意 Agent

任何支持自定义指令（Custom Instructions）、System Prompt、Knowledge 或自定义 Skill 导入的平台，均可直接：
1. 打开对应 `skills/<skill-name>/SKILL.md`；
2. 将文件内容直接粘贴为该 Agent 的 Skill / System Prompt / Project Instruction；
3. 在对话中提供上下文或直接调用即可。

## 校验所有 Skill 格式

本地运行零依赖校验脚本，确保每个 Skill 的 Frontmatter、目录名与 `agents/openai.yaml` 保持跨平台兼容：

```bash
npm run validate
```

## 目录结构

```text
ez_skill/
├── .claude-plugin/
│   └── marketplace.json
├── scripts/
│   └── validate-skills.mjs
├── skills/
│   ├── ask-ez/
│   │   ├── SKILL.md
│   │   └── agents/openai.yaml
│   ├── first-principles-root-cause/
│   │   ├── SKILL.md
│   │   └── agents/openai.yaml
│   ├── first-principles-deep-fix/
│   │   ├── SKILL.md
│   │   └── agents/openai.yaml
│   ├── codebase-archaeology-cognitive-audit/
│   │   ├── SKILL.md
│   │   └── agents/openai.yaml
│   ├── pr-bottleneck-and-rework-retro/
│   │   ├── SKILL.md
│   │   └── agents/openai.yaml
│   ├── first-principles-issue-audit/
│   │   ├── SKILL.md
│   │   └── agents/openai.yaml
│   └── recent-issues-deep-fix/
│       ├── SKILL.md
│       └── agents/openai.yaml
├── AGENTS.md
├── LICENSE
├── package.json
└── README.md
```

## License

MIT
