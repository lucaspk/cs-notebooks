const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const M=require('./model.js');
test('Timeout não distingue efeito confirmado de pedido perdido',()=>{
 const lostRequest=M.inspect({fault:'request-loss'}),lostResponse=M.inspect({fault:'response-loss'}),crash=M.inspect({fault:'crash-before'});
 assert.equal(lostRequest.observed,lostResponse.observed);
 assert.equal(crash.observed,lostResponse.observed);
 assert.equal(lostRequest.stock,1);assert.equal(crash.stock,1);assert.equal(lostResponse.stock,0);
});
test('Agenda independente por ticks: fronteira inclusiva e estado separado da observação',()=>{
 for(const fault of ['none','request-loss','crash-before','response-loss'])for(let delay=1;delay<=30;delay++)for(let deadline=1;deadline<=30;deadline++){
  let stock=1,received=false;
  for(let t=0;t<=Math.max(deadline,32);t++){
   if(t===2&&fault!=='request-loss'&&fault!=='crash-before')stock--;
   if(t===2+delay&&fault==='none'&&t<=deadline)received=true;
  }
  const result=M.inspect({fault,delay,deadline});
  assert.equal(result.stock,stock);assert.equal(result.received,received);
  assert.equal(result.applied,stock===0);
 }
 assert.equal(M.inspect({delay:8,deadline:10}).received,true);
 assert.equal(M.inspect({delay:9,deadline:10}).received,false);
});
test('Aumentar prazo não muda estoque nem recupera resposta perdida',()=>{
 for(const fault of ['none','request-loss','crash-before','response-loss']){
  const a=M.inspect({fault,delay:9,deadline:1}),b=M.inspect({fault,delay:9,deadline:30});
  assert.equal(a.stock,b.stock);
  assert.equal(b.received,fault==='none');
 }
});
test('Validação e resultados isolados',()=>{
 for(const state of [{fault:'invalid'},{delay:0},{delay:31},{deadline:0},{deadline:1.5},{deadline:'10'},{delay:NaN}])assert.throws(()=>M.inspect(state),RangeError);
 const a=M.inspect();a.rows[0][0]='mutado';assert.equal(M.inspect().rows[0][0],'0 ms');
});
test('Scripts clássicos: configuração real, opções e fronteiras sem require',()=>{
 let config;const {field}=require('../../../_shared/lab-components.js');
 const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');c.fields.forEach(f=>field(f));config=c;}}});
 for(const file of ['model.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),context);
 const defaults=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
 assert.equal(JSON.stringify(config.evaluate(defaults)),JSON.stringify(M.evaluate(defaults)));
 for(const fault of config.fields[0].options.map(o=>o.value))for(const delay of [1,8,30])for(const deadline of [1,10,30]){
  const state={fault,delay,deadline},rows=config.evaluate(state);
  assert.ok(rows.every(row=>row.length===4));assert.equal(JSON.stringify(rows),JSON.stringify(M.evaluate(state)));
 }
});
