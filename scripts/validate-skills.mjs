import fs from "node:fs";
import path from "node:path";

const ALLOWED_TOP_LEVEL_KEYS = new Set([
  "name",
  "description",
  "license",
  "metadata",
  "allowed-tools",
]);

const skillsRoot = path.resolve("skills");
const entries = fs
  .readdirSync(skillsRoot, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

let failed = false;

for (const dirName of entries) {
  const skillDir = path.join(skillsRoot, dirName);
  const skillMdPath = path.join(skillDir, "SKILL.md");
  const openaiYamlPath = path.join(skillDir, "agents", "openai.yaml");

  if (!fs.existsSync(skillMdPath)) {
    console.error(`[FAIL] ${dirName}: missing SKILL.md`);
    failed = true;
    continue;
  }

  if (!fs.existsSync(openaiYamlPath)) {
    console.error(`[FAIL] ${dirName}: missing agents/openai.yaml`);
    failed = true;
  }

  const content = fs.readFileSync(skillMdPath, "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    console.error(`[FAIL] ${dirName}: missing YAML frontmatter in SKILL.md`);
    failed = true;
    continue;
  }

  const frontmatter = match[1];
  const topLevelKeys = [];
  let nameValue = null;
  let descriptionValue = null;

  for (const line of frontmatter.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      const idx = line.indexOf(":");
      if (idx === -1) continue;
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      topLevelKeys.push(key);
      if (key === "name") nameValue = val.replace(/^["']|["']$/g, "");
      if (key === "description") descriptionValue = val;
    }
  }

  for (const key of topLevelKeys) {
    if (!ALLOWED_TOP_LEVEL_KEYS.has(key)) {
      console.error(
        `[FAIL] ${dirName}: unsupported frontmatter key "${key}" (breaks cross-agent portability)`
      );
      failed = true;
    }
  }

  if (nameValue !== dirName) {
    console.error(
      `[FAIL] ${dirName}: frontmatter name "${nameValue}" does not match directory name "${dirName}"`
    );
    failed = true;
  }

  if (!descriptionValue) {
    console.error(`[FAIL] ${dirName}: missing description in frontmatter`);
    failed = true;
  }

  console.log(`[OK]   ${dirName}`);
}

if (entries.length === 0) {
  console.error("[FAIL] No skills found under skills/");
  process.exit(1);
}

if (failed) {
  process.exit(1);
}

console.log(`\nValidated ${entries.length} universal skills successfully.`);
