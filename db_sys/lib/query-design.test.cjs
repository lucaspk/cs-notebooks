const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const model=require('./query-design.js');
test('JOIN enumera pares por chave e cartesiano com multiplicidade',()=>{
 for(const mode of ['key','cross'])for(const extra of [false,true])for(const course of ['all','BD']){
 const e=[[10,1,'BD'],[11,1,'SO'],[12,2,'BD'],...(extra?[[13,1,'BD']]:[])].filter(r=>course==='all'||r[2]===course);
 const expected=[];for(const student of [1,2,3])for(const [id,owner,c] of e)if(mode==='cross'||student===owner)expected.push([student,id,c]);
 const out=model.join({mode,extra,course});assert.deepEqual(out.result.map(r=>[r.student,r.enrollment,r.course]),expected);
 assert.equal(out.counts.reduce((s,c)=>s+c.count,0),expected.length);
 }
});
test('LEFT JOIN preserva antes de WHERE e distingue nota ausente de registro ausente',()=>{
 const none=model.outer({placement:'none'});assert.equal(none.result.length,4);
 assert.equal(none.result.find(r=>r.student===2).enrollment,12);
 assert.equal(none.result.find(r=>r.student===3).enrollment,null);
 for(let minimum=0;minimum<=100;minimum++){
 const on=model.outer({placement:'on',minimum});
 const where=model.outer({placement:'where',minimum});
 const expectedKnown=[80,40].filter(x=>x>=minimum).length;
 assert.equal(on.result.length,Math.max(1,expectedKnown)+2);
 assert.deepEqual([...new Set(on.result.map(r=>r.student))],[1,2,3]);
 assert.equal(where.result.length,expectedKnown);
 assert.ok(where.result.every(r=>r.student===1&&r.grade>=minimum));
 }
});
test('agregação respeita NULL, filtros antes de grupos e vazio global',()=>{
 const base=model.aggregate();assert.deepEqual(base.summaries,[{team:'A',count:3,known:2,sum:30,avg:15},{team:'B',count:2,known:1,sum:5,avg:5},{team:'C',count:1,known:0,sum:null,avg:null}]);
 const input=[['A',10],['A',null],['A',20],['B',5],['B',null],['C',null]];
 for(let minimum=0;minimum<=30;minimum++)for(const filter of [false,true])for(let having=0;having<=4;having++)for(const group of ['team','all']){
 const rows=input.filter(([,v])=>!filter||(v!==null&&v>=minimum));const expected=[];
 for(const key of group==='all'?['Todos']:['A','B','C']){
 const members=rows.filter(([k])=>group==='all'||k===key);if(group==='team'&&!members.length)continue;
 const known=members.map(([,v])=>v).filter(v=>v!==null);let sum=null;if(known.length){sum=0;for(const v of known)sum+=v;}
 if(members.length>=having)expected.push({team:key,count:members.length,known:known.length,sum,avg:known.length?sum/known.length:null});
 }
 assert.deepEqual(model.aggregate({minimum,filter,having,group}).result,expected);
 }
});
test('EXISTS e NOT EXISTS particionam linhas externas; duplicatas internas só expandem JOIN',()=>{
 for(const course of ['BD','SO','ZZ'])for(const correlated of [false,true])for(const extra of [false,true]){
 const yes=model.exists({mode:'exists',course,correlated,extra});const no=model.exists({mode:'not-exists',course,correlated,extra});const join=model.exists({mode:'join',course,correlated,extra});
 assert.deepEqual([...yes.result,...no.result].map(r=>r.id).sort(),[1,2,3]);
 assert.equal(new Set(yes.result.map(r=>r.id)).size,yes.result.length);
 assert.equal(join.result.length,yes.evidence.reduce((sum,r)=>sum+r.matches.length,0));
 for(const row of yes.evidence)assert.equal(yes.result.some(r=>r.id===row.id),row.matches.length>0);
 if(!correlated)assert.equal(yes.result.length,course==='ZZ'?0:3);
 }
 assert.deepEqual(model.exists({extra:true}).result.map(r=>r.id),[1,2]);
 assert.deepEqual(model.exists({extra:true,mode:'join'}).result.map(r=>r.id),[1,1,2]);
});
test('paginação testa fronteira capturada, empate e deslocamento por inserção/exclusão',()=>{
 const ids=rows=>rows.map(r=>r.id);
 assert.deepEqual(ids(model.paginate().first),[1,2]);assert.deepEqual(ids(model.paginate().second),[2,3]);
 assert.deepEqual(model.paginate().repeated,[2]);
 assert.deepEqual(ids(model.paginate({method:'cursor'}).second),[3,4]);
 assert.deepEqual(ids(model.paginate({change:'delete'}).second),[4,5]);
 assert.deepEqual(ids(model.paginate({change:'delete',method:'cursor'}).second),[3,4]);
 for(const reverse of [false,true]){
 const out=model.paginate({method:'cursor',order:'score',change:'none',reverse});
 assert.deepEqual(ids(out.first),reverse?[1,3]:[1,2]);assert.deepEqual(out.tiedSkipped,reverse?[2]:[3]);assert.deepEqual(ids(out.second),[4,5]);
 }
 for(const method of ['offset','cursor'])for(const change of ['none','insert','delete'])for(const order of ['total','score'])for(const reverse of [false,true])for(const size of [1,2,3]){
 const out=model.paginate({method,change,order,reverse,size});assert.ok(out.first.length<=size&&out.second.length<=size);
 assert.equal(new Set(ids(out.second)).size,out.second.length);
 if(method==='cursor'&&order==='total'){
 assert.deepEqual(out.repeated,[]);
 const last=out.first.at(-1);const eligible=out.current.filter(r=>r.score>last.score||(r.score===last.score&&r.id>last.id));assert.deepEqual(out.second,eligible.slice(0,size));
 }
 if(order==='total')assert.deepEqual(out,model.paginate({method,change,order,reverse:!reverse,size}));
 }
});
test('normalização remove anomalias; recomposição segura preserva base e ruim inventa pares',()=>{
 const original=[{student:1,course:'BD',teacher:'Lia'},{student:2,course:'BD',teacher:'Lia'},{student:1,course:'SO',teacher:'Rui'}];
 for(const layout of ['flat','split'])for(const action of ['update','delete','insert'])for(const complete of [false,true])for(const decomposition of ['safe','unsafe']){
 const out=model.normalize({layout,action,complete,decomposition});
 assert.equal(out.conflicts.length,layout==='flat'&&action==='update'&&!complete?1:0);
 assert.equal(out.rejected,layout==='flat'&&action==='insert');
 if(decomposition==='safe'){assert.deepEqual(out.reconstructed,original);assert.equal(out.spurious.length,0);}
 else {assert.equal(out.reconstructed.length,5);assert.deepEqual(out.spurious,[{student:1,course:'BD',teacher:'Rui'},{student:1,course:'SO',teacher:'Lia'}]);}
 if(layout==='split'&&action==='delete')assert.ok(out.courses.some(r=>r.course==='SO'&&r.teacher==='Rui'));
 if(layout==='split'&&action==='insert'){assert.ok(out.courses.some(r=>r.course==='REDES'));assert.ok(out.result.every(r=>r.course!=='REDES'));}
 if(layout==='flat'&&action==='delete')assert.ok(out.result.every(r=>r.course!=='SO'));
 }
});
test('entradas inválidas rejeitadas e resultados independentes',()=>{
 const cases=[[model.join,[{mode:'bad'},{extra:1},{course:null}]],[model.outer,[{placement:'bad'},{minimum:-1},{minimum:101},{minimum:1.5}]],[model.aggregate,[{filter:1},{minimum:31},{having:5},{group:'bad'}]],[model.exists,[{mode:'bad'},{correlated:0},{course:'bad'},{extra:null}]],[model.paginate,[{method:'bad'},{change:'bad'},{order:'bad'},{reverse:0},{size:0},{size:4}]],[model.normalize,[{layout:'bad'},{action:'bad'},{complete:1},{decomposition:'bad'}]]];
 for(const [fn,invalid] of cases){for(const state of invalid)assert.throws(()=>fn(state));const a=fn();const key=a.result?'result':'second';a[key].length=0;assert.ok(fn()[key].length);}
});
test('seis apps clássicos sem require; campos reais e controles ativos',()=>{
 const components=require('../../_shared/lab-components.js');
 const configs=[['05-joins-cardinalidade',{mode:'cross',extra:true,course:'BD'}],['06-outer-join-ausencias',{placement:'where',minimum:90}],['07-agrupamento-agregacoes',{filter:true,minimum:20,having:3,group:'all'}],['08-subconsultas-exists',{mode:'join',correlated:false,course:'SO',extra:true}],['09-ordem-limite-paginacao',{method:'cursor',change:'delete',order:'score',reverse:true,size:3}],['10-dependencias-normalizacao',{layout:'split',action:'delete',complete:true,decomposition:'unsafe'}]];
 for(const [slug,changes] of configs){let config;const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;c.fields.forEach(f=>components.field(f));}}});const dir=path.resolve(__dirname,'../capitulos',slug);
 for(const file of [path.join(__dirname,'query-design.js'),path.join(dir,'model.js'),path.join(dir,'app.js')])vm.runInContext(fs.readFileSync(file,'utf8'),context);
 const defaults=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
 assert.ok(config.evaluate(defaults).every(row=>row.length===4));
 for(const [field,value] of Object.entries(changes)){
 let base={...defaults};if(slug.startsWith('07')&&field==='minimum')base.filter=true;if(slug.startsWith('09')&&field==='reverse')base.order='score';
 assert.notEqual(JSON.stringify(config.evaluate({...base,[field]:value})),JSON.stringify(config.evaluate(base)),slug+' '+field);
 }
 for(const field of config.fields){const values=field.type==='select'?field.options.map(o=>o.value):field.type==='checkbox'?[false,true]:[field.min,field.max];for(const value of values)assert.doesNotThrow(()=>config.evaluate({...defaults,[field.id]:value}));}
 }
});
