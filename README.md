# ez_skill

通用、跨模型、可组合的工程 Agent Skill 集合，参考 [mattpocock/skills](https://github.com/mattpocock/skills) 的开放技能规范设计。

所有 Skill 采用**精简短命名**与**最小可移植契约**（仅使用通用 `SKILL.md` YAML Frontmatter 字段 + `agents/openai.yaml` 元数据），内置**无终端网页端降级模式**，开箱兼容 **ChatGPT / Codex、Claude / Claude Code、Gemini / Gemini CLI、DeepSeek、HoneyS、Cursor、Windsurf、OpenCode** 等主流 Agent 与对话模型。

## 技能清单（12 个）

### 路由与交接
| Skill | 核心能力 | 典型场景 |
| :--- | :--- | :--- |
| [`ask-ez`](./skills/ask-ez/SKILL.md) | **智能路由与工作流导航** | 不确定用哪个 Skill 或如何串联流程时，给出精准路由、边界区分与切换建议（只推荐，不越权执行） |
| [`handoff`](./skills/handoff/SKILL.md) | **跨会话/跨模型无损交接** | 长会话或重型分析结束后，提纯为 100% 自包含的交接文档，无缝切换新会话或不同模型 |

### 规划、开发与交付门禁
| Skill | 核心能力 | 典型场景 |
| :--- | :--- | :--- |
| [`design-grill`](./skills/design-grill/SKILL.md) | **第一性原理需求/方案拷问** | 写代码前逐枝拷问需求、核心不变量、边界与单向门风险，把返工消灭在动手前 |
| [`spec-build`](./skills/spec-build/SKILL.md) | **基于 Plan / Specs 切片式闭环开发** | 拿着 Plan、规格说明或开发任务列表正式开工，按垂直切片编码、验证并逐条验收 |
| [`repro-tdd`](./skills/repro-tdd/SKILL.md) | **最小复现与行为驱动测试** | 先通过公共接口构造最小红灯复现/行为测试，再最小实现转绿并重构 |
| [`code-review`](./skills/code-review/SKILL.md) | **合并前双轴风险评审** | 合并前检查核心不变量、二/三阶副作用、爆炸半径与单向门风险 |

### 诊断与深度修复
| Skill | 核心能力 | 典型场景 |
| :--- | :--- | :--- |
| [`root-cause`](./skills/root-cause/SKILL.md) | **第一性原理根因分析** | 穿透表象与隐含假设，用可证伪因果链锁定最本质原因（只诊断不改代码） |
| [`deep-fix`](./skills/deep-fix/SKILL.md) | **第一性原理深度修复** | 找根因 + 跨领域最优解对比 + 强制推演一/二/三阶影响（相邻模块、用户行为、复杂度、维护成本）后修复 |

### 项目巡检、Issue 治理与演进复盘
| Skill | 核心能力 | 典型场景 |
| :--- | :--- | :--- |
| [`issue-audit`](./skills/issue-audit/SKILL.md) | **第一性原理项目巡检与去重提单** | 全面审计核心不变量，强制全量搜索 Open/Closed Issue 去重，确认无同类后提交高质量 Issue |
| [`issue-fix`](./skills/issue-fix/SKILL.md) | **近期 Issue 批量聚类与最优修复** | 分析最近 XX 天全部 Issue，聚类共同根因，结合跨领域方案与多阶推演系统性修复 |
| [`code-audit`](./skills/code-audit/SKILL.md) | **代码库历史考古与认知成本审计** | 分析 Git 历史与关键 PR，区分有意设计/历史遗留/过期包袱；模拟“明天入职的高阶工程师”评估认知税并给简化方案 |
| [`pr-retro`](./skills/pr-retro/SKILL.md) | **PR 瓶颈与返工复盘沉淀** | 分析最近 XX 天最慢 PR 与 Bug/返工/回滚共性根因，沉淀为项目规则、自动化门禁或 Skill |

## 安装与使用（全平台通用）

### 1. 通用命令行安装（Cursor / Windsurf / OpenCode / Claude Code / Codex 等）

```bash
npx skills@latest add zhaikr/ez_skill
```

按需只安装单个 Skill：

```bash
npx skills@latest add zhaikr/ez_skill --skill deep-fix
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

或将 `skills/<skill-name>` 复制到项目的 `.claude/skills/` 或 `~/.claude/skills/`。

### 4. Codex（OpenAI）

```bash
codex plugin marketplace add zhaikr/ez_skill
```

每个 Skill 目录均附带 `agents/openai.yaml`，且 `SKILL.md` 仅使用 Codex 允许的通用 Frontmatter 字段（`name`、`description`、`license`、`metadata`）。

### 5. ChatGPT / Claude Web / DeepSeek / HoneyS 等任意 Agent

直接打开对应 `skills/<skill-name>/SKILL.md`，粘贴到 Custom Instructions、System Prompt、Project Knowledge 或自定义 Skill 即可。所有依赖 `git` / `gh` 的技能均内置了**无终端降级模式**，会自动给出本地导出命令供你贴回分析。

## 校验所有 Skill 格式

```bash
npm run validate
```

## License

MIT
