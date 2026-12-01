import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { processMoments, team } from '../src/data/site.ts';
const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const text = s => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

test('reuniao 01dez: etapas preservam somente titulos e resumos, sem expansores', () => {
  const section = html.split('id="processo"')[1].split('</section>')[0];
  assert.doesNotMatch(section, /<details\b|O que acontece nessa etapa/);
  for (const step of processMoments) {
    assert.ok(text(section).includes(step.title));
    assert.ok(text(section).includes(step.summary));
  }
});
test('reuniao 01dez: FAQ e seletor redundante ficam fora do lancamento', () => {
  assert.doesNotMatch(html, /id="faq-title"|id="hiring-title"|<section\b[^>]*data-hiring/);
  assert.doesNotMatch(html, /href="#atuacao"/);
  assert.match(html, /id="contato"/);
});
test('reuniao 01dez: canais de empresas e candidatos aparecem apenas no rodape', () => {
  assert.equal((html.match(/>Para empresas<\/h2>/g) ?? []).length, 1);
  assert.equal((html.match(/>Para candidatos<\/h2>/g) ?? []).length, 1);
  assert.doesNotMatch(html, /class="contact-audiences"/);
  assert.equal((html.match(/mailto:curriculo@betularh.com.br/g) ?? []).length, 1);
});
test('reuniao 01dez: Bianca assume segunda linha e Keila desce, sem alterar biografias', () => {
  assert.deepEqual(team.map(p => p.name), ['Luciana Alvim','Vanessa Luiz','Elaine Souza','Georgia Frattini','Bianca Mendes','Keila Assis','Jullyana Oliveira']);
});
test('correcao direta posterior: depoimentos usam paragraphs integrais sem ler completo', () => {
  const section = html.split('id="depoimentos"')[1].split('</section>')[0];
  assert.doesNotMatch(section, /data-review-toggle|data-review-complete|Ler avaliação completa/);
  assert.equal((section.match(/data-review-body/g) ?? []).length, 6);
  assert.doesNotMatch(section, /data-review-excerpt/);
});
