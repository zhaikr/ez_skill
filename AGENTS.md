# AGENTS.md

本仓库维护一组跨平台通用的 Agent Skills（位于 `skills/<skill-name>/`）。

## 新增或修改 Skill 规范
1. 每个 Skill 目录必须位于 `skills/<kebab-case-name>/`，且包含 `SKILL.md` 和 `agents/openai.yaml`。
2. `SKILL.md` 顶部的 YAML Frontmatter 必须保持**跨平台最小可移植集**，仅允许使用以下顶级字段：
   - `name`（必须与目录名完全一致）
   - `description`（必须写清触发条件，而非仅写主题）
   - `license`
   - `metadata`
   - `allowed-tools`（可选）
   - 禁止使用仅限单一平台的顶级键（例如 `disable-model-invocation`、`argument-hint`），以免在 Codex 等校验器中报错。
3. 每个 Skill 必须定义清晰的**分阶段门禁流程（Phase 1..N）**、**输出格式**与**反模式清单（Anti-patterns）**，强调可执行的工程纪律而非空泛建议。
4. 修改完成后运行 `npm run validate` 确认所有 Skill 通过校验。
