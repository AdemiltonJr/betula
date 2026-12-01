import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
const team=await readFile(new URL('../src/components/conexoes/TeamPortraits.astro',import.meta.url),'utf8');
const css=await readFile(new URL('../src/styles/institucional.css',import.meta.url),'utf8');
test('correcao do dono: retratos circulares e biografias centralizadas sem alterar perfis',()=>{
 assert.match(team,/\.team-profile img\s*\{[^}]*border-radius:\s*50%/);
 assert.match(team,/\.team-profile p\s*\{[^}]*text-align:\s*center/);
 assert.equal((html.match(/class="team-profile"/g)??[]).length,7);
});
test('correcao do dono: textura no hero inteiro e imagem com transicao gradual',()=>{
 assert.match(css,/\.institutional-hero::before\s*\{[^}]*bg-depoimentos\.jpg/);
 assert.match(css,/\.hero-landscape\s*\{[^}]*mask-image:\s*linear-gradient/);
 const desktopMasks = [...css.matchAll(/mask-image:\s*([^;]+);/g)].slice(0, 2);
 assert.equal(desktopMasks.length, 2);
 for (const [, mask] of desktopMasks) {
   assert.equal((mask.match(/linear-gradient/g) ?? []).length, 1, 'Somente um degrade horizontal no desktop/tablet');
   assert.match(mask, /to right/);
   assert.doesNotMatch(mask, /to bottom|to top|black 92%, transparent/);
 }
 assert.match(css,/100svh/);
 assert.match(css,/max-height:\s*750px/);
});
test('correcao do dono: fechamento explicitamente empresarial e escala menor',()=>{
 const closing=html.split('id="contato"')[1].split('</section>')[0];
 assert.ok(closing.includes('Encontre os profissionais que sua empresa precisa.'));
 assert.ok(closing.includes('Quero contratar para minha empresa'));
 assert.doesNotMatch(closing,/sobre a sua contratação/);
 assert.match(css,/\.closing h2\s*\{[^}]*font-size:\s*clamp\(28px,\s*3vw,\s*40px\)/);
});
