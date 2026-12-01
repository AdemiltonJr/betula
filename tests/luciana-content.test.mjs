import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const source = await readFile(new URL('./fixtures/2026-11-17-texto-novo-luciana.md', import.meta.url), 'utf8');
const text = html.replace(/<[^>]+>/g, ' ').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
// O dono autorizou resumir a abertura em 01/12; demais textos seguem literais.
const approved = source.slice(source.indexOf('## Como trabalhamos')).split('**Jullyana**')[0]
  .split('\n').map(line => line.replace(/^## /, '').replaceAll('**', '').trim()).filter(Boolean);
const oldGeorgia = source.split('**Georgia Frattini**\n')[1].split('\n')[0];

test('preserva literalmente os textos da Luciana fora da abertura resumida por autorizacao', () => {
  // Somente a bio antiga de Georgia foi substituída por nova fonte literal em pendencias-finais.test.
  for (const line of approved.filter(line => line !== oldGeorgia)) assert.ok(text.includes(line), `Texto aprovado ausente: ${line}`);
});

test('preserva as cinco biografias e inclui as duas novas integrantes autorizadas', () => {
  const section = html.split('id="equipe"')[1].split('</section>')[0];
  assert.equal((section.match(/class="team-profile"/g) ?? []).length, 7);
  assert.match(section, />Jullyana Oliveira<\/h3>/);
  assert.match(section, />Bianca Mendes<\/h3>/);
});

test('depoimentos permanecem UTF-8, sem mojibake ou caracteres de substituição', () => {
  assert.match(html.slice(0, 1024), /<meta charset="UTF-8">/);
  const section = html.split('id="depoimentos"')[1].split('</section>')[0];
  assert.doesNotMatch(section, /Ã[§£©ª¡³´µº­]|Â[ ªº]|â€|\uFFFD/);
  for (const word of ['Bétula', 'Seleção', 'organização', 'experiência', 'conexões']) assert.ok(section.includes(word), word);
});
