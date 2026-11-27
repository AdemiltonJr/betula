import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const source = await readFile(new URL('./fixtures/2026-11-27-equipe.md', import.meta.url), 'utf8');
const section = html.split('id="equipe"')[1].split('</section>')[0];
const profiles = [...section.matchAll(/<article\b[^>]*class="team-profile"[^>]*>([\s\S]*?)<\/article>/g)].map(m => m[1]);
const text = section.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

test('sete integrantes com retratos e biografias integrais, incluindo Jullyana e Bianca', () => {
  assert.equal(profiles.length, 7);
  for (const line of source.split('\n').slice(2).map(s => s.replace(/^## /, '').trim()).filter(Boolean)) {
    assert.ok(text.includes(line), `Texto ausente: ${line}`);
  }
  for (const [name, image] of [['Jullyana Oliveira', 'team-jullyana.jpg'], ['Bianca Mendes', 'team-bianca-mendes.jpg']]) {
    const profile = profiles.find(p => p.includes(`>${name}</h3>`));
    assert.ok(profile, name);
    assert.ok(profile.includes(`/assets/img/${image}`));
    assert.match(profile, /<p\b/);
  }
});

test('mantém composição institucional escolhida sem controles da alternativa orgânica', () => {
  assert.match(html, /class="hero-split"/);
  assert.match(html, /class="hero-landscape"/);
  assert.match(html, /src="\/assets\/img\/bg-bosque.jpg"/);
  assert.match(section, /class="team-portraits"/);
  assert.doesNotMatch(html, /data-organic-proposal|data-team-rail|data-team-panel|difference-detail|team-bio/);
});
