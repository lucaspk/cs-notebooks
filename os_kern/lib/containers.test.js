'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const M=require('./containers.js');
test('restart retains instance layer, recreate resets it without changing image',()=>{
 assert.equal(M.image({events:'W12,restart'}).value,12);const r=M.image({events:'W12,recreate'});assert.equal(r.value,7);assert.equal(r.image,7);assert.equal(r.instances,2);
 assert.equal(M.image({events:'recreate,W3,restart'}).value,3);
});
test('linear build cache invalidation and mutable tag versus content selection',()=>{
 for(const [changed,rebuilt]of [['none',0],['config',1],['source',2],['deps',3],['base',4]])assert.equal(M.build({changed,pinned:false,retag:false}).rebuilt,rebuilt);
 const pinned=M.build({changed:'none',pinned:true,retag:true});assert.equal(pinned.resolved,'sha256:'+'a'.repeat(64));
 assert.equal(M.build({changed:'none',pinned:false,retag:true}).resolved,'sha256:'+'b'.repeat(64));
});
test('mount lifecycle and read-only are separate from recreation and source deletion',()=>{
 for(const type of ['layer','volume','bind'])for(const readonly of [false,true])for(const action of ['restart','recreate','delete-store']){
 const r=M.mounts({type,readonly,action,value:9});const writtenValue=readonly?(type==='layer'?7:3):9;
 const expected=action==='restart'?writtenValue:action==='recreate'?(type==='layer'?7:writtenValue):type==='layer'?writtenValue:null;
 assert.equal(r.written,!readonly);assert.equal(r.value,expected);
 }
});
test('graceful signal termination requires delivery and enough time including boundary convention',()=>{
 for(let cleanup=0;cleanup<=8;cleanup++)for(let timeout=0;timeout<=8;timeout++)for(const forward of [false,true]){const r=M.signals({cleanup,timeout,forward});assert.equal(r.graceful,forward&&cleanup<=timeout);assert.equal(r.ended,r.graceful?cleanup:timeout);}
});
test('Compose readiness and connectivity are independent necessary conditions',()=>{
 for(let ready=0;ready<=6;ready++)for(let request=0;request<=6;request++)for(const condition of ['started','healthy'])for(const connected of [false,true]){const r=M.compose({ready,request,condition,connected});assert.equal(r.app,condition==='healthy'?ready:0);assert.equal(r.success,connected&&(condition==='healthy'||request>=ready));}
});
test('managed contracts move platform work but retain client data/access decisions',()=>{
 for(const service of ['local','iaas','paas','saas']){const r=M.cloud({service});assert.deepEqual(r.duties.slice(3),['cliente','cliente']);}
 assert.equal(M.cloud({service:'iaas'}).duties[1],'cliente');assert.equal(M.cloud({service:'paas'}).duties[1],'provedor');
});
test('diagnosis separates recreation retention from same-instance energy durability',()=>{
 for(const volume of [false,true])for(const sync of [false,true]){const r=M.diagnosis({cpu:40,work:90,memory:10,limit:8,volume,sync});assert.equal(r.dataAfterRecreate,volume?9:7);assert.equal(r.durableAfterCrash,sync?9:7);assert.equal(r.elapsed,210);assert.equal(r.issues.length,2+Number(!volume)+Number(!sync));}
});
test('container exercises reject malformed commands and configuration values',()=>{
 assert.throws(()=>M.image({events:'W100'}));assert.throws(()=>M.image({events:'rm'}));assert.throws(()=>M.build({changed:'host'}));assert.throws(()=>M.mounts({type:'tmpfs',action:'restart',value:9}));assert.throws(()=>M.compose({ready:-1,request:1,condition:'started',connected:true}));assert.throws(()=>M.cloud({service:'other'}));
});
