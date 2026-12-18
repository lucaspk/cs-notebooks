(function(root){'use strict';
function choice(v,d,allowed){v=v===undefined?d:v;if(!allowed.includes(v))throw new TypeError('Opção inválida');return v;}
function flag(v,d){v=v===undefined?d:v;if(typeof v!=='boolean')throw new TypeError('Booleano esperado');return v;}
function integer(v,d,min,max){v=v===undefined?d:v;if(!(typeof v==='number'||typeof v==='string'&&/^\d+$/.test(v))||!Number.isInteger(+v)||+v<min||+v>max)throw new TypeError('Inteiro inválido');return +v;}
function autoscale(s={}){
 const metric=choice(s.metric,'offered',['offered','served']),lag=integer(s.lag,0,0,2),boot=integer(s.boot,1,1,2),max=integer(s.max,4,2,6),backend=choice(s.backend,'12',['4','12']);
 const demand=[2,2,8,8,8,2,2,2],history=[],pending=[];let ready=2;
 for(let tick=0;tick<demand.length;tick++){
  while(pending.length&&pending[0]<=tick){pending.shift();ready++;}
  const sample=tick-1-lag,observed=sample<0?2:metric==='offered'?demand[sample]:history[sample].served;
  const desired=Math.max(2,Math.min(max,Math.ceil(observed/2))),created=Math.max(0,desired-ready-pending.length);
  for(let k=0;k<created;k++)pending.push(tick+boot);
  const served=Math.min(demand[tick],ready*2,+backend),rejected=demand[tick]-served;
  history.push({tick,demand:demand[tick],sample,observed,desired,created,ready,pending:pending.length,served,rejected});
 }
 return {history,rejected:history.reduce((n,e)=>n+e.rejected,0),rows:history.map(e=>['t='+e.tick+' / carga '+e.demand,'Métrica '+e.observed+' de t='+e.sample+' / alvo '+e.desired,e.ready+' prontas, '+e.pending+' iniciando',e.served+' atendidas / '+e.rejected+' recusadas'])};
}
function events(s={}){
 const concurrency=integer(s.concurrency,1,1,2),budget=choice(s.budget,'600',['450','490','600']),warm=flag(s.warm,false),acklost=flag(s.acklost,true),dedup=flag(s.dedup,true);
 const slots=Array(concurrency).fill(warm),queue=['E1','E2'],seen=new Set(),effects=[],history=[];let retry=false,wave=0;
 while(queue.length){const batch=queue.splice(0,concurrency);for(let i=0;i<batch.length;i++){
  const id=batch[i],cold=!slots[i],init=cold?400:0,effectAt=init+80,endAt=init+100,effected=effectAt<=+budget;
  slots[i]=true;const applied=effected&&(!dedup||!seen.has(id));if(applied){effects.push(id);seen.add(id);}
  const timeout=endAt>+budget,lost=id==='E1'&&acklost&&!retry&&!timeout;
  history.push({wave,slot:i+1,id,cold,effectAt,endAt,applied,status:timeout?(effected?'timeout-after-effect':'timeout-before-effect'):lost?'ack-lost':'success'});
  if(id==='E1'&&!retry&&(timeout||lost)){queue.push('E1');retry=true;}
 }wave++;}
 return {history,effects,rows:history.map(e=>['Onda '+e.wave+' / '+e.id+' / slot '+e.slot,e.cold?'Inicialização400ms':'Ambiente aquecido',e.status+' / efeito '+(e.applied?'aplicado':'não aplicado'),'Efeito em '+e.effectAt+'ms, resposta em '+e.endAt+'ms / orçamento '+budget+'ms'])};
}
function plan(s={}){
 const bound=flag(s.bound,true),replace=flag(s.replace,false),fail=flag(s.fail,false);
 const resources=[{name:'network',depends:[]},{name:'database',depends:['network']},{name:'api',depends:['network','database']}];
 const actions=[],executed=[];let database='db-old',api='db-old',network=true;
 if(!bound){for(const r of resources)actions.push({name:r.name,kind:'create',depends:r.depends.slice()});}
 else if(replace){actions.push({name:'database',kind:'create-replacement',depends:['network']},{name:'api',kind:'update-reference',depends:['database']},{name:'db-old',kind:'destroy',depends:['api']});}
 if(!bound){network=false;database=null;api=null;}
 for(const a of actions){if(fail&&a.name==='api'){executed.push({...a,status:'failed'});break;}
  if(a.name==='network')network=true;
  if(a.name==='database')database='db-new';
  if(a.name==='api')api=database;
  executed.push({...a,status:'done'});
 }
 const duplicateRisk=!bound,complete=executed.length===actions.length&&!executed.some(a=>a.status==='failed');
 return {actions,executed,complete,duplicateRisk,network,database,api,oldRetained:bound&&(database==='db-old'||!complete),rows:[['Vínculo no estado',bound?'Objetos conhecidos':'Estado sem vínculos',duplicateRisk?'Risco de duplicar objetos remotos existentes':'Identidade preservada','Recursos remotos antigos existem antes da simulação'],...actions.map((a,i)=>['Plano '+(i+1),a.kind+' '+a.name,'Depende: '+(a.depends.join(', ')||'nenhum'),'Ordem didática fixa']),...executed.map(a=>['Aplicação',a.name,a.status,'Sem rollback global']),['Resultado','Banco '+database+' / API aponta '+api,complete?'Plano concluído':'Aplicação parcial','Mudança de identidade não migra dados automaticamente']]};
}
function drift(s={}){
 const change=choice(s.change,'manual',['none','manual','deleted']),refresh=flag(s.refresh,true),mode=choice(s.mode,'restore',['restore','adopt','refresh-only']);
 const desired=2,remembered=2,observed=change==='none'?2:change==='manual'?4:null;
 const known=refresh?observed:remembered;let configured=desired,remote=observed,stored=known,action='none';
 if(mode==='adopt'){if(!refresh)action='need-observation';else if(observed===null)action='cannot-adopt-missing';else{configured=observed;action='edit-config';}}
 if(mode==='restore'&&known!==desired){action=known===null?'create':'update';remote=desired;stored=desired;}
 const matches=remote===configured;
 return {desired:configured,remembered,observed,stored,remote,action,matches,rows:[['Configuração inicial','replicas=2','Intenção','Não muda por refresh'],['Estado anterior','replicas=2','Memória local','Vínculo/atributo conhecido'],['Remoto após evento',observed===null?'Objeto ausente':observed,change,'Observação real fornecida ao modelo'],['Leitura de refresh',refresh?'Sim':'Não',known===null?'Ausente':known,'Sem refresh o plano usa memória antiga'],['Decisão',mode,action,'Adotar exige editar configuração; objeto ausente não pode ser adotado'],['Fim','Config '+configured+' / estado '+stored+' / remoto '+remote,matches?'Configuração coincide com remoto':'Diferença permanece','Refresh-only não corrige infraestrutura nem intenção']]};
}
function costs(s={}){
 const replicas=integer(s.replicas,3,1,6),hours=integer(s.hours,10,1,24),storage=integer(s.storage,20,0,100),egress=integer(s.egress,10,0,100),quota=integer(s.quota,4,1,6),budget=integer(s.budget,30,1,100);
 // Centavos de uma moeda fictícia: 50/instância-h, 2/GiB no período, 10/GiB de saída.
 const compute=replicas*hours*50,disks=storage*2,transfer=egress*10,total=compute+disks+transfer,admissible=replicas<=quota,within=total<=budget*100;
 const money=c=>(c/100).toFixed(2)+' UM';
 return {compute,disks,transfer,total,admissible,within,rows:[['Computação',replicas+' × '+hours+' instância-h',money(compute),'0,50 UM por instância-h'],['Armazenamento',storage+' GiB no período',money(disks),'0,02 UM/GiB por período fictício'],['Saída',egress+' GiB',money(transfer),'0,10 UM/GiB'],['Total do pedido',money(total),within?'Dentro do orçamento':'Acima do orçamento','Orçamento '+budget+' UM; alerta não bloqueia uso'],['Admissão',replicas+' instâncias / quota '+quota,admissible?'Dentro da quota':'Excede quota','Estimativa do pedido, mesmo se recusado; capacidade não modelada']]};
}
const api={autoscale,events,plan,drift,costs};root.DistributedElasticity=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
