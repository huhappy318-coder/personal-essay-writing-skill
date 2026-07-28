# Writing Voice Factory maintenance notes

## Product contract

This repository contains an installable skill that distills a user's real Chinese writing into reusable behavioral rules. It does not contain or need users' source articles, credentials, generated user skills, or claims of perfect stylistic replication.

## Source of truth

- Portable package: `writing-voice-factory/SKILL.md`
- Optional UI metadata: `writing-voice-factory/agents/openai.yaml`
- Original long-form source: `炼化个人写作风格skill.md`
- Provenance note: `writing-voice-factory/references/original-skill.md`
- Structure test: `tests/package.test.mjs`

## Verify

```bash
node --test tests/package.test.mjs
```

Before release, confirm the package directory, metadata, and provenance note exist; then read the README to ensure its install path and claims still match the committed layout.

## Privacy rules

- Never commit user articles, personal quotations, private names, or generated voice skills.
- Use only real quotations supplied by the user in a generated skill; do not invent examples to fill missing evidence.
- Keep generated skill names lowercase and hyphenated.
