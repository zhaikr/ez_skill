---
name: code-audit
description: 深入分析代码库的 Git 历史、关键 PR 与架构演变，区分有意设计、历史遗留与已过期问题的包袱，识别可安全移除的代码；并模拟“明天入职的高阶工程师”评估认知成本，定位命名混乱、抽象过度、职责不清与隐性上下文陷阱，给出简化方案。
license: MIT
metadata:
  author: zhaikr
  version: "2.0.0"
  compatibility: universal (ChatGPT, Claude, Gemini, DeepSeek, HoneyS, Codex, Cursor)
---

# Code Audit（代码库历史考古与认知成本审计）

完成两项深度架构体检：
1. **Git 历史考古**：看清代码库“为何长成今天这样”，区分有意设计、历史遗留与已过期问题的包袱，识别可安全移除的代码。
2. **新人认知成本审计**：化身**明天入职、零项目背景但能力极强的高阶工程师**，评估理解成本，揪出高认知税代码并给可执行简化方案。

> 核心原则：**尊重切斯特顿的栅栏（Chesterton's Fence）**——建议删除任何奇怪代码前，先用 Git 历史查明当初为何引入、原问题今天是否还存在。

## Phase 0：上下文对齐与规模护栏
1. 优先读取 `README.md`、`AGENTS.md`、`CLAUDE.md`、`GLOSSARY.md`、`docs/adr/`。
2. **规模护栏（Scope Cap）**：面对大型仓库，先扫描全库目录与变更热点，**聚焦 Top 10–15 热点/核心模块深挖**（或按用户指定的子目录执行），避免走马观花。
3. **无终端降级模式（ChatGPT / DeepSeek / HoneyS 等网页端）**：若无法运行 `git`，请用户在本地执行以下命令并贴回输出：
   ```bash
   git log --oneline --decorate -n 80
   git log --pretty=format: --name-only | sort | uniq -c | sort -rn | head -n 30
   git log --merges --oneline -n 40
   ```

## Phase 1：Git 历史与架构演变考古
采集真实历史证据：
- 里程碑与关键合并：`git log --oneline --decorate -n 100`、`git tag --sort=-creatordate`、`git log --merges --oneline -n 50`
- 高频变更热点：`git log --pretty=format: --name-only | sort | uniq -c | sort -rn | head -n 30`
- 历史妥协线索：`git log --stat --grep="refactor\|migrate\|legacy\|workaround\|compat\|hack\|temp" -i -n 40`
- 提炼 3–5 个关键架构拐点。

## Phase 2：设计意图三维分类（必须附 Commit/PR 证据）
1. **有意为之的核心设计（Load-Bearing）**：至今仍在保护真实约束；切勿误删，建议补 ADR/注释。
2. **历史遗留（Historical Legacy）**：半途而废的迁移、两套并存模式、早期原型妥协。
3. **为已不存在的问题引入的包袱（Phantom-Problem Artifacts）**：已下线业务分支、旧依赖/旧环境兼容垫片（shim）、已被替代的过期开关。

## Phase 3：可安全移除的历史包袱清单
按风险等级（**低 / 中 / 高**）列出具体清理目标，每条必含：精确路径、引入 Commit/PR 背景、确认已过期的理由、移除前验证步骤（引用搜索/测试/观测）。

## Phase 4：“明天入职的高阶工程师”认知成本审计
以零背景高阶工程师视角评分，逐项定位具体文件与符号：
- **命名混乱**：同名异义、异名同义、缩写黑话、名不副实。
- **抽象过度**：浅层透传套娃（Factory/Manager/Service 多层跳转只做一件事）。
- **职责不清**：上帝类/巨型文件、UI/业务/存储混杂、牵一发动全身。
- **强依赖隐性上下文**：依赖口头约定、隐式调用顺序、全局副作用或魔法字符串。

## Phase 5：可执行简化路线图
按收益/成本比分为 **Quick Wins（1–2 天低风险减负）** 与 **中期结构加深（收敛为深模块）**，给出具体“现状 → 简化后形态 → 预期降低的认知成本 → 风险”。若证据不足以判断某模块是否仍被外部使用，显式标注并向用户确认。

## 输出格式

```markdown
## 1. 架构演变时间线与变更热点
## 2. 设计意图三维分类（有意设计 / 历史遗留 / 已过期问题包袱）
## 3. 可安全移除的历史包袱清单（路径 / 来源 / 过期理由 / 风险 / 验证步骤）
## 4. 新人高阶工程师认知成本评估（总评 + 四类认知税清单）
## 5. 分阶段简化路线图（Quick Wins + 结构加深）
```

## 反模式（严格禁止）
- 禁止不查 Git 历史就凭直觉断定代码“可以安全删除”。
- 禁止给泛泛口号（如“加强解耦”），必须落实到具体文件、符号与调用链。
- 禁止用更复杂的新抽象来“简化”旧代码。
