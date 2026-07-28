---
name: writing-voice-factory
description: Build a reusable Chinese writing-voice skill from a user's own articles. Use when the user asks to distill their writing style, create a personal writing skill, or write in their established Chinese voice.
---

# Writing Voice Factory

Turn a user's own Chinese writing into an installable `SKILL.md`. Capture observable writing behavior; do not imitate an imagined personality or invent source examples.

## 1. Collect material

Ask for real articles when no samples are available. Suggest at least three pieces, roughly 500 Chinese characters each, from more than one subject or mood. The user may provide them over multiple messages; do not ask them to pre-sort the material.

Before generating a voice skill, assess four conditions:

| Condition | Minimum evidence |
| --- | --- |
| Volume | Three pieces or about 5,000 Chinese characters combined |
| Range | More than one repeated format or topic |
| Tone | At least one personal, emotional, or opinionated passage |
| Patterns | Eight or more observable writing behaviors |

If evidence is insufficient, name the missing kind of material specifically. For example, ask for a personal or opinionated piece when all samples are product introductions. If the user has no more material, proceed with an explicitly partial skill rather than making up patterns.

## 2. Analyze privately

Identify concrete, reusable behavior in these dimensions:

- sentence length, rhythm, punctuation, and paragraph breaks;
- opening and closing moves;
- self-reference and emotional disclosure;
- metaphor sources and vocabulary choices;
- argument structure, reader address, transitions, and repeated formulas.

For each pattern, keep a real sentence from the supplied material when one is available. Do not fabricate quotations. Do not expose the full internal analysis unless the user asks for it.

## 3. Generate the user's skill

Ask for a lowercase-hyphenated pen name if none is supplied. Return one complete `SKILL.md` in a fenced Markdown block using this contract:

```markdown
---
name: [penname]-writing-voice
description: Generate Chinese expressive writing in [penname]'s established voice. Use for essays, WeChat articles, personal statements, long social posts, and cultural commentary; do not use for code, technical documentation, data analysis, or translation-only work.
---

# [Penname] Writing Voice

[Two or three specific sentences describing the voice.]

## Operating procedure

1. Confirm that the task is Chinese expressive writing.
2. Apply at least five rules from the personal rules below.
3. Remove all listed AI traces.
4. Run the final self-check silently.
5. Return only the finished writing unless notes are requested.

## Personal style rules

**Rule 1.** [Describe one observable behavior in imperative form.]
Example: "[Use a real quotation only when available.]"

[Create 10–15 concrete rules. Each rule describes behavior, not an adjective.]

## AI traces to remove

- Avoid reverse-parallel phrasing such as “不是 X，而是 Y”.
- Avoid staged rhetorical Q&A and generic transitions.
- Avoid fake expert attribution and unsupported factual claims.
- Avoid ornamental endings and inflated claims.
- Do not over-fragment every sentence for artificial rhythm.

## Final self-check

1. At least five personal rules are visible in a substantial piece.
2. No invented quote, source, or personal fact remains.
3. Abstract claims land in a named person, object, scene, or action.
4. The final paragraph is not a generic motivational conclusion.
```

Then explain that the user should save it as `[penname]-writing-voice/SKILL.md`, place the folder in their compatible AI tool's skills directory, and restart the tool if it caches skills.

## Safety and privacy

- Treat supplied writing as private unless the user states it is public.
- Never put a user's source articles or private quotations into this repository.
- Do not claim the generated skill can reproduce a voice perfectly; call out conflicting or thin evidence.
