# Writing Voice Factory

一个 Claude-first、Codex-compatible 的 skill，用来把一个人自己的中文文章，转化成可复用的 writing voice skill，也就是“个人写作风格技能”。

这个 repository 保留了原来的单文件 skill，同时新增了一个 portable Agent Skills package。这个 package 可以上传到 GitHub，可以安装到 Claude Code，也可以适配 Codex，或者被其他能够读取 `SKILL.md` 的 AI tools 复用。

## 它能做什么

`writing-voice-factory` 会引导 AI 完成以下流程：

1. 收集用户真实写过的文章。
2. 检查文章样本是否足够丰富、足够多样。
3. 提取具体的、可执行的写作行为模式。
4. 生成一个 personalized writing voice skill。
5. 优先按照 Claude 的使用方式打包这个 skill，同时提供 Codex/OpenAI metadata 作为可选适配。

生成出来的 writing voice skill 主要用于中文表达型写作，例如 essays、WeChat articles、social media long posts、personal statements、cultural commentary，以及类似的中文长文写作场景。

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

根目录下的 `炼化个人写作风格skill.md` 是原始来源文件，内容没有被修改。相同的原始内容也被归档在 `writing-voice-factory/references/original-skill.md` 中，方便后续 traceability，也就是追溯来源与版本。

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

复制文件夹之后，重启 Claude Code。然后询问：

```text
What Skills are available?
```

这个 skill 应该会以 `writing-voice-factory` 的名称出现。

## Install In Codex

把 skill folder 复制到你的 Codex skills directory：

```bash
mkdir -p ~/.codex/skills
cp -R writing-voice-factory ~/.codex/skills/
```

如果已经设置了 `CODEX_HOME`：

```bash
mkdir -p "$CODEX_HOME/skills"
cp -R writing-voice-factory "$CODEX_HOME/skills/"
```

Codex 也可以使用 `writing-voice-factory/agents/openai.yaml` 作为面向 UI 的 metadata。

## Use With Other AI Tools

打开 `writing-voice-factory/SKILL.md`，然后把里面的内容粘贴为 project instruction、system prompt，或者 reusable prompt preset。

如果目标工具支持 file bundles，建议同时保留 `references/original-skill.md`，这样维护者可以把当前版本和原始版本进行对照。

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

1. 尽可能让 `writing-voice-factory/SKILL.md` 保持在 500 行以内。
2. 保持 generated skill frontmatter 的 portable 特性，只保留 `name` 和 `description`。
3. 不要凭空编造来自用户文章的 quoted examples。
4. 除非你明确想更新 archived source，否则不要编辑 `references/original-skill.md`。
5. 如果你要公开发布这个 repository，需要先检查原始 skill text 中是否包含你不希望公开的 private examples 或 personal phrasing。

## References

* [Claude Code Agent Skills documentation](https://docs.claude.com/en/docs/claude-code/skills)
* [Agent Skills specification](https://agentskills.io/specification)
