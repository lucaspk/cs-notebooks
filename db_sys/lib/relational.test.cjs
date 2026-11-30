const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const model=require('./relational.js');
test('esquema verifica dados existentes, tipos, chave e igualdade de tuplas independentemente da ordem',()=>{
 const cases=[['valid',true,3],['text-age',false,3],['negative',false,3],['duplicate-id',false,3],['duplicate-row',false,2]];
 for(const [candidate,valid,distinct] of cases)for(const reverse of [false,true]){
 const out=model.schema({candidate,reverse});assert.equal(out.valid,valid);assert.equal(out.distinct,distinct);
 assert.equal(out.data.length,3);assert.equal(out.checks.filter(c=>!c.key).length,candidate.startsWith('duplicate')?2:0);
 const ordered=model.schema({candidate}).data;
 assert.deepEqual(out.data,reverse?ordered.reverse():ordered);
 }
 for(let minimum=0;minimum<=21;minimum++){
 assert.equal(model.schema({minimum}).valid,minimum<=17);
 assert.equal(model.schema({minimum}).checks.find(c=>c.row.id===2).domain,minimum<=17);
 }
 assert.equal(model.schema({candidate:'negative'}).checks[2].typed,true);
 assert.equal(model.schema({candidate:'text-age'}).checks[2].typed,false);
});
test('SELECT compara resultados com enumeração independente de linhas, colunas e multiplicidade',()=>{
 const source=[[1,'Ana','BD',20],[2,'Bia','SO',17],[3,'Caio','BD',20],[4,'Davi','BD',22]];
 for(let minimum=0;minimum<=30;minimum++)for(const filter of ['minimum','all'])for(const projection of ['course','name','full'])for(const distinct of [false,true]){
 const expected=[];
 for(const row of source){if(filter==='minimum'&&row[3]<minimum)continue;
 const value=projection==='course'?[row[2]]:projection==='name'?[row[1]]:[...row];
 if(!distinct||!expected.some(old=>old.length===value.length&&old.every((x,i)=>x===value[i])))expected.push(value);
 }
 const out=model.select({minimum,filter,projection,distinct});assert.deepEqual(out.result,expected);
 assert.equal(out.checks.filter(c=>c.keep).length,source.filter(row=>filter==='all'||row[3]>=minimum).length);
 }
 assert.deepEqual(model.select().result,[['BD'],['BD'],['BD']]);
 assert.deepEqual(model.select({distinct:true}).result,[['BD']]);
 assert.deepEqual(model.select({minimum:30}).result,[]);
});
test('tabelas verdade de três valores obedecem todas as combinações',()=>{
 const values=['TRUE','FALSE','UNKNOWN'];
 const ors=[['TRUE','TRUE','TRUE'],['TRUE','FALSE','UNKNOWN'],['TRUE','UNKNOWN','UNKNOWN']];
 const ands=[['TRUE','FALSE','UNKNOWN'],['FALSE','FALSE','FALSE'],['UNKNOWN','FALSE','UNKNOWN']];
 for(let i=0;i<3;i++){
 assert.equal(model.not(values[i]),['FALSE','TRUE','UNKNOWN'][i]);
 for(let j=0;j<3;j++){assert.equal(model.or(values[i],values[j]),ors[i][j]);assert.equal(model.and(values[i],values[j]),ands[i][j]);}
 }
});
test('NULL não é zero; WHERE retém somente TRUE, mesmo em negação e terceiro excluído',()=>{
 const ids=state=>model.nulls(state).result.map(r=>r.id);
 assert.deepEqual(ids({}),[1]);assert.deepEqual(ids({predicate:'not-ge'}),[3,4]);
 assert.deepEqual(ids({predicate:'excluded-middle'}),[1,3,4]);
 assert.deepEqual(ids({predicate:'is-null'}),[2]);assert.deepEqual(ids({predicate:'is-not-null'}),[1,3,4]);
 for(const known of [false,true])for(let minimum=0;minimum<=30;minimum++)for(const replacement of [0,17,18,20,30]){
 assert.deepEqual(ids({predicate:'eq-null',known,minimum,replacement}),[]);
 const positive=model.nulls({known,minimum,replacement});const negative=model.nulls({predicate:'not-ge',known,minimum,replacement});
 const knownIds=positive.checks.filter(r=>r.age!==null).map(r=>r.id).sort();
 assert.deepEqual([...positive.result,...negative.result].map(r=>r.id).sort(),knownIds);
 assert.equal(positive.checks[1].value,known?(replacement>=minimum?'TRUE':'FALSE'):'UNKNOWN');
 }
 assert.equal(model.nulls({minimum:0}).checks[3].value,'TRUE');
 assert.equal(model.nulls({minimum:0}).checks[1].value,'UNKNOWN');
 assert.deepEqual(ids({predicate:'excluded-middle',known:true}),[1,2,3,4]);
});
test('domínios rejeitam controles inválidos e chamadas não vazam mutação',()=>{
 for(const state of [{minimum:-1},{minimum:22},{minimum:1.5},{minimum:'18'},{candidate:'other'},{reverse:'false'}])assert.throws(()=>model.schema(state));
 for(const state of [{minimum:31},{filter:'other'},{projection:'id'},{distinct:0}])assert.throws(()=>model.select(state));
 for(const state of [{minimum:null},{replacement:31},{known:1},{predicate:'other'}])assert.throws(()=>model.nulls(state));
 for(const [fn,key] of [[model.schema,'data'],[model.select,'result'],[model.nulls,'result']]){const first=fn();first[key].length=0;assert.ok(fn()[key].length);}
 assert.throws(()=>model.not('bad'));assert.throws(()=>model.or('TRUE',false));
});
test('apps clássicos sem require validam campos reais e exercitam cada controle',()=>{
 const components=require('../../_shared/lab-components.js');
 const configs=[['02-modelo-relacional-esquema',{candidate:'negative',minimum:18,reverse:true}],['03-select-projecao-filtro',{minimum:21,filter:'all',projection:'full',distinct:true}],['04-null-logica-tres-valores',{predicate:'is-null',minimum:0,known:true,replacement:17}]];
 for(const [slug,changes] of configs){let config;
 const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;c.fields.forEach(f=>components.field(f));}}});
 const dir=path.resolve(__dirname,'../capitulos',slug);
 for(const file of [path.join(__dirname,'relational.js'),path.join(dir,'model.js'),path.join(dir,'app.js')])vm.runInContext(fs.readFileSync(file,'utf8'),context);
 const defaults=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
 const baseline=JSON.stringify(config.evaluate(defaults));assert.ok(config.evaluate(defaults).every(row=>row.length===4));
 for(const [field,value] of Object.entries(changes)){
 const state={...defaults,[field]:value};
 // Replacement is intentionally inactive until the missing age is supplied.
 if(field==='replacement')state.known=true;
 assert.notEqual(JSON.stringify(config.evaluate(state)),baseline,slug+' '+field);
 }
 for(const field of config.fields){const variants=field.type==='select'?field.options.map(o=>o.value):field.type==='checkbox'?[true,false]:[field.min,field.max];for(const value of variants)assert.doesNotThrow(()=>config.evaluate({...defaults,[field.id]:value}));}
 }
});
