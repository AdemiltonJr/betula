import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
const source=await readFile(new URL('../src/components/conexoes/CompactDifferences.astro',import.meta.url),'utf8');
const fixture=JSON.parse(await readFile(new URL('./fixtures/2026-12-04-diferenciais.json',import.meta.url),'utf8'));
test('diferenciais preservam integralmente os cinco textos da referência',()=>{
 const section=html.split('id="como-fazemos"')[1].split('</section>')[0];
 const text=section.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
 assert.equal(fixture.length,5);
 for(const [title,paragraph] of fixture){assert.ok(text.includes(title));assert.ok(text.includes(paragraph));}
});
test('hero mantém redação real com quebra explícita depois de profissionais',()=>{
 assert.match(html,/Desde 2012, conectamos empresas a profissionais<br[^>]*> alinhados à sua cultura e às necessidades de cada posição\./);
});
test('composição editorial não restaura grade de cinco colunas, células ou sanfonas',()=>{
 assert.match(source,/grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
 assert.doesNotMatch(source,/subgrid|repeat\(5|border-left|border-bottom|<details|<button/);
 assert.match(source,/\.quad-intro \{[^}]*padding-block: 64px/);
});
