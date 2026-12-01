import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
test('remove somente a legenda de origem abaixo das abas, sem referência JS órfã',async()=>{
 const component=await readFile(new URL('../src/components/conexoes/CandidateReviews.astro',import.meta.url),'utf8');
 assert.doesNotMatch(component,/data-review-source/);
 assert.match(component,/data-review-tab/);
 assert.match(component,/data-review-body/);
 assert.match(component,/review\.sourceLabel/);
 assert.ok(component.includes("group.id === 'candidates' && <div class=\"review-actions\""),'O link externo fica somente nos relatos de candidatos');
});
