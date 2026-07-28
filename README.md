# Writing Voice Factory

Writing Voice Factory turns a user's own Chinese articles into a reusable writing-voice skill. It is designed for essays, WeChat articles, long social posts, personal statements, and cultural commentary.

It does not invent quotations, infer a personality from thin evidence, or use the resulting voice for code, technical documentation, data analysis, or translation-only tasks.

## Install

The portable package is committed at [`writing-voice-factory/`](writing-voice-factory/).

```bash
cp -R writing-voice-factory ~/.claude/skills/
# or copy the same folder to your tool's configured skills directory
```

Restart the tool if it caches skills, then ask it to distill your writing voice from articles you provide.

## Package layout

```text
writing-voice-factory/
├── SKILL.md                 # installable instructions
├── agents/openai.yaml       # optional UI metadata
└── references/original-skill.md
```

The original long-form source remains at [`炼化个人写作风格skill.md`](./炼化个人写作风格skill.md). The reference file records that relationship rather than duplicating the original, so the repository has one clear archival source.

## Expected workflow

1. Provide real writing samples, ideally three or more across different topics or moods.
2. Let the skill identify concrete, evidence-based patterns.
3. Choose a pen name.
4. Save the generated `[penname]-writing-voice/SKILL.md` and install that resulting folder.

Do not publish raw personal articles or private quotations in this repository.

## Verify the package

Node.js 20+ is sufficient; no dependency install is required.

```bash
node --test tests/package.test.mjs
```

## License

MIT. See [LICENSE](LICENSE).
