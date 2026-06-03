# Writing Voice Factory

Claude-first, Codex-compatible skill for turning a person's own Chinese articles into a reusable writing voice skill.

This repository preserves the original single-file skill and adds a portable Agent Skills package that can be uploaded to GitHub, installed in Claude Code, adapted for Codex, or reused by other AI tools that can read `SKILL.md`.

## What It Does

`writing-voice-factory` guides an AI through:

1. Collecting the user's real articles.
2. Checking whether the sample set is large and diverse enough.
3. Extracting concrete, behavioral writing patterns.
4. Generating a personalized writing voice skill.
5. Packaging that generated skill for Claude first, with Codex/OpenAI metadata as an optional adapter.

The generated writing voice skill is intended for Chinese expressive writing: essays, WeChat articles, social media long posts, personal statements, cultural commentary, and similar prose.

## Repository Structure

```text
.
├── README.md
├── REMIND.md
├── 炼化个人写作风格skill.md
└── writing-voice-factory/
    ├── SKILL.md
    ├── agents/
    │   └── openai.yaml
    └── references/
        └── original-skill.md
```

The root `炼化个人写作风格skill.md` is the original source and has not been changed. The same original content is also archived inside `writing-voice-factory/references/original-skill.md` for traceability.

## Install In Claude Code

Personal install:

```bash
mkdir -p ~/.claude/skills
cp -R writing-voice-factory ~/.claude/skills/
```

Project install:

```bash
mkdir -p .claude/skills
cp -R writing-voice-factory .claude/skills/
```

Restart Claude Code after copying the folder. Then ask:

```text
What Skills are available?
```

The skill should appear as `writing-voice-factory`.

## Install In Codex

Copy the skill folder to your Codex skills directory:

```bash
mkdir -p ~/.codex/skills
cp -R writing-voice-factory ~/.codex/skills/
```

If `CODEX_HOME` is set:

```bash
mkdir -p "$CODEX_HOME/skills"
cp -R writing-voice-factory "$CODEX_HOME/skills/"
```

Codex can also use `writing-voice-factory/agents/openai.yaml` as UI-facing metadata.

## Use With Other AI Tools

Open `writing-voice-factory/SKILL.md` and paste it as a project instruction, system prompt, or reusable prompt preset. If the target tool supports file bundles, keep `references/original-skill.md` with it so maintainers can compare against the original.

## Example Prompts

```text
Use writing-voice-factory to turn my articles into a reusable writing voice skill.
```

```text
帮我蒸馏我的文风，生成一个 Claude 可以用、Codex 也能用的 skill。
```

```text
我会分几次贴文章。素材够了以后，请生成完整 GitHub 版本。
```

## Maintenance Notes

- Keep `writing-voice-factory/SKILL.md` under 500 lines when possible.
- Keep the generated skill frontmatter portable: `name` and `description` only.
- Do not invent quoted examples from the user's writing.
- Do not edit `references/original-skill.md` unless you intentionally want to update the archived source.
- If you publish this repository publicly, review whether your original skill text contains any private examples or personal phrasing you do not want online.

## References

- [Claude Code Agent Skills documentation](https://docs.claude.com/en/docs/claude-code/skills)
- [Agent Skills specification](https://agentskills.io/specification)
