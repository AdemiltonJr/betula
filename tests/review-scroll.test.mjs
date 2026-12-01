import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('trechos de depoimentos ficam inteiros e sem caixa de rolagem ou expansor', async () => {
  const component = await readFile(new URL('../src/components/conexoes/CandidateReviews.astro', import.meta.url), 'utf8');
  const rule = component.match(/\[data-enhanced\] \.review-reading\s*\{([^}]+)\}/)?.[1];
  assert.ok(rule, 'Regra da área de leitura ausente');
  assert.match(rule, /height:\s*auto/);
  assert.match(rule, /overflow:\s*visible/);
  assert.doesNotMatch(component, /data-review-toggle|data-review-complete/);
});
