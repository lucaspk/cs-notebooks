const {test}=require('node:test'),assert=require('node:assert/strict'),C=require('./cloud.js');
const bool=[false,true];
test('Responsabilidade: matriz por camada e controles independentes',()=>{
 for(const mode of ['iaas','paas','saas'])for(const patch of bool)for(const access of bool){
  const r=C.responsibility({mode,patch,access});assert.equal(r.owners.physical,'provedor');assert.equal(r.owners.access,'cliente');assert.equal(r.owners.data,'cliente');assert.equal(r.owners.os,mode==='iaas'?'cliente':'provedor');assert.equal(r.owners.application,mode==='saas'?'provedor':'cliente');assert.equal(r.gap,mode==='iaas'&&!patch);assert.equal(r.exposed,!access);
 }
});
test('Domínios: contagem independente por região/zona e contrato conjuntivo de dados/capacidade',()=>{
 const inventory={single:[{r:1,z:'A'},{r:1,z:'A'},{r:1,z:'A'}],zones:[{r:1,z:'A'},{r:1,z:'B'},{r:1,z:'C'}],regions:[{r:1,z:'A'},{r:1,z:'B'},{r:2,z:'A'}]};
 const copies={zonal:[{r:1,z:'A'}],regional:[{r:1,z:'A'},{r:1,z:'B'}],replicated:[{r:1,z:'A'},{r:1,z:'B'},{r:2,z:'A'}]};
 for(const layout of Object.keys(inventory))for(const failure of ['none','zone','region'])for(const data of Object.keys(copies)){
  const dead=x=>failure==='region'?x.r===1:failure==='zone'?x.r===1&&x.z==='A':false;
  const n=inventory[layout].reduce((n,x)=>n+Number(!dead(x)),0),d=copies[data].filter(x=>!dead(x)).length>0,r=C.domains({layout,failure,data});
  assert.equal(r.survivors.length,n);assert.equal(r.dataAlive,d);assert.equal(r.available,n>=2&&d);
 }
 assert.equal(C.domains({layout:'regions',failure:'region',data:'replicated'}).available,false);
});
test('Computação: todas combinações de pedido, quota, capacidade e suporte',()=>{
 for(const mode of ['vm','platform'])for(const kernel of bool)for(let desired=1;desired<=6;desired++)for(let quota=1;quota<=6;quota++)for(let capacity=1;capacity<=6;capacity++){
  const r=C.compute({mode,kernel,desired,quota,capacity});let reference=0;
  if(mode==='vm'||!kernel)for(let k=1;k<=desired;k++)if(k<=quota&&k<=capacity)reference++;
  assert.equal(r.admitted,reference);assert.equal(r.deficit,desired-reference);
 }
});
test('Rede: tabela de requisitos e primeiro bloqueio para 96 combinações',()=>{
 for(const path of ['public','nat','endpoint'])for(const direction of ['outbound','inbound'])for(const route of bool)for(const address of bool)for(const policy of bool){
  const requirements=[['route',route],['initiation',direction==='outbound'||path==='public'],['address',path!=='public'||address],['policy',policy]];
  const missing=requirements.find(([,met])=>!met),r=C.network({path,direction,route,address,policy});assert.equal(r.stage,missing?missing[0]:'delivered');assert.equal(r.delivered,!missing);
 }
});
test('Armazenamento: interfaces exatas e replay independente do histórico retido',()=>{
 for(const kind of ['object','block','file'])for(const need of ['objects','database','shared'])for(const backup of bool)for(const deletion of bool){
  const r=C.storage({kind,need,backup,deletion});const pairs=new Set(['object:objects','block:database','file:shared']);assert.equal(r.compatible,pairs.has(kind+':'+need));
  let live='v1',retained=null;if(backup)retained=live;live='v2';if(deletion)live='ausente';assert.equal(r.current,live);assert.equal(r.restored,live==='ausente'&&retained?retained:live);
 }
});
test('IAM: conjunto autorizado e precedência de Deny, credencial independente',()=>{
 for(const principal of ['checkout','report'])for(const action of ['read','write'])for(const resource of ['orders','payroll'])for(const wide of bool)for(const deny of bool)for(const valid of bool){
  const grant=new Set(wide?['checkout:read:orders','checkout:write:orders','checkout:read:payroll','checkout:write:payroll','report:read:orders','report:write:orders','report:read:payroll','report:write:payroll']:['checkout:read:orders']);
  const r=C.iam({principal,action,resource,wide,deny,valid}),a=grant.has([principal,action,resource].join(':')),d=deny&&resource==='payroll';assert.equal(r.allowed,valid&&a&&!d);assert.equal(r.reason,!valid?'credential':d?'explicit-deny':a?'allow':'implicit-deny');
 }
});
test('Rotação: todas agendas contra intervalos de validade, publicação e cache',()=>{
 for(let publish=1;publish<=4;publish++)for(let refresh=1;refresh<=5;refresh++)for(let revoke=1;revoke<=5;revoke++)for(const overlap of bool){
  const r=C.rotation({publish,refresh,revoke,overlap});let expected=[];
  for(let t=0;t<=5;t++){
   const cached=t>=refresh&&refresh>=publish?'v2':'v1';const oldValid=t<revoke&&(overlap||t<1),newValid=t>=1,ok=cached==='v1'?oldValid:newValid;
   if(!ok)expected.push(t);assert.equal(r.history[t].cached,cached);assert.equal(r.history[t].published,t>=publish?'v2':'v1');assert.equal(r.history[t].ok,ok);
  }assert.deepEqual(r.failures,expected);
 }
 assert.deepEqual(C.rotation().failures,[]);assert.deepEqual(C.rotation({revoke:2}).failures,[2]);assert.deepEqual(C.rotation({refresh:1}).failures,[4,5]);assert.deepEqual(C.rotation({overlap:false}).failures,[1,2]);assert.deepEqual(C.rotation({publish:2,refresh:2,revoke:2}).failures,[]);
});
test('Entradas estritas e saídas isoladas sem mutar objetos congelados',()=>{
 const examples={responsibility:{mode:'paas',access:true},domains:{layout:'zones',data:'regional'},compute:{desired:4},network:{route:true},storage:{backup:true},iam:{valid:true},rotation:{publish:2}};
 for(const [name,input]of Object.entries(examples)){Object.freeze(input);const a=C[name](input),b=C[name](input);assert.deepEqual(a,b);a.rows[0][0]='alterado';assert.notDeepEqual(a,b);assert.equal(b.rows[0][0],C[name](input).rows[0][0]);}
 for(const name of ['responsibility','compute'])assert.throws(()=>C[name]({mode:'unknown'}));
 for(const name of ['domains','network','storage','iam'])assert.throws(()=>C[name]({[({domains:'layout',network:'path',storage:'kind',iam:'action'})[name]]:'UNKNOWN'}));
 for(const v of [false,null,'',1.2,0,7,'2x'])assert.throws(()=>C.compute({desired:v}));
 for(const v of [false,null,'',0,6])assert.throws(()=>C.rotation({revoke:v}));
 for(const [name,key]of [['responsibility','access'],['compute','kernel'],['network','route'],['storage','backup'],['iam','valid'],['rotation','overlap']])assert.throws(()=>C[name]({[key]:'false'}));
 assert.equal(C.compute({desired:'4'}).admitted,3);assert.deepEqual(C.rotation({publish:'2'}).failures,[]);
});
