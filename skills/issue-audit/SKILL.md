---
name: issue-audit
description: 从第一性原理全面分析项目核心不变量，发现真正有风险的实质异常；在提交前强制全量搜索 Git 仓库所有已有 Issue（含 Open 与 Closed）进行去重，确认无同类记录后提交高质量、证据充分的新 Issue。
license: MIT
metadata:
  author: zhaikr
  version: "2.0.0"
  compatibility: universal (ChatGPT, Claude, Gemini, DeepSeek, HoneyS, Codex, Cursor)
---

# Issue Audit（第一性原理项目巡检与去重提单）

从第一性原理审视整个项目，找出真正值得修复的实质异常 → **全量检索仓库已有 Issue 严防重复提单** → 对确认全新的问题提交结构化、证据确凿的 Issue。

> 核心原则：**宁缺毋滥，绝不重复提单。**只提交能用代码证据和第一性原理证明真实风险的问题，不提风格挑刺（nitpick）。

## Phase 0：上下文对齐、规模护栏与降级模式
1. 优先读取 `README.md`、`AGENTS.md`、`CLAUDE.md`、`GLOSSARY.md`、`docs/adr/`，明确项目的核心目标与既定约束。
2. **规模护栏（Scope Cap）**：大仓库优先巡检核心业务路径、数据持久化/外部接口边界、鉴权与并发模块，单次聚焦输出最有价值的 **Top 5–10 实质问题**。
3. **无终端降级模式（ChatGPT / DeepSeek / HoneyS 等网页端）**：若无法运行 `gh`，请用户提供已有 Issue 列表（`gh issue list --state all --limit 200 --json number,title,state,url`），完成去重核查后输出可直接创建的 Issue 标题、标签与 Markdown 正文。

## Phase 1：第一性原理全面巡检项目
围绕必须成立的**核心不变量（Invariants）**定向排查：
- **正确性与数据完整性**：边界漏洞、并发竞态、状态机非法转移、静默吞错、数据丢失/损坏。
- **可靠性与资源安全**：资源泄漏、无界增长、缺超时/重试上限、级联故障。
- **安全与权限边界**：输入校验缺失、越权、注入、敏感信息泄露。
- **契约与架构断裂**：类型/文档声明与真实实现严重不符导致必然出错的隐患。

每条候选异常必须附**精确文件路径、行号、触发路径与第一性原理因果证明**；无法证实的一律剔除。

## Phase 2：全量检索已有 Issue 并严格去重
提交前**必须**检索全部 Issue（同时覆盖 `open` 和 `closed`）：
- `gh issue list --state all --limit 200 --json number,title,state,labels,url`
- 对每个候选问题用多组关键词（模块名、符号名、症状词、根因词）二次检索：`gh issue list --state all --search "<keyword>" --json number,title,state,url`

逐条给出明确去重判定：
1. **完全重复（Duplicate）**：已有 Open Issue 覆盖同一根因 → **不新建**（仅标注编号）。
2. **历史已决（Closed / Won't Fix）**：检查关闭理由；无推翻原前提的新证据 → **不新建**。
3. **相关但根因不同（Related）**：可新建，但正文必须显式关联 `#<编号>` 并说明差异。
4. **全新问题（Net-New）**：进入提单阶段。

## Phase 3：高质量 Issue 起草与安全门禁
每个待提交 Issue 必须包含：**直指本质的标题**、**第一性原理根因分析**、**精确代码证据与复现路径**、**影响范围与严重度**、**原则性修复方向**、**去重核查声明**。
- **外部写入门禁**：除非用户明确授权自动提交，否则先输出**去重核查表 + 待提交 Issue 完整草稿**，经用户确认后再执行 `gh issue create`。

## 输出格式

```markdown
## 1. 项目核心不变量与巡检范围
## 2. 候选异常与已有 Issue 去重核查表（问题 / 代码证据 / 已有相关 Issue / 去重结论 / 动作）
## 3. 待提交 / 已提交的 Issue 详情（标题 / 标签 / 正文或链接）
```

## 反模式（严格禁止）
- 禁止不查 `closed` Issue 就新建 Issue。
- 禁止提交命名审美、格式风格等琐碎 Nitpick Issue。
- 禁止没有精确代码路径与触发证据就凭空提单。
