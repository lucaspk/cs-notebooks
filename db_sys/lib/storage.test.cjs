const {test}=require('node:test'),assert=require('node:assert/strict');
const m=require('./storage.js');
test('migração distingue proteção, reparo e validação; escrita durante transição',()=>{
 for(const incoming of [false,true])for(const duplicate of [false,true]){
 const direct=m.evolution({mode:'direct',incoming,duplicate});assert.equal(direct.activated,false);assert.equal(direct.data.length,incoming?4:3);
 for(let stage=0;stage<=4;stage++){
 const out=m.evolution({stage,incoming,duplicate});assert.equal(out.protectedWrites,stage>=1);assert.equal(out.activated,stage===4);
 assert.equal(out.data.some(r=>r.id===4),incoming&&stage===0);
 assert.equal(out.missing.length,stage>=2?0:1+(incoming&&stage===0?1:0));
 assert.equal(out.repeated.length,duplicate&&stage<3?2:0);
 }
 }
 assert.equal(m.evolution({stage:3}).validationAttempted,false);
});
test('páginas verificadas por alocação independente de bytes e sequência de busca',()=>{
 for(const pageSize of [512,1024,4096])for(const recordSize of [16,60,116,256])for(const count of [1,15,100,500])for(const layout of ['packed','scattered']){
 const pages=[];let page=[],used=64;
 for(let id=1;id<=count;id++){if(page.length&&(layout==='scattered'||used+recordSize+4>pageSize)){pages.push(page);page=[];used=64;}page.push(id);used+=recordSize+4;}if(page.length)pages.push(page);
 for(const target of [1,80,500])for(const access of ['scan','direct'])for(const cached of [0,3,20]){
 const where=pages.findIndex(p=>p.includes(target));const out=m.pages({pageSize,recordSize,count,layout,target,access,cached});
 assert.equal(out.totalPages,pages.length);assert.equal(out.found,where>=0);assert.equal(out.targetPage,where<0?null:where+1);
 const expected=access==='direct'?(where<0?[]:[where+1]):pages.slice(0,where<0?pages.length:where+1).map((_,i)=>i+1);
 assert.deepEqual(out.visited,expected);assert.equal(out.reads,expected.filter(p=>p>cached).length);
 }
 }
});
test('B+ intervalos preservam chaves; custo soma caminho interno e folhas distintas',()=>{
 for(const count of [8,17,64,128])for(const fanout of [2,4,8])for(let low=1;low<=128;low+=3)for(const width of [0,1,5,16]){
 const out=m.btree({count,fanout,low,width});const expected=[];for(let k=1;k<=count;k++)if(k>=low&&k<=low+width)expected.push(k);
 assert.deepEqual(out.result,expected);assert.equal(out.pageReads,new Set([...out.path,...out.scanned]).size);
 assert.equal(out.leaves,Math.ceil(count/4));assert.ok(out.scanned.length>=1);assert.equal(new Set(out.result).size,out.result.length);
 }
 assert.equal(m.btree().pageReads,4);assert.equal(m.btree({width:0}).pageReads,3);
 assert.equal(m.btree({fanout:2,width:0}).pageReads,5);
});
test('índice composto separa faixa, residual e cobertura',()=>{
 for(const order of ['tenant-day','day-tenant'])for(const tenant of ['A','B','C'])for(let minimum=1;minimum<=5;minimum++)for(const projection of ['id','amount'])for(const include of [false,true]){
 const out=m.composite({order,tenant,minimum,projection,include});
 assert.equal(out.result.length,(5-minimum)*2);assert.equal(out.candidates.length,(5-minimum)*(order==='tenant-day'?2:6));
 assert.ok(out.result.every(r=>r.tenant===tenant&&r.day>=minimum));assert.equal(out.fetches,projection==='id'||include?0:out.result.length);
 assert.deepEqual(out.result.map(r=>r.id).sort((a,b)=>a-b),m.composite({order:'tenant-day',tenant,minimum,projection,include}).result.map(r=>r.id));
 }
});
test('plano seleciona por previsão, compara realidade e localidade sem alterar dados',()=>{
 let out=m.plan();assert.equal(out.predicted.index,44);assert.equal(out.observed.index,405);assert.equal(out.chosen,'index');assert.equal(out.best,'scan');assert.equal(out.regret,305);
 assert.equal(m.plan({estimate:10}).chosen,'scan');assert.equal(m.plan({layout:'clustered'}).observed.index,45);assert.equal(m.plan({covering:true}).observed.index,5);
 for(const layout of ['scattered','clustered'])for(const covering of [false,true])for(const random of [1,4,10]){
 let previous=-1;for(let actual=0;actual<=100;actual++){
 const a=m.plan({actual,estimate:1,layout,covering,random});const b=m.plan({actual,estimate:100,layout,covering,random});
 assert.deepEqual(a.observed,b.observed);assert.ok(a.observed.index>=previous);previous=a.observed.index;assert.ok(a.regret>=0);
 assert.equal(a.observed.matches,actual*10);if(covering)assert.equal(a.observed.heapPages,0);
 }
 }
});
test('todos os algoritmos de JOIN produzem o mesmo multiconjunto de pares, inclusive duplicatas',()=>{
 for(let leftRepeat=1;leftRepeat<=4;leftRepeat++)for(let rightRepeat=1;rightRepeat<=4;rightRepeat++)for(let memory=1;memory<=12;memory++)for(const sorted of [false,true]){
 const out=m.joinAlgorithms({leftRepeat,rightRepeat,memory,sorted});const expected=[];for(const a of out.left)for(const b of out.right)if(a.key===b.key)expected.push(a.id+':'+b.id);expected.sort();
 for(const pairs of Object.values(out.results))assert.deepEqual(pairs.map(([a,b])=>a+':'+b).sort(),expected);
 assert.equal(expected.length,4*leftRepeat*rightRepeat);assert.equal(out.probes,out.left.length*Math.ceil(out.right.length/memory));if(sorted)assert.equal(out.sortUnits,0);
 }
});
test('domínios de armazenamento rejeitam entradas inválidas e preservam resultados independentes',()=>{
 const cases=[[m.evolution,[{stage:5},{duplicate:0},{incoming:'true'},{mode:'x'}]],[m.pages,[{count:0},{pageSize:100},{recordSize:257},{cached:-1},{access:'x'},{target:501}]],[m.btree,[{count:7},{fanout:3},{width:17},{low:0}]],[m.composite,[{tenant:'D'},{minimum:6},{include:1}]],[m.plan,[{actual:101},{estimate:'1'},{random:0},{covering:null}]],[m.joinAlgorithms,[{algorithm:'x'},{memory:0},{leftRepeat:5},{sorted:1}]]];
 for(const [fn,invalid] of cases){for(const state of invalid)assert.throws(()=>fn(state));const a=fn();a.rows.length=0;assert.ok(fn().rows.length);}
});
