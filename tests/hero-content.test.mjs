import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const fixture = await readFile(new URL('./fixtures/2026-12-01-hero-enxuto.md', import.meta.url), 'utf8');
const paragraphs = fixture.split('## Instruções')[0].split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#'));
const hero = html.match(/<section\b[^>]*data-hero[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
const text = s => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
test('abertura enxuta contém localização, título e a frase autorizada em ordem', () => {
  let previous = -1;
  for (const paragraph of paragraphs) {
    const index = text(hero).indexOf(paragraph);
    assert.ok(index > previous, `Falta na abertura ou fora de ordem: ${paragraph}`);
    previous = index;
    assert.equal(text(html).split(paragraph).length - 1, 1, `Texto duplicado: ${paragraph}`);
  }
  assert.equal((hero.match(/<p\b/g) ?? []).length, 1);
  assert.equal((hero.match(/<a\b/g) ?? []).length, 1);
});
test('remove o rótulo redundante e mantém navegação Quem somos e equipe', () => {
  assert.doesNotMatch(hero, /<span[^>]*>Recrutamento (?:&amp;|&) seleção<\/span>/i);
  assert.doesNotMatch(hero, /Campinas · Atendimento em todo o Brasil/);
  assert.match(html, /id="experiencia"/);
  assert.match(html, /href="#equipe"/);
});
