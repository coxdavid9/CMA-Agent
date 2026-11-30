import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {teachingContent,teachingFor} from './src/questionTeachingContent.mjs';

const entries=Object.entries(teachingContent);
test('authored content covers every CMA domain and each distractor',()=>{
 assert.equal(new Set(entries.map(([,t])=>t.domain)).size,12);
 assert.ok(entries.length>=37);
 for(const [id,t] of entries){
  assert.equal(teachingFor({id,question:t.stem,choices:t.choices,answer:t.answer}),t);
  assert.ok(t.hints.length>=2 && t.hints.length<=3);
  assert.ok(t.steps.length>=3);
  assert.ok(t.plain.length>40 && t.work.length>60 && t.alternate.length>40);
  assert.deepEqual(Object.keys(t.wrong).sort(),Object.keys(t.choices).filter(k=>k!==t.answer).sort());
  assert.ok(!t.hints.some(h=>/read the final sentence|separate the facts needed/i.test(h)));
  assert.ok(!t.steps.some(h=>/read what the question specifically asks|apply the reviewed rule/i.test(h)));
 }
 assert.equal(new Set(entries.map(([,t])=>t.steps[0])).size,entries.length);
});
test('missing and stale questions never get unrelated teaching',()=>{
 const [id,t]=entries[0];
 assert.equal(teachingFor({id:'missing'}),null);
 assert.equal(teachingFor({id,question:t.stem+' changed',choices:t.choices}),null);
 assert.equal(teachingFor({id,question:t.stem,choices:{...t.choices,A:'changed'}}),null);
 assert.equal(teachingFor({id,question:t.stem,choices:t.choices,answer:Object.keys(t.choices).find(k=>k!==t.answer)}),null);
});
test('reported examples teach the actual accounting and statistical concepts',()=>{
 const dep=teachingContent['V3-1-01-010'],reg=teachingContent['P1Q-059'];
 assert.match(dep.steps.join(' '),/100,000.*20,000/);
 assert.match(dep.wrong.D,/ignores residual value/);
 assert.match(reg.work,/electricity expense/);
 assert.match(reg.wrong.D,/not the proportion of future predictions/);
 assert.match(reg.alternate,/81.*19/);
});
test('practice review no longer gates navigation on self-attestation',()=>{
 const source=readFileSync(new URL('./src/main.jsx',import.meta.url),'utf8');
 const review=source.slice(source.indexOf('function CoachReview('),source.indexOf('function CaseCoachReview('));
 assert.ok(!review.includes('teachingComplete'));
 assert.ok(!review.includes('type="checkbox"'));
 assert.match(review,/disabled=\{busy\} onClick=\{\(\)=>next\(false\)\}/);
 assert.match(review,/onClick=\{\(\)=>next\(true\)\}/);
 assert.match(review,/I still don't understand/);
});
