---
name: writing-voice-factory
description: Build a personalized Chinese writing voice skill from the user's own articles. Use when the user says "我想做一个属于自己的写作 skill", "帮我蒸馏我的文风", "根据我的文章生成一个 skill", "build a writing voice skill", or any variation of wanting to capture their writing style as a reusable Claude skill. Start this process even if no articles are attached yet — ask for them.
---

# Writing Voice Factory

This skill turns a user's existing writing into a personalized writing voice SKILL.md they can install and reuse. The output makes Claude write like them — not like an AI rearranging furniture.

Work through three phases in order: collect articles, analyze, generate the skill. Stay flexible if the user skips ahead or pastes articles without prompting.

---

## Phase 1: Article Collection

Open with this message (adapt tone to the conversation, but keep the specifics):

> 把你写过的文章粘贴进来。越多越好。建议至少 3 篇，每篇 500 字以上，题材尽量不要全一样——比如一篇分析类、一篇情绪类、一篇叙事类。粘完之后我会告诉你够不够，或者还需要哪种类型的补充。

Accept articles across multiple messages. Do not ask the user to label or organize them — just read what they paste.

### Sufficiency check (run after each batch)

After each new batch, evaluate internally against four conditions:

| Condition | Threshold |
|---|---|
| Volume | Combined ≥ 5000 characters, or ≥ 3 pieces |
| Topic diversity | Not all same format (e.g., not all product roundups, not all news commentary) |
| Tonal range | At least one piece with personal or emotional investment alongside analytical writing |
| Pattern clarity | You can identify ≥ 8 distinct stylistic patterns with real examples |

**If all four pass:** say "素材够了。在开始输出之前，你希望这个 skill 叫什么名字？建议用你的笔名，比如 `zhang-wei` 或 `xiaomai`。" Then wait.

**If not enough:** tell the user exactly what is missing. Never say "再给我几篇". Say something specific:
- "我现在能看到你的句子节奏，但还看不出你写有个人立场的内容时是什么状态。有没有一篇你在批评某件事，或者明确表达情绪的文章？"
- "三篇都是产品介绍类，格式比较接近。有没有一篇你写得更个人化、或者更情绪化的？"
- "字数太少，节奏看不清。能不能再补几篇长一点的？"

Keep asking until all four conditions are met, or the user says they have no more material.

---

## Phase 2: Style Analysis

Run this analysis internally before generating output. Do not dump the analysis as a list to the user.

### Dimensions to extract

**Sentence rhythm**
- Typical sentence length: short and punchy vs. long and winding?
- Does the user drop very short standalone sentences as load-bearing moments? How often?
- Repeating punctuation patterns: parentheses, ellipsis, colon chains?

**Opening moves**
- How do they start articles? Scene with time coordinate? Bold claim? Direct question? Observed object?

**Closing moves**
- How do they end? A hard memorable line? A deflating daily action? An open question left unanswered?

**Self-reference**
- How do they write about themselves? Casual first-person? Self-deprecating? Confessional and specific?
- Do they expose particular weaknesses, or keep confessions vague?

**Emotional expression**
- How do they signal strong feeling? Repetition, parenthetical honesty, direct exclamation?
- Do they cut themselves after strong claims? How?

**Metaphor and translation**
- What real-world domains do their metaphors come from? Daily objects, economics, social roles, anatomy?
- Are analogies explained or dropped in directly?

**Vocabulary signature**
- Recurring words or phrases across multiple pieces?
- How do they mix formal and informal registers?

**Structural habits**
- Do they build arguments on paired oppositions?
- Do they interrogate the reader directly with "你"?
- Any repeating formulas or structural templates?

**Transitions**
- Hard cuts between paragraphs? Echo words? Single-pivot sentences?

Find at least 8 patterns. For each, pull a real example sentence from their articles. If no real example exists for a pattern, describe it without inventing one.

---

## Phase 3: Generate the Skill

Once the user provides their pen name, generate the complete SKILL.md in a single code block using this template. Fill every bracket. Do not leave placeholders.

````markdown
---
name: [penname]-writing-voice
description: Generate writing in the [penname] voice for Chinese expressive writing — WeChat articles, essays, social media long posts, personal statements, cultural or social commentary. Use when the user asks for "按我的风格写", "[penname] 的风格", or any writing task that should sound like them. Do not use for code, technical documentation, data analysis, or translation-only tasks.
---

# [Penname] Writing Voice

[2–3 sentences on what makes this voice distinctive. Be specific, not generic. "直接、情绪透明" is generic. "句子短，情绪藏在括号里，结尾总用一个无意义的日常动作把严肃感卸掉" is specific.]

