(function(root){
'use strict';
function integer(value,min,max,name){if(!Number.isInteger(value)||value<min||value>max)throw new Error(name+': inteiro entre '+min+' e '+max);return value;}
function choice(value,options,name){if(!options.includes(value))throw new Error(name+': opção inválida');return value;}
function boolean(value,name){if(typeof value!=='boolean')throw new Error(name+': booleano exigido');return value;}
// Conflicts are derived from the operations, not a preassigned label.
function serializable({schedule='skew',policy='snapshot'}={}){
 choice(schedule,['skew','serial','independent'],'schedule');choice(policy,['snapshot','serializable'],'policy');
 const op=(tx,kind,item)=>({tx,kind,item});
 const schedules={skew:[op(1,'r','A'),op(1,'r','B'),op(2,'r','A'),op(2,'r','B'),op(1,'w','A'),op(2,'w','B')],serial:[op(1,'r','A'),op(1,'r','B'),op(1,'w','A'),op(2,'r','A'),op(2,'r','B')],independent:[op(1,'r','A'),op(2,'r','B'),op(1,'w','A'),op(2,'w','B')]};
 const operations=schedules[schedule],edges=[];
 for(let i=0;i<operations.length;i++)for(let j=i+1;j<operations.length;j++){const a=operations[i],b=operations[j];if(a.tx!==b.tx&&a.item===b.item&&(a.kind==='w'||b.kind==='w')){const edge=a.tx+'→'+b.tx;if(!edges.includes(edge))edges.push(edge);}}
 const cyclic=edges.includes('1→2')&&edges.includes('2→1');
 const aborted=cyclic&&policy==='serializable';
 const final=schedule==='serial'||aborted?{A:0,B:1}:{A:0,B:0};
 // Independent transfers deliberately have no cross-item guard; they show that
 // serializability preserves correctly written transactions, not arbitrary code.
 const invariant=final.A+final.B>=1;
 const rows=operations.map((o,i)=>[i+1,'T'+o.tx,o.kind==='r'?'ler '+o.item:'desativar '+o.item,'histórico proposto']);
 rows.push(['Grafo',edges.join(', ')||'sem arestas',cyclic?'ciclo':'acíclico','conflitos entre transações'],['Política',policy,aborted?'abortar T2 e repetir':'aceitar histórico','resolução didática'],['Final',JSON.stringify(final),invariant?'ao menos um ativo':'invariante violado',aborted?'retry lê A=0 e mantém B=1':'transações confirmadas']);
 return {operations,edges,cyclic,aborted,final,invariant,rows};
}
function wal({stable=2,flush='both',enforce=true}={}){
 integer(stable,0,3,'stable');choice(flush,['none','A','both'],'flush');boolean(enforce,'enforce');
 const log=[{lsn:1,item:'A',before:100,after:70},{lsn:2,item:'B',before:50,after:80},{lsn:3,commit:true}];
 const disk={A:100,B:50},written=[],blocked=[];
 for(const record of log.filter(r=>r.item))if(flush==='both'||flush===record.item){if(enforce&&record.lsn>stable)blocked.push(record.item);else{disk[record.item]=record.after;written.push(record.item);}}
 const unsafe=written.some(item=>log.find(r=>r.item===item).lsn>stable);
 const committed=stable>=3;
 // This one-transaction before/after-image model supports steal + no-force.
 let recovered=null;
 if(!unsafe){recovered={...disk};for(const r of log.filter(r=>r.item&&r.lsn<=stable))recovered[r.item]=committed?r.after:r.before;}
 const rows=log.map(r=>[r.lsn,r.commit?'COMMIT':r.item+': '+r.before+' → '+r.after,r.lsn<=stable?'log durável':'só memória',r.commit?'sucesso só após flush':'imagem antes/depois']);
 rows.push(['Páginas',JSON.stringify(disk),'bloqueadas: '+(blocked.join(', ')||'nenhuma'),'estado no disco antes da falha'],['Resposta',committed?'commit pode ser reconhecido':'não reconhecer sucesso','prefixo durável '+stable,'commit em LSN3'],['Recuperação',recovered?JSON.stringify(recovered):'sem garantia',unsafe?'página sem log durável':'ordem WAL preservada',committed?'redo do vencedor':'undo do perdedor']);
 return {log,disk,written,blocked,unsafe,committed,recovered,rows};
}
const journal=()=>[{lsn:1,tx:1,item:'A',value:70},{lsn:2,tx:1,commit:true},{lsn:3,tx:2,item:'B',value:80},{lsn:4,tx:2,commit:true},{lsn:5,tx:3,item:'A',value:60}];
function recovery({end=5,checkpoint=2,flush=false}={}){
 integer(end,0,5,'end');choice(checkpoint,[0,2,4],'checkpoint');boolean(flush,'flush');
 if(checkpoint>end)return {valid:false,rows:[['Configuração','checkpoint posterior à falha','inválido','escolha checkpoint <= prefixo durável']]};
 const log=journal().filter(r=>r.lsn<=end),committed=log.filter(r=>r.commit).map(r=>r.tx);
 const checkpointState={A:100,B:50};for(const r of log)if(r.lsn<=checkpoint&&r.item)checkpointState[r.item]=r.value;
 const disk={...checkpointState};if(flush)for(const r of log)if(r.item&&committed.includes(r.tx))disk[r.item]=r.value;
 const recovered={...disk},redone=[],ignored=[],scanned=log.filter(r=>r.lsn>checkpoint);
 for(const r of scanned)if(r.item){if(committed.includes(r.tx)){recovered[r.item]=r.value;redone.push(r.lsn);}else ignored.push(r.lsn);}
 const rows=[['Checkpoint',checkpoint,JSON.stringify(checkpointState),'quiescente, páginas forçadas e marcador durável'],['Disco na falha',JSON.stringify(disk),flush?'vencedores já gravados':'só base do checkpoint','no-steal: perdedores nunca chegam à página']];
 for(const r of scanned)rows.push([r.lsn,'T'+r.tx,r.commit?'commit':r.item+'='+r.value,r.commit?'classificar vencedor':committed.includes(r.tx)?'redo idempotente':'ignorar perdedor']);
 rows.push(['Recuperado',JSON.stringify(recovered),'varridos '+scanned.length,'sem undo sob no-steal']);
 return {valid:true,checkpointState,disk,recovered,committed,scanned:scanned.length,redone,ignored,rows};
}
function backup({base=2,target=6,available=6,gap=0,verified=true}={}){
 choice(base,[0,2,4],'base');choice(target,[0,2,4,6],'target');integer(available,0,6,'available');integer(gap,0,6,'gap');boolean(verified,'verified');
 const changes={1:['A',70],3:['B',80],5:['A',60]};
 const snapshot={A:100,B:50};for(const [lsn,[item,value]] of Object.entries(changes))if(+lsn<=base)snapshot[item]=value;
 const errors=[];if(!verified)errors.push('backup inválido na verificação');if(target<base)errors.push('alvo anterior à base');if(target>base&&target>available)errors.push('log disponível termina antes do alvo');if(gap>base&&gap<=target)errors.push('lacuna no log LSN'+gap);
 let restored=null;if(!errors.length){restored={...snapshot};for(const [lsn,[item,value]] of Object.entries(changes))if(+lsn>base&&+lsn<=target)restored[item]=value;}
 const scanned=Math.max(0,target-base),lostCommits=(6-target)/2;
 const rows=[['Base',base,JSON.stringify(snapshot),'cópia consistente verificada: '+verified],['Cadeia','até '+available,'lacuna '+(gap||'nenhuma'),'necessária somente em (base, alvo]'],['Alvo',target,'commits posteriores excluídos: '+lostCommits,'ponto lógico, não segundos de RPO'],['Restauração',restored?JSON.stringify(restored):'não publicar',errors.join('; ')||'cadeia completa','primeiro validar, depois disponibilizar'],['Trabalho estimado',scanned+' registros','2 páginas de base','proxy, não RTO medido']];
 return {snapshot,restored,errors,scanned,lostCommits,rows};
}
function replication({received=2,applied=1,policy='async',route='replica',token=4,wait=false}={}){
 integer(received,0,4,'received');integer(applied,0,4,'applied');integer(token,0,4,'token');choice(policy,['async','receipt','apply'],'policy');choice(route,['replica','primary'],'route');boolean(wait,'wait');
 const effectiveApplied=Math.min(applied,received),acked=policy==='async'?4:policy==='receipt'?received:effectiveApplied;
 let visible=route==='primary'?4:effectiveApplied;
 if(route==='replica'&&wait&&received>=token)visible=Math.max(visible,token);
 const pending=wait&&visible<token,value=pending?null:100-10*visible;
 const acknowledgedLost=Math.max(0,acked-received),unreplicated=4-received;
 const rows=[['Primário',4,'saldo60','quatro commits locais duráveis'],['Recebido durável',received,'aplicado '+effectiveApplied,applied>received?'pedido de aplicação limitado ao recebido':'aplicação <= recebimento'],['Confirmação ao cliente',acked,policy,'política de resposta, não desfaz commits locais'],['Leitura',pending?'aguardando':value,'posição visível '+visible,route+(wait?' com barreira '+token:' sem barreira')],['Perda do primário',unreplicated+' commits ausentes',acknowledgedLost+' reconhecidos ausentes','replica recebida é durável; aplicação posterior possível']];
 return {effectiveApplied,acked,visible,pending,value,acknowledgedLost,unreplicated,rows};
}
function design({stock=1,quantity=1,atomic=false,unique=true,retry=false,index=true}={}){
 integer(stock,1,3,'stock');integer(quantity,1,2,'quantity');for(const [name,value] of Object.entries({atomic,unique,retry,index}))boolean(value,name);
 let remaining=stock;const orders=[],events=[];let lookups=0;
 // Two distinct requests see the same initial stock if the guard is outside
 // the transaction. A later retry sees the resulting current stock.
 function request(id,snapshot){lookups+=index?1:2;if(unique&&orders.some(o=>o.request===id)){events.push([id,'já reservado',remaining,'retornar resultado anterior']);return;}
 const seen=atomic?remaining:snapshot;
 if(seen<quantity){events.push([id,'rejeitado',remaining,'estoque insuficiente']);return;}
 remaining=seen-quantity;orders.push({request:id,product:'P',quantity});events.push([id,'aceito',remaining,atomic?'guarda e decremento atômicos':'leitura antiga + sobrescrita']);}
 request('R1',stock);request('R2',stock);if(retry)request('R1',remaining);
 const reserved=orders.reduce((sum,o)=>sum+o.quantity,0),invariant=remaining>=0&&remaining+reserved===stock,duplicate=orders.filter(o=>o.request==='R1').length>1;
 const rows=[['Contrato','Produto(PK id, estoque)','Reserva(PK id, FK produto, UNIQUE pedido se ativo)','quantidade positiva; mesmo payload no retry'],...events,['Conservação','inicial '+stock,'reservado '+reserved+'; restante '+remaining,invariant?'preservada':'violada'],['Retry',duplicate?'efeito duplicado':'sem duplicação observada','unicidade '+unique,'sem duplicação nesta amostra não prova segurança'],['Acesso',lookups+' sondagens','índice '+index,'catálogo de 2 produtos; não altera isolamento']];
 return {remaining,orders,reserved,invariant,duplicate,lookups,events,rows};
}
const api={serializable,wal,recovery,backup,replication,design};root.RecoveryDesignLab=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
