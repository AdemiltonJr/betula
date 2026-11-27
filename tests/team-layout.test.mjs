import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
const component = await readFile(new URL('../src/components/conexoes/TeamPortraits.astro', import.meta.url), 'utf8');
test('desktop distribui sete integrantes em 2–3–2 com colunas iguais', () => {
  assert.match(component, /@media\s*\(min-width:\s*1024px\)/);
  assert.match(component, /grid-template-columns:\s*repeat\(6,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(component, /\.team-profile\s*\{[^}]*grid-column:\s*span 2/);
  for (const [index, column] of [[1, 2], [2, 4], [6, 2], [7, 4]]) {
    assert.match(component, new RegExp(`\\.team-profile:nth-child\\(${index}\\)\\s*\\{[^}]*grid-column:\\s*${column}\\s*\\/\\s*span 2`));
  }
});
test('mobile preserva retratos e corpo de leitura, sem reordenar conteudo', () => {
  assert.match(component, /@media\s*\(max-width:\s*600px\)/);
  assert.match(component, /\.team-profile\s*\{\s*flex-basis:\s*100%;/);
  assert.match(component, /people\.map\(person/);
  assert.doesNotMatch(component, /order:\s*\d|\.sort\(/);
});
