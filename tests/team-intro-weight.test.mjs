import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
const css = await readFile(new URL('../src/styles/institucional.css', import.meta.url), 'utf8');
const profiles = await readFile(new URL('../src/components/conexoes/TeamPortraits.astro', import.meta.url), 'utf8');
test('apresentacao da equipe tem peso medio sem alterar as biografias', () => {
  assert.match(css, /\.team-intro\s*\{[^}]*font-weight:\s*500;/);
  assert.doesNotMatch(profiles, /\.team-profile p\s*\{[^}]*font-weight:/);
  assert.match(css, /\.team-intro\s*\{[^}]*max-width:\s*650px/);
});
