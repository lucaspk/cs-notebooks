const {test}=require('node:test'),assert=require('node:assert/strict');
const {lamport,vectors,inspect}=require('./logical.js');
function closure(messageA,messageB){
 const reach=Array.from({length:6},()=>Array(6).fill(false));
 for(const [i,j]of [[0,2],[2,4],[1,3],[3,5],...(messageA?[[0,3]]:[]),...(messageB?[[1,4]]:[])])reach[i][j]=true;
 for(let k=0;k<6;k++)for(let i=0;i<6;i++)for(let j=0;j<6;j++)reach[i][j] ||= reach[i][k]&&reach[k][j];
 return reach;
}
test('Vetores equivalem ao fecho transitivo independente em todos os pares/configurações',()=>{
 for(const messageA of [false,true])for(const messageB of [false,true]){
  const reach=closure(messageA,messageB);
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   const state={messageA,messageB,left:'abcdef'[i],right:'abcdef'[j]},r=vectors(state);
   const expected=i===j?'mesmo evento':reach[i][j]?'antes':reach[j][i]?'depois':'concorrentes';
   assert.equal(r.comparison,expected);assert.equal(r.relation,expected);
   const less=r.x.vector.every((v,k)=>v<=r.y.vector[k])&&r.x.vector.some((v,k)=>v<r.y.vector[k]);
   assert.equal(less,reach[i][j]);
   // Componente local conta todos os eventos locais do prefixo causal.
   for(const e of r.events)for(let process=0;process<2;process++){
    const observed='abcdef'.split('').filter((id,k)=>k%2===process&&(reach[k]['abcdef'.indexOf(e.id)]||id===e.id)).length;
    assert.equal(e.vector[process],observed);
   }
  }
 }
});
test('Lamport cresce em toda causa, mas desigualdade não implica causa',()=>{
 for(const messageA of [false,true])for(const messageB of [false,true]){
  const reach=closure(messageA,messageB),r=lamport({messageA,messageB});
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(reach[i][j])assert.ok(r.events[i].lamport<r.events[j].lamport);
 }
 const r=lamport();assert.equal(r.x.lamport,2);assert.equal(r.y.lamport,3);assert.equal(r.relation,'concorrentes');
 assert.equal(lamport({left:'a',right:'f'}).relation,'antes');
 assert.equal(lamport({left:'a',right:'f',messageA:false}).relation,'concorrentes');
});
test('Exemplos de merge, igualdade e isolamento; validação',()=>{
 assert.deepEqual(vectors().events.map(e=>e.vector),[[1,0],[0,1],[2,0],[1,2],[3,0],[1,3]]);
 assert.deepEqual(vectors({messageB:true}).events[4].vector,[3,1]);
 assert.equal(vectors({left:'c',right:'c'}).comparison,'mesmo evento');
 for(const bad of [{messageA:1},{messageB:'false'},{left:'z'},{right:null}])assert.throws(()=>inspect(bad),RangeError);
 const a=inspect();a.events[0].vector[0]=99;assert.equal(inspect().events[0].vector[0],1);
});
