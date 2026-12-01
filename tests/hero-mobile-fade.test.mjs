import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
test('hero celular fica centralizado de ponta a ponta e sem fade, desktop preservado',async()=>{
 const css=await readFile(new URL('../src/styles/institucional.css',import.meta.url),'utf8');
 const mobileRule=css.match(/\.hero-landscape\s*\{[^}]*width:\s*calc\(100% \+ 40px\);([^}]+)\}/)?.[1];
 assert.ok(mobileRule,'Regra móvel da imagem em largura da tela ausente');
 assert.match(mobileRule,/mask-image:\s*none/);
 assert.match(mobileRule,/justify-self:\s*center/);
 assert.match(mobileRule,/min-width:\s*0/);
 assert.doesNotMatch(mobileRule,/linear-gradient/);
 const desktop=css.match(/\.hero-landscape\s*\{([^}]+)\}/)[1];
 assert.match(desktop,/mask-image:\s*linear-gradient\(to right, transparent, black 30%\)/);
});
