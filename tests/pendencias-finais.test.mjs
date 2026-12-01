import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {candidateReviews} from '../src/data/candidate-reviews.ts';
import {clientReviews} from '../src/data/client-reviews.ts';
import {team,clients} from '../src/data/site.ts';
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
const text=s=>s.replace(/<[^>]+>/g,'').replace(/&#39;|&#x27;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ');
const fixture=await readFile(new URL('./fixtures/2026-12-01-pendencias-finais.md',import.meta.url),'utf8');
const bio=fixture.split('## Georgia Frattini\n')[1].split('\n\n')[0];
test('Georgia recebe literalmente a biografia enviada pelo dono',()=>{
 assert.equal(team.find(p=>p.name==='Georgia Frattini').bio,bio);
 const section=html.split('id="equipe"')[1].split('</section>')[0];
 assert.ok(text(section).includes(bio));
});
test('todas as avaliacoes usam paragraphs integrais no corpo, sem expansor nem resumo',()=>{
 const section=html.split('id="depoimentos"')[1].split('</section>')[0];
 const articles=[...section.matchAll(/<article\b[^>]*data-review\b[^>]*>([\s\S]*?)<\/article>/g)].map(m=>m[1]);
 assert.equal(articles.length,clientReviews.length+candidateReviews.length);
 for(const review of [...clientReviews,...candidateReviews]){
  const article=articles.find(a=>text(a).includes(review.name));assert.ok(article,review.name);
  const body=article.match(/<blockquote\b[^>]*data-review-body[^>]*>([\s\S]*?)<\/blockquote>/)?.[1];assert.ok(body,review.name);
  assert.deepEqual([...body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m=>text(m[1]).trim()),[...review.paragraphs]);
 }
 assert.doesNotMatch(section,/data-review-excerpt|data-review-toggle|data-review-complete|Ler avaliação completa/);
});
test('Quintal das Borboletas e incluido uma vez na lista com arquivo original local', {todo: 'BLOQUEADO: servidor oficial encerra downloads; aguarda arquivo original solicitado ao dono. Nao declarar entrega integral.'},async()=>{
 assert.equal(clients.filter(c=>c[1]==='Quintal das Borboletas').length,1);
 assert.equal(clients.find(c=>c[1]==='Quintal das Borboletas')[0],'cli-quintal-borboletas.webp');
 assert.match(html,/src="\/assets\/img\/cli-quintal-borboletas.webp" alt="Quintal das Borboletas"/);
 const b=await readFile(new URL('../public/assets/img/cli-quintal-borboletas.webp',import.meta.url));assert.ok(b.length>100);
});
test('equipe mantem pares Georgia/Bianca e Keila/Jullyana na ordem de leitura desktop',()=>{
 assert.deepEqual(team.slice(3,5).map(p=>p.name),['Georgia Frattini','Bianca Mendes']);
 assert.deepEqual(team.slice(5,7).map(p=>p.name),['Keila Assis','Jullyana Oliveira']);
 assert.equal(team.length,7);
});
