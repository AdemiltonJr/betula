import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
const section=html.split('id="como-fazemos"')[1].split('</section>')[0];
test('alternativa mostra cinco faixas e desenhos, sem esconder nenhum diferencial',()=>{
 assert.equal((section.match(/data-difference-row/g)||[]).length,5);
 assert.equal((section.match(/data-difference-drawing/g)||[]).length,5);
 assert.equal((section.match(/<h3\b/g)||[]).length,5);
 assert.doesNotMatch(section,/<button\b|<details\b|\shidden(?:\s|=|>)|reveal|tabindex|data-process-step/);
 for(const text of [
 'Compreendemos as particularidades de cada empresa, considerando a cultura organizacional, o perfil da vaga e as expectativas da contratação.',
 'Atendemos empresas de diferentes portes e segmentos, conduzindo processos seletivos para posições operacionais, administrativas, técnicas, especializadas, gerenciais, executivas e de diretoria.',
 'Utilizamos diferentes canais de divulgação, pesquisa e hunting para identificar, localizar e atrair profissionais alinhados às oportunidades.',
 'Realizamos entrevistas e avaliações que consideram a trajetória profissional, as competências técnicas, os aspectos comportamentais e as motivações dos candidatos. Apresentamos relatórios e pareceres que subsidiam a tomada de decisão.',
 'Mantemos proximidade com clientes e candidatos durante o processo seletivo e acompanhamos a contratação, conforme as condições estabelecidas.'
 ]) assert.ok(section.includes(text),text);
});
