import assert from 'node:assert/strict';
import test from 'node:test';
import {renderToStaticMarkup} from 'react-dom/server';
import {conceptCatalog} from '../src/CardDiagrams';
import {sampleFor} from '../src/ConceptSamples';
import {practiceRows} from '../src/practiceRows';
import {summary,lineFit,classify,sigmoid,triangle,attention,vector,csv} from '../src/labs';
const close=(x:number,y:number)=>assert.ok(Math.abs(x-y)<1e-10, x+' != '+y);
test('240 unique bilingual concept illustrations render',()=>{
 assert.equal(conceptCatalog.length,240);
 assert.equal(new Set(conceptCatalog.map(c=>c.route)).size,240);
 for(const c of conceptCatalog) for(const lang of ['en','bn'] as const){
  const html=renderToStaticMarkup(sampleFor(c.route,lang));
  assert.match(html, /^<svg /);assert.match(html, /role="img"/);assert.ok(html.length>150);
 }
});
test('nine deterministic synthetic datasets and CSV rows',()=>{
 const counts:Record<string,number>={'diabetes-progression':72,'titanic-survival':80,'california-housing':80,'mall-customers':60,'feature-compression':60,'mini-house':14,'mini-flowers':12,'mini-retail':12,'mini-study':8};
 for(const [id,n] of Object.entries(counts)){
  const a=practiceRows(id);assert.deepEqual(a,practiceRows(id));assert.equal(a.length,n);
  assert.equal(csv(a).trimEnd().split('\r\n').length,n+1);
  for(const row of a)assert.deepEqual(Object.keys(row),Object.keys(a[0]));
 }
 assert.throws(()=>practiceRows('unknown'));
});
test('vector scaling',()=>assert.deepEqual(vector(2,1,-2),[-4,-2]));
test('sample summaries',()=>{const r=summary([2,4,6]);close(r.mean,4);close(r.median,4);close(r.sampleSD!,2);assert.equal(summary([1]).sampleSD,null);close(summary([2,4]).median,3);});
test('OLS exactly recovers a line and rejects constant x',()=>{const f=lineFit([[1,3],[2,5],[3,7]]);close(f.slope,2);close(f.intercept,1);close(f.rmse,0);assert.throws(()=>lineFit([[1,2],[1,3]]));});
test('classification threshold and undefined precision',()=>{assert.deepEqual(classify([.1,.4,.5,.9],[0,1,0,1],.5),{tp:1,fp:1,tn:1,fn:1,precision:.5,recall:.5});assert.equal(classify([.1],[1],1).precision,null);});
test('sigmoid',()=>{close(sigmoid(0),.5);assert.ok(sigmoid(-8)<sigmoid(8));});
test('fuzzy triangle',()=>{close(triangle(5,5,3),1);close(triangle(2,5,3),0);close(triangle(6.5,5,3),.5);});
test('attention softmax normalized and stable',()=>{const w=attention([1000,1001,999],.5);close(w.reduce((a,b)=>a+b),1);assert.ok(w[1]>w[0]);assert.ok(attention([1,2,3],.1)[2]>attention([1,2,3],10)[2]);});
