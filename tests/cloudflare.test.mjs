import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../cloudflare/worker.mjs';
const questions=JSON.parse(readFileSync('data/questions.json','utf8'));
function database(){const db=new DatabaseSync(':memory:');db.exec(readFileSync('cloudflare/schema.sql','utf8'));return {prepare(sql){return {bind(...values){const s=db.prepare(sql);return {first:async()=>s.get(...values)||null,all:async()=>({results:s.all(...values)}),run:async()=>s.run(...values)}}}}}}
test('D1 : 40 questions source, sauvegardes et envoi automatique complet',async()=>{
 const env={DB:database(),ADMIN_PASSWORD:'test-only'};
 const call=(path,body,cookie)=>worker.fetch(new Request('https://test'+path,{method:body?'POST':'GET',headers:cookie?{cookie}:{},body:body?JSON.stringify(body):undefined}),env);
 const list=await(await call('/api/questions')).json();assert.equal(list.length,40);assert.equal(list.filter(q=>q.type==='QCS').length,20);assert.equal(list.filter(q=>q.type==='QCM').length,20);assert.ok(list.every(q=>!q.correct));for(const q of list){assert.deepEqual(q.options.map(o=>o.key),'ABCDE'.slice(0,q.options.length).split(''));assert.ok(q.options.every(o=>o.text.trim()))}assert.equal(list.find(q=>q.id===33).options.length,4);assert.deepEqual(questions.find(q=>q.id===21).correct,['A','B','D']);assert.deepEqual(questions.find(q=>q.id===39).correct,['A','C','D']);assert.deepEqual(list,questions.map(({id,type,text,options})=>({id,type,text,options})));
 assert.deepEqual(list.map(q=>q.id),Array.from({length:40},(_,i)=>i+1));
 assert.equal((await call('/api/admin/results')).status,401);
 const login=await call('/api/admin/login',{password:'test-only'});const cookie=login.headers.get('set-cookie').split(';')[0];
 const a=await(await call('/api/start',{nom:'Durand',prenom:'Alice'})).json();const answers={};const confirmed=[];
 for(const q of questions){answers[q.id]=q.correct;confirmed.push(q.id);const r=await(await call('/api/progress',{token:a.token,answers,confirmed,current:confirmed.length-1})).json();assert.equal(r.completed,confirmed.length===40);if(r.completed){assert.equal(r.result.score20,20);assert.equal(r.result.total,40)}}
 const rows=await(await call('/api/admin/results',null,cookie)).json();assert.equal(rows.results.length,1);assert.equal(rows.results[0].status,'completed');
 const exported=await call('/api/admin/export.xlsx',null,cookie);assert.equal(exported.status,200);assert.ok((await exported.arrayBuffer()).byteLength>1000);
});
test('Secours Cloudflare lorsque Netlify est suspendu',async()=>{
 const original=globalThis.fetch;globalThis.fetch=async()=>new Response('Site suspended',{status:402});
 try{const env={NETLIFY_ORIGIN:'https://test.netlify.app',ASSET_HASHES:{'/index.html':'expected'},ASSETS:{fetch:async()=>new Response('copie Cloudflare')}};const r=await worker.fetch(new Request('https://test/'),env);assert.equal(await r.text(),'copie Cloudflare');assert.equal(r.headers.get('X-Quiz-Hosting'),'cloudflare')}finally{globalThis.fetch=original}
});
