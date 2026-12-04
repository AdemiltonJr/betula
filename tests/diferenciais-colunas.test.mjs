import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
test('diferenciais editoriais preservam cinco blocos abertos e logo original na introdução',()=>{
 const section=html.split('id="como-fazemos"')[1].split('</section>')[0];
 assert.equal((section.match(/data-difference-column/g)||[]).length,5);
 assert.equal((section.match(/<h3\b/g)||[]).length,5);
 assert.doesNotMatch(section,/<svg\b|<button\b|<details\b|\shidden(?:\s|=|>)|reveal/);
 assert.equal((section.match(/<img\b/g)||[]).length,1);
 assert.match(section,/src="\/assets\/img\/emblema-cream-original.png"/);
 for(const title of ['Atendimento personalizado','Versatilidade na atuação','Busca e atração de profissionais','Critério na avaliação','Parceria e acompanhamento']) assert.ok(section.includes(title));
});
