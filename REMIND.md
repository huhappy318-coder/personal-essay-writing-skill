# REMIND

Short checklist for maintaining and using this repository.

## Before Uploading To GitHub

- Confirm `炼化个人写作风格skill.md` is still the untouched original.
- Confirm `writing-voice-factory/references/original-skill.md` exists as the archived copy.
- Confirm `writing-voice-factory/SKILL.md` starts with valid YAML frontmatter.
- Confirm the skill folder name matches the frontmatter name: `writing-voice-factory`.
- Remove any private writing samples before making the repository public.

## When Using The Skill

- Start by asking for the user's real articles if no samples are provided.
- Require enough material before generating a voice skill: ideally 3+ pieces or 5000+ Chinese characters.
- Extract behavioral rules, not adjectives.
- Quote only real sentences from the user's samples.
- If the user's style is inconsistent, say that directly and generate a partial but honest skill.

## Generated Skill Rules

- Claude gets priority: output a normal `SKILL.md` directory first.
- Codex compatibility comes through `agents/openai.yaml`.
- Other AI tools can use the same `SKILL.md` as a project instruction.
- Keep generated skill names lowercase with hyphens only.
- Keep generated frontmatter simple: `name` and `description`.

## Smoke Test Prompts

```text
我想做一个属于自己的写作 skill。
```

```text
帮我蒸馏我的文风，我会分几次贴文章。
```

```text
根据这些文章生成一个 Claude 优先、Codex 也能用的写作风格 skill。
```
