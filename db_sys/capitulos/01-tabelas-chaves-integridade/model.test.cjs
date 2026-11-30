const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const model=require('./model.js');
test('cada restrição rejeita sem alteração parcial e todas as combinações respeitam as regras',()=>{
 for(const id of [10,11]) for(const student of [1,2,99]) for(const course of ['BD','','   ']) for(const enforce of [true,false]){
 const result=model.inspect({id,student,course,enforce});
 const valid=id!==10&&student!==99&&course.trim()!=='';
 assert.equal(result.accepted,!enforce||valid);
 assert.deepEqual(result.after[0],{id:10,student:1,course:'BD'});
 assert.equal(result.after.length,result.accepted?2:1);
 if(result.accepted) assert.deepEqual(result.after[1],{id,student,course:course.trim()});
 }
});
test('identidade é por chave, não por nome ou combinação de curso e aluno',()=>{
 assert.equal(model.inspect({id:11,student:1,course:'BD'}).accepted,true);
 assert.equal(model.inspect({id:10,student:2,course:'Outro'}).accepted,false);
});
test('resultados independentes e entradas inválidas',()=>{
 const result=model.inspect();result.after[0].id=90;
 assert.equal(model.inspect().after[0].id,10);
 for(const state of [{id:0},{id:1.5},{id:'11'},{student:100},{student:null},{course:null},{course:'a'.repeat(41)},{enforce:'false'}]) assert.throws(()=>model.inspect(state));
});
test('scripts clássicos carregam sem require; campos reais válidos e controles mudam evidência',()=>{
 const components=require('../../../_shared/lab-components.js');let config;
 const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;c.fields.forEach(f=>components.field(f));}}});
 for(const file of ['model.js','app.js']) vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),context);
 const state=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
 assert.equal(config.evaluate(state).length,6);
 for(const change of [{id:10},{student:99},{course:''},{id:10,enforce:false}]) assert.notDeepEqual(config.evaluate({...state,...change}),config.evaluate(state));
});
