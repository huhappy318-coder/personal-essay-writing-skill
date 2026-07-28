import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('the documented portable skill package has valid metadata and source provenance', async () => {
  const [skill, metadata, provenance] = await Promise.all([
    readFile(new URL('../writing-voice-factory/SKILL.md', import.meta.url), 'utf8'),
    readFile(new URL('../writing-voice-factory/agents/openai.yaml', import.meta.url), 'utf8'),
    readFile(new URL('../writing-voice-factory/references/original-skill.md', import.meta.url), 'utf8'),
  ]);

  assert.match(skill, /^---\r?\nname: writing-voice-factory\r?\n/m);
  assert.match(metadata, /name: Writing Voice Factory/);
  assert.match(provenance, /炼化个人写作风格skill\.md/);
});