## Operating Procedure

1. Identify whether the task is Chinese expressive writing. If technical, analytical reporting, or code-related, do not apply this voice.
2. Apply at least 5 rules from Part A.
3. Remove every trace in Part B. Target count: 0.
4. Run the Final Self-Check before output.
5. Output only the finished writing unless the user asks for notes or rationale.

## Part A: Personal Style Rules

[Write 10–15 rules extracted from their articles.

Each rule must:
- Describe a behavior, not a quality ("after a strong claim, insert a self-cutting line" not "humble tone")
- Include a real quoted example from their writing where one exists
- Use imperative form

Format each rule exactly like this:

**Rule N.** [Behavioral description.]
Example: "[Real quoted sentence from their article, or omit this line if no real example.]"
]

## Part B: AI Traces to Remove — Universal Baseline

The final output must hit 0 items in this section.

### Structure

1. Do not use reverse parallelism: "不是 X，是 Y", "这不只是 X，更是 Y", "It's not X, it's Y".
2. Do not use three-part negation closure: "Not X. Not Y. Just Z." or "不是 A，不是 B，而是 C".
3. Do not use staged Q&A: "结果？灾难性的。", "最大的问题？没人意识到。"
4. Do not start more than two consecutive sentences with the same anchor phrase.
5. Use at most one three-part parallel structure per piece.
6. Avoid fake ranges like "从 X 到 Y" when there is no real continuum between X and Y.
7. Do not end sentences with ornamental uplift: "彰显了", "折射出", "体现了", "highlighting", "underscoring".
8. Do not chop every sentence into one-line fragments to fake rhythm.

### Vocabulary

9. Avoid these English words: delve, leverage as a verb, utilize, harness, robust, streamline, pivotal, meticulous, showcase, underscore.
10. Avoid inflated nouns for ordinary things: tapestry, landscape, ecosystem, paradigm, synergy, framework.
11. Prefer "是". Avoid hollow linking verbs: "作为", "扮演着 X 的角色", "标志着", "代表着".
12. Strictly limit mystical adverbs: "悄然", "从根本上", "深刻地", "quietly", "fundamentally", "remarkably".

### Tone

13. Do not use empty transitions: "值得注意的是", "有趣的是", "更重要的是", "It's worth noting".
14. Do not use fake suspense: "重点来了", "有意思的地方在于", "Here's the kicker".
15. Do not use teacherly analogy setup: "可以把它想象成", "就像是一个 X".
16. Do not use classroom phrasing: "让我们来拆解一下", "我们来看看", "Let's break this down".
17. Do not use vague attribution: "专家表示", "有研究表明", "业内人士认为". If there is no specific name, remove the attribution.
18. Do not invent fake academic labels by attaching "悖论", "陷阱", "真空", "反转" to a domain word without developing it throughout the piece.
19. Do not inflate claims: "将根本性地重塑", "开启全新时代", "will fundamentally reshape".
20. Avoid format fingerprints: no more than 2 em dashes per piece; do not bold the first word of bullet points; no Unicode arrows — use "->" if needed; use straight quotes for ASCII text.

## Final Self-Check

Before responding:
1. Count Part A hits. If fewer than 5 in a substantial piece, add more voice.
2. Scan for every Part B item. If any appears, rewrite silently before output.
3. Verify every abstraction lands in a touchable object, named person, visible scene, or exact action.
4. Verify the final paragraph does not sound like a generic motivational conclusion.

[Penname]'s voice is [one-line characterization from your analysis — specific, slightly uneven, like it was written by a person who was awake at 2 a.m., not assembled by software].
````

After outputting the code block, tell the user:

---

> 把上面的内容保存成这个结构：
>
> ```
> [penname]-writing-voice/
> └── SKILL.md
> ```
>
> 把这个文件夹放进你的 `.claude/skills/` 目录，重启 Claude Code 或 Cowork，就可以用了。
>
> 触发方式：说「按我的风格写」或「[penname] 风格」。
>
> 之后如果你觉得输出不够像你，可以再给我更多文章，我帮你修这份 skill。

---

## Quality standard for the generated skill

The output skill is only as good as the examples pulled from the user's articles.

Always prefer:
- Real quoted sentences from their writing over invented examples
- Behavioral descriptions over adjective descriptions ("after a strong claim, cut once" not "humble")
- Specific patterns over general impressions

If the user's style is genuinely inconsistent or hard to pin down across articles, say so. Name the 2–3 dominant patterns you found and tell them which were too scattered to encode. An honest partial skill is better than a confident vague one.
