---
name: pr-retro
description: 全面分析最近 XX 天内所有 PR，找出最慢的 PR 及卡顿优化点；系统复盘近期的 Bug、返工、回滚与重复修改，挖掘共同根因，并将可预防的共性问题沉淀为项目规则、自动化门禁或可复用 Skill。
license: MIT
metadata:
  author: zhaikr
  version: "2.0.0"
  compatibility: universal (ChatGPT, Claude, Gemini, DeepSeek, HoneyS, Codex, Cursor)
---

# PR Retro（PR 效能瓶颈与返工根因复盘沉淀）

不做流水账式数据统计，而是**找出最拖慢流转的 PR 卡顿点 → 穿透 Bug/返工/回滚背后的共同根因 → 把教训沉淀成项目规则、自动化门禁或 Skill，避免反复为同类问题买单**。

> 核心原则：**只统计发生了什么是无效复盘；把共性根因固化为“下次不可能再犯”的护栏，才是有效复盘。**

## Phase 0：时间窗口、上下文与降级模式
1. **时间窗口 `XX` 天**：用户未指定时默认 **最近 30 天**，开头明确标注起止日期。
2. 优先读取 `AGENTS.md`、`CLAUDE.md`、`CONTRIBUTING.md`、`.github/` 下的模板与 CI 配置，了解现有护栏。
3. **规模护栏（Scope Cap）**：先拉取窗口内全量元数据算指标，再深挖 **Top 5–10 最慢 PR** 与 **Top 5–10 返工/回滚事件**，避免上下文溢出。
4. **无终端降级模式（ChatGPT / DeepSeek / HoneyS 等网页端）**：若无法运行 `gh`/`git`，请用户执行并贴回：
   ```bash
   gh pr list --state all --limit 100 --json number,title,author,createdAt,mergedAt,closedAt,additions,deletions,changedFiles,url
   git log --since="30 days ago" --grep="revert\|fix\|hotfix" -i --oneline
   git log --since="30 days ago" --pretty=format: --name-only | sort | uniq -c | sort -rn | head -n 20
   ```

## Phase 1：采集 PR 流转与返工信号
- **PR 全量数据**：`gh pr list --state all --limit 200 --json number,title,author,createdAt,mergedAt,closedAt,additions,deletions,changedFiles,commits,reviews,labels,url`，计算周期耗时（Created → Merged/Closed）、首次 Review 等待、修改轮次与 Diff 规模。
- **返工/回滚/热点信号**：
  - 回滚：`git log --since="<XX> days ago" --grep="revert" -i --oneline`
  - 修复/热修：`git log --since="<XX> days ago" --grep="fix\|hotfix\|bug\|oops\|retry" -i --oneline`
  - 高频重复修改文件：`git log --since="<XX> days ago" --pretty=format: --name-only | sort | uniq -c | sort -rn | head -n 20`

## Phase 2：最慢 PR 与卡顿瓶颈剖析
深挖耗时最长的 Top 5–10 个 PR，结合评论、提交轮次与 CI 记录定位真实卡顿原因（不写“审得慢”）：
- PR 过大 / 混杂多目标，Review 认知负荷过高
- 前置对齐缺失，写完代码才在 Review 爆发方案分歧
- 本地/CI 反馈环断裂（Flaky Test、环境不一致、构建慢）
- Owner 不清或核心高耦合文件冲突频发

## Phase 3：Bug / 返工 / 回滚的共性根因提炼
横向聚类所有 Bug、返工、回滚与高频返工热点，从第一性原理提炼 **2–5 个共同系统根因**（追问“为什么系统允许错误流到下游”，绝不归咎于“开发者粗心”）。

## Phase 4：沉淀为可落地护栏（Rules / Automation / Skills）
针对每条可预防根因，直接给出可复制应用的产出：
1. **项目规则**：可直接合入 `AGENTS.md` / `CLAUDE.md` / PR 模板的精确条款。
2. **自动化门禁**：具体的 Lint/类型规则、Pre-commit Hook、CI Check 或测试断言模板。
3. **可复用 Skill**：针对高频流程失误，起草新 `SKILL.md` 草案或对现有 Skill 的修订补丁。

> 若用户授权直接写入仓库，确认后直接落地对应文件并验证。

## 输出格式

```markdown
## 1. 分析窗口与核心概览（最近 XX 天）
## 2. 最慢 PR 与卡顿瓶颈表（PR / 周期耗时 / 规模 / 返工轮次 / 真实卡顿原因 / 优化点）
## 3. Bug、返工、回滚与高频修改聚类
## 4. 共同的系统性根因（Core Patterns）
## 5. 可落地护栏沉淀（项目规则 / 自动化门禁 / Skill 草案）
```

## 反模式（严格禁止）
- 禁止只输出“合并了 X 个 PR、修了 Y 个 Bug”的纯统计流水账。
- 禁止把根因写成“测试不仔细/人工疏忽”。
- 禁止只给“加强评审”等空洞口号，必须产出具体规则条文、自动检查或 Skill 草案。
