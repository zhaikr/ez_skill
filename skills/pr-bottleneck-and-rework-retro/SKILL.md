---
name: pr-bottleneck-and-rework-retro
description: 全面分析最近 XX 天内的所有 PR，找出流转最慢的 PR 及卡顿瓶颈；系统复盘近期的 Bug、返工、回滚与重复修改，挖掘背后的共同根因，并将可预防的共性问题沉淀为项目规则、自动化检查或可复用 Skill。
license: MIT
metadata:
  author: zhaikr
  version: "1.0.0"
  compatibility: universal (ChatGPT, Claude, Gemini, DeepSeek, HoneyS, Codex, Cursor)
---

# PR Bottleneck & Rework Postmortem（PR 效能瓶颈与返工根因复盘沉淀）

你的目标不是做一份流水账式的“数据统计周报”，而是**找出研发流转中最拖慢节奏的瓶颈、透视 Bug/返工/回滚背后的共性根因，并把教训固化为项目规则、自动化门禁或 Agent Skill，避免团队反复为同一类错误买单**。

> 核心原则：**只统计发生了什么是无效复盘；把共性根因变成“下次不可能再犯”的护栏，才是有效复盘。**

## 输入参数
- **时间窗口 `XX` 天**：如用户未指定，默认分析 **最近 30 天**，并在开头显式说明所采用的起止日期。

## 强制执行流程（按阶段推进，不可跳步）

### Phase 1：采集最近 XX 天的 PR 与 Git 返工数据
优先使用 `gh` CLI 与 `git` 采集真实记录（无 CLI 权限时提示用户补充导出数据）：
1. **PR 全量数据**：
   - `gh pr list --state all --limit 200 --json number,title,author,createdAt,mergedAt,closedAt,additions,deletions,changedFiles,commits,reviews,labels,url`
   - 按 `createdAt` 或 `mergedAt` 过滤最近 `XX` 天；计算每个 PR 的**周期耗时（Created → Merged/Closed）**、首次 Review 等待时长、修改轮次（commits/reviews 数）与 Diff 规模。
2. **Bug、返工、回滚与重复修改信号**：
   - 回滚记录：`git log --since="<XX> days ago" --grep="revert" -i --oneline`
   - 修复/热修提交：`git log --since="<XX> days ago" --grep="fix\|hotfix\|bug\|oops\|typo\|retry" -i --oneline`
   - 短期高频重复修改文件（Churn Hotspots）：`git log --since="<XX> days ago" --pretty=format: --name-only | sort | uniq -c | sort -rn | head -n 20`
   - 同一模块/文件在短时间内被连续修改或二次返工的 PR 链路。

### Phase 2：最慢 PR 与卡顿瓶颈诊断
1. 列出耗时最长的 **Top 5–10 个 PR**（含耗时、规模、评审轮次）。
2. 逐个深入查看其 PR 评论、提交历史和 CI 状态，把卡顿原因归类（避免只写“审得慢”）：
   - **PR 过大 / 范围失控**：一次混入多个目标，Review 认知负荷过高。
   - **前置对齐缺失**：写完代码才在 Review 阶段爆发架构/需求分歧。
   - **反馈环断裂**：本地无法复现 CI 环境、测试慢或 Flaky Test 导致反复重跑。
   - **评审阻塞 / 所有权不清**：无人认领、关键模块缺少明确 Owner 或文档。
   - **高冲突热点**：多人同时修改耦合度极高的中心文件。

### Phase 3：Bug / 返工 / 回滚的共性根因提炼
不要逐条罗列事件就结束。把最近 `XX` 天的所有 Bug、返工、回滚和重复修改放在一起做横向聚类，从第一性原理提炼 **2–5 个共同的系统性根因**，例如：
- 缺少类型/契约边界导致隐式破坏下游
- 关键路径缺少集成测试或回归基线
- 领域术语/状态流转无单一事实来源（SSOT），人和 Agent 各自理解一套
- 缺少本地/CI 自动检查，靠人工肉眼 Review 抓低级错误

### Phase 4：将可预防问题沉淀为持久化护栏（Rules / Automation / Skills）
针对每一个可预防的共性根因，**直接产出可落地的具体内容**（而不是抽象建议），三选一或组合落地：
1. **项目规则（Project Rules）**：直接给出可写入 `AGENTS.md` / `CLAUDE.md` / `CONTRIBUTING.md` / `.github/pull_request_template.md` 的精确条款。
2. **自动化检查（Automation / Guardrails）**：直接给出具体的 ESLint/Ruff/TypeScript 规则、Git Hook、CI Check 或单元测试模板。
3. **可复用 Skill（Agent Skill）**：若属于高频工作流失误，直接起草一个最小可用的 `SKILL.md` 草案或对现有 Skill 的修订补丁。

> 如果用户允许直接写入仓库，在获得确认后直接提交对应的规则文件/自动化配置/Skill 文件。

## 输出格式

```markdown
## 1. 分析窗口与核心概览（最近 XX 天）
- PR 总数、中位耗时、P90 耗时、Bug/返工/回滚占比

## 2. 最慢 PR 与卡顿瓶颈剖析
| PR | 周期耗时 | 变更规模 | 返工/评审轮次 | 真实卡顿原因 | 优化切入点 |
| :--- | :--- | :--- | :--- | :--- | :--- |

## 3. Bug、返工、回滚与高频修改复盘
- 关键事件聚类（附 PR/Commit 链接）
- 短期高频返工热点文件

## 4. 共同的系统性根因（Core Patterns）
1. **根因一**：...（关联了哪些慢 PR 与返工事件）
2. **根因二**：...

## 5. 沉淀为可落地护栏（Rules / Automation / Skills）
### A. 可直接加入项目规则（AGENTS.md / PR Template）
### B. 可直接接入的自动化门禁（CI / Lint / Test）
### C. 建议沉淀或更新的 Skill
```

## 反模式清单（严格禁止）
- 禁止只输出“本周共合并 X 个 PR，修了 Y 个 Bug”的纯统计流水账。
- 禁止把根因归咎于“开发者粗心/测试不仔细”——那是人的属性，不是系统根因；必须追问“为什么系统允许粗心流到线上”。
- 禁止只给“加强 Code Review”这种空洞建议，必须给出具体的规则条文、自动检查或 Skill 草案。
