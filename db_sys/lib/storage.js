(function(root){
'use strict';
const integer=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)throw new Error(`Informe inteiro de ${min} a ${max}.`);return v;};
const option=(v,allowed)=>{if(!allowed.includes(v))throw new Error('Opção inválida.');return v;};
const bool=v=>{if(typeof v!=='boolean')throw new Error('Controle deve ser booleano.');return v;};
function evolution({mode='staged',stage=1,duplicate=true,incoming=true}={}){
 option(mode,['direct','staged']);integer(stage,0,4);bool(duplicate);bool(incoming);
 const data=[{id:1,email:'ana@escola'},{id:2,email:null},{id:3,email:duplicate?'ana@escola':'caio@escola'}];
 const steps=[];const protectedWrites=mode==='staged'&&stage>=1;
 if(incoming){if(protectedWrites)steps.push(['Escrita concorrente','id4, email NULL','Rejeitada','Proteção de novas escritas já ativa']);else{data.push({id:4,email:null});steps.push(['Escrita concorrente','id4, email NULL','Aceita','Esquema antigo ainda permite ausência']);}}
 if(mode==='staged'&&stage>=2){for(const row of data)if(row.email===null)row.email=`aluno${row.id}@escola`;steps.push(['Backfill','NULL corrigido com dado confirmado','Concluído','Hipótese: fonte externa confiável disponível']);}
 if(mode==='staged'&&stage>=3){const seen=new Set();for(const row of data){if(seen.has(row.email))row.email=`aluno${row.id}@escola`;seen.add(row.email);}steps.push(['Deduplicação','Conflitos corrigidos com dado confirmado','Concluída','Não inventar valores em migração real']);}
 const missing=data.filter(r=>r.email===null).map(r=>r.id);const repeated=data.filter(r=>r.email!==null&&data.some(other=>other.id!==r.id&&other.email===r.email)).map(r=>r.id);
 const valid=missing.length===0&&repeated.length===0;const validationAttempted=mode==='direct'||stage===4;const activated=validationAttempted&&valid;
 const rows=[...steps,...data.map(r=>['Dado atual',String(r.id),r.email===null?'NULL':r.email,'Instância após etapas escolhidas']),['Diagnóstico',`Sem email: ${missing.join(', ')||'nenhum'}`,`Duplicados: ${repeated.join(', ')||'nenhum'}`,valid?'Dados compatíveis':'Dados incompatíveis'],['Restrição global',activated?'Validada e ativa':validationAttempted?'Validação falhou':'Ainda não validada',protectedWrites?'Novas escritas protegidas':'Regra antiga nas novas escritas','Objetivo: email obrigatório e único']];
 return {data,missing,repeated,protectedWrites,activated,validationAttempted,rows};
}
function pages({count=100,pageSize=1024,recordSize=60,layout='packed',access='scan',target=80,cached=0}={}){
 integer(count,1,500);option(pageSize,[512,1024,4096]);integer(recordSize,16,256);option(layout,['packed','scattered']);option(access,['scan','direct']);integer(target,1,500);integer(cached,0,20);
 const capacity=Math.floor((pageSize-64)/(recordSize+4));const perPage=layout==='packed'?capacity:1;const totalPages=Math.ceil(count/perPage);const found=target<=count;const targetPage=found?Math.floor((target-1)/perPage)+1:null;
 const visited=access==='direct'?(found?[targetPage]:[]):Array.from({length:found?targetPage:totalPages},(_,i)=>i+1);
 const reads=visited.filter(p=>p>cached).length;
 const rows=visited.map(p=>[`Página ${p}`,`${(p-1)*perPage+1}–${Math.min(count,p*perPage)}`,p<=cached?'Cache':'Leitura do dispositivo',found&&p===targetPage?'Contém alvo':'Sem alvo']);
 rows.push(['Organização',`${capacity} registros cabem por página`,`${totalPages} páginas usadas`,`64 bytes cabeçalho + ${recordSize}+4 por registro`]);
 rows.push(['Busca',found?'Encontrado':'Ausente',`${visited.length} páginas acessadas; ${reads} leituras frias`,access==='direct'?'Diretório exato fornecido, inclusive ausência':'Varredura até alvo ou fim']);
 return {capacity,totalPages,targetPage,found,visited,reads,rows};
}
function btree({count=64,fanout=4,low=30,width=5}={}){
 integer(count,8,128);option(fanout,[2,4,8]);integer(low,1,128);integer(width,0,16);
 let serial=0;const leaves=[];for(let k=1;k<=count;k+=4)leaves.push({id:`L${++serial}`,min:k,keys:Array.from({length:Math.min(4,count-k+1)},(_,i)=>k+i)});
 let level=leaves;while(level.length>1){const next=[];for(let i=0;i<level.length;i+=fanout)next.push({id:`I${++serial}`,min:level[i].min,children:level.slice(i,i+fanout)});level=next;}
 const path=[];let node=level[0];while(node.children){path.push(node.id);node=node.children.filter(c=>c.min<=low).at(-1)||node.children[0];}path.push(node.id);
 const start=leaves.indexOf(node);const scanned=[];const result=[];for(let i=start;i<leaves.length;i++){if(i>start&&leaves[i].min>low+width)break;scanned.push(leaves[i].id);for(const key of leaves[i].keys)if(key>=low&&key<=low+width)result.push(key);}
 const pageReads=path.length-1+scanned.length;
 const rows=path.map((id,i)=>['Descida',id,i===path.length-1?'Folha inicial':'Página interna','Separadores guiam pela menor chave da subárvore']);
 scanned.forEach(id=>rows.push(['Varredura de folhas',id,leaves.find(l=>l.id===id).keys.join(', '),'Folhas vizinhas em ordem']));
 rows.push(['Resultado',result.join(', ')||'Vazio',`${pageReads} páginas de índice; ${path.length} na descida`,`Intervalo inclusivo ${low}–${low+width}`]);
 rows.push(['Comparação',`${leaves.length} folhas numa varredura completa`,'4 chaves por folha',`Fanout máximo ${fanout}; sem cache ou páginas de dados`]);
 return {result,path,scanned,pageReads,leaves:leaves.length,rows};
}
function composite({order='tenant-day',tenant='A',minimum=3,projection='id',include=false}={}){
 option(order,['tenant-day','day-tenant']);option(tenant,['A','B','C']);integer(minimum,1,5);option(projection,['id','amount']);bool(include);
 const data=[];let id=0;for(const t of ['A','B','C'])for(let day=1;day<=4;day++)for(let j=0;j<2;j++)data.push({id:++id,tenant:t,day,amount:id*10});
 const sorted=[...data].sort((a,b)=>order==='tenant-day'?a.tenant.localeCompare(b.tenant)||a.day-b.day||a.id-b.id:a.day-b.day||a.tenant.localeCompare(b.tenant)||a.id-b.id);
 const candidates=sorted.filter(r=>r.day>=minimum&&(order==='day-tenant'||r.tenant===tenant));const result=candidates.filter(r=>r.tenant===tenant);
 const covering=projection==='id'||include;const fetches=covering?0:result.length;
 const rows=candidates.map(r=>[`Entrada ${r.id}`,`${r.tenant} · dia${r.day}`,r.tenant===tenant?'Passa residual':'Descartada no índice',r.tenant===tenant?(projection==='id'?`id=${r.id}`:covering?`valor=${r.amount} no índice`:`valor=${r.amount} na tabela`):'Sem busca na tabela']);
 rows.push(['Faixa candidata',`${candidates.length} entradas`,`${result.length} correspondências`,order==='tenant-day'?'Igualdade no prefixo, depois intervalo':'Intervalo no primeiro campo; tenant residual']);
 rows.push(['Cobertura',covering?'Coberto':'Exige tabela',`${fetches} buscas na tabela`,include?'Payload valor incluído':'Índice sempre contém tenant, dia e id']);
 return {candidates,result,covering,fetches,rows};
}
function plan({actual=10,estimate=1,layout='scattered',random=4,covering=false}={}){
 integer(actual,0,100);integer(estimate,0,100);option(layout,['scattered','clustered']);integer(random,1,10);bool(covering);
 function costs(percent){const matches=percent*10;const leafPages=Math.ceil(matches/50);const heapPages=covering?0:layout==='scattered'?Math.min(100,matches):Math.ceil(matches/10);return {matches,leafPages,heapPages,index:3+leafPages+heapPages*random,scan:100};}
 const predicted=costs(estimate),observed=costs(actual);const chosen=predicted.index<predicted.scan?'index':'scan';const best=observed.index<observed.scan?'index':'scan';
 const rows=[['Estimativa',`${predicted.matches} linhas`,`${predicted.heapPages} páginas de dados`,`Índice ${predicted.index}; sequencial ${predicted.scan}`],['Realidade do modelo',`${observed.matches} linhas`,`${observed.heapPages} páginas de dados`,`Índice ${observed.index}; sequencial ${observed.scan}`],['Plano escolhido',chosen,`Custo realizado ${observed[chosen]}`,`Menor custo real: ${best} (${observed[best]})`],['Regra','1000 linhas, 100 páginas','Índice: 3 + folhas + dados × peso',`Peso aleatório ${random}; custo sequencial 1/página`]];
 return {predicted,observed,chosen,best,regret:observed[chosen]-observed[best],rows};
}
function joinAlgorithms({algorithm='hash',leftRepeat=1,rightRepeat=1,memory=3,sorted=false}={}){
 option(algorithm,['nested','hash','merge']);integer(leftRepeat,1,4);integer(rightRepeat,1,4);integer(memory,1,12);bool(sorted);
 const left=Array.from({length:leftRepeat},(_,copy)=>[1,2,2,3].map((key,i)=>({id:`A${copy*4+i+1}`,key}))).flat();
 const right=Array.from({length:rightRepeat},(_,copy)=>[2,2,4].map((key,i)=>({id:`B${copy*3+i+1}`,key}))).flat();
 const nested=[];let comparisons=0;for(const a of left)for(const b of right){comparisons++;if(a.key===b.key)nested.push([a.id,b.id]);}
 const hash=[];let probes=0;for(let i=0;i<right.length;i+=memory){const map=new Map();for(const b of right.slice(i,i+memory)){if(!map.has(b.key))map.set(b.key,[]);map.get(b.key).push(b);}for(const a of left){probes++;for(const b of map.get(a.key)||[])hash.push([a.id,b.id]);}}
 const la=[...left].sort((a,b)=>a.key-b.key),rb=[...right].sort((a,b)=>a.key-b.key);const merge=[];let i=0,j=0,mergeComparisons=0;
 while(i<la.length&&j<rb.length){mergeComparisons++;if(la[i].key<rb[j].key)i++;else if(la[i].key>rb[j].key)j++;else {let endA=i,endB=j;while(endA<la.length&&la[endA].key===la[i].key)endA++;while(endB<rb.length&&rb[endB].key===rb[j].key)endB++;for(const a of la.slice(i,endA))for(const b of rb.slice(j,endB))merge.push([a.id,b.id]);i=endA;j=endB;}}
 const sortUnits=sorted?0:left.length*Math.ceil(Math.log2(left.length))+right.length*Math.ceil(Math.log2(right.length));
 const costs={nested:comparisons,hash:right.length+probes,merge:mergeComparisons+sortUnits};const results={nested,hash,merge};const result=results[algorithm];
 const rows=[['Nested loop',`${comparisons} comparações`,`${nested.length} pares`,'Todos os pares candidatos'],['Hash em lotes',`${right.length} construções + ${probes} probes`,`${hash.length} pares`,`${Math.ceil(right.length/memory)} lotes; memória ${memory} registros`],['Merge',`${mergeComparisons} comparações + ${sortUnits} unidades de ordenação`,`${merge.length} pares`,sorted?'Entradas já ordenadas globalmente':'Ordenação estimada por n × ceil(log2 n)']];
 result.forEach(([a,b])=>rows.push(['Par produzido',a,b,algorithm]));
 return {left,right,result,results,costs,probes,sortUnits,rows};
}
const api={evolution,pages,btree,composite,plan,joinAlgorithms};root.StorageLab=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
