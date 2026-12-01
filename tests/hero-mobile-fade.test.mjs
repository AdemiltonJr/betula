import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
test('hero celular aplica fade somente no topo sem alterar base desktop',async()=>{
 const css=await readFile(new URL('../src/styles/institucional.css',import.meta.url),'utf8');
 const mobileRule=css.match(/\.hero-landscape\s*\{[^}]*width:\s*calc\(100% \+ min\(20px, 5vw\)\);([^}]+)\}/)?.[1];
 assert.ok(mobileRule,'Regra final específica da imagem em max-width600 ausente');
 assert.match(mobileRule,/mask-image:\s*linear-gradient\(to bottom, transparent, black 22%\)/);
 assert.doesNotMatch(mobileRule,/to right|black 80%, transparent/);
 const desktop=css.match(/\.hero-landscape\s*\{([^}]+)\}/)[1];
 assert.match(desktop,/mask-image:\s*linear-gradient\(to right, transparent, black 30%\)/);
});
