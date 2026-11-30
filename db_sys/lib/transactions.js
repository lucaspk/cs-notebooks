(function(root){
'use strict';
const integer=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)throw new Error(`Informe inteiro de ${min} a ${max}.`);return v;};
const option=(v,a)=>{if(!a.includes(v))throw new Error('Opção inválida.');return v;};
const bool=v=>{if(typeof v!=='boolean')throw new Error('Controle deve ser booleano.');return v;};
function atomicity({mode='transaction',amount=30,failure='after-debit'}={}){
 option(mode,['transaction','autocommit']);integer(amount,1,150);option(failure,['none','after-debit','after-credit']);
 let persisted=[100,50],working=[100,50];const rows=[];let committed=false,aborted=false;
 if(amount>100){aborted=true;rows.push(['Validação','Saldo insuficiente','Sem escrita','Operação recusada']);}
 else {
 working[0]-=amount;if(mode==='autocommit')persisted=[...working];rows.push(['Débito',working.join(' / '),persisted.join(' / '),mode==='transaction'?'Ainda privado':'Escrita já confirmada']);
 if(failure==='after-debit')aborted=true;
 else {working[1]+=amount;if(mode==='autocommit')persisted=[...working];rows.push(['Crédito',working.join(' / '),persisted.join(' / '),mode==='transaction'?'Ainda privado':'Escrita já confirmada']);if(failure==='after-credit')aborted=true;else{persisted=[...working];committed=true;rows.push(['Conclusão','Operação finalizada',persisted.join(' / '),mode==='transaction'?'Commit de ambas as escritas':'Duas confirmações independentes']);}}
 }
 if(aborted){if(mode==='transaction')working=[...persisted];rows.push(['Interrupção',mode==='transaction'?'Rollback':'Sem rollback conjunto',persisted.join(' / '),'Sem confirmação de sucesso da operação']);}
 rows.push(['Estado confirmado',`A=${persisted[0]}; B=${persisted[1]}`,`Soma=${persisted[0]+persisted[1]}`,committed?'Sucesso observado':'Operação não confirmou sucesso']);
 return {persisted,working,committed,aborted,rows};
}
function isolation({scenario='nonrepeat',level='read-committed'}={}){
 option(scenario,['dirty','nonrepeat','lost-update','write-skew']);option(level,['read-uncommitted','read-committed','snapshot','serializable']);
 const stable=level==='snapshot'||level==='serializable';let anomaly=false,aborted=false,retry=false;let result;const rows=[];
 if(scenario==='dirty'){
 const read=level==='read-uncommitted'?40:100;anomaly=read===40;result={read,final:100};
 rows.push(['1','T1','Escreve 40 sem commit','Inicial 100'],['2','T2',`Lê ${read}`,anomaly?'Leitura não confirmada':'Somente versão confirmada'],['3','T1','Rollback','Confirmado volta/permanece 100']);
 }else if(scenario==='nonrepeat'){
 const second=stable?100:120;anomaly=second!==100;result={first:100,second,final:120};
 rows.push(['1','T1','Lê 100','Transação leitora permanece aberta'],['2','T2','Escreve e confirma120','Outro commit'],['3','T1',`Lê ${second}`,stable?'Visão estável desta transação':'Visão atualizada por instrução']);
 }else if(scenario==='lost-update'){
 let final;if(stable){aborted=true;if(level==='serializable'){retry=true;final=70;}else final=90;}else {final=80;anomaly=true;}
 result={final};rows.push(['1','T1 e T2','Leem100','T1 calcula90; T2 calcula80'],['2','T1','Confirma90','Débito10'],['3','T2',stable?'Conflito na mesma versão; aborta':'Confirma80 sobre cálculo antigo',stable?'Escrita concorrente detectada':'Débito10 desaparece']);
 if(retry)rows.push(['4','T2 nova tentativa','Lê90, calcula70, confirma','Retry ideal explícito']);
 }else {
 anomaly=level!=='serializable';aborted=!anomaly;retry=aborted;result={a:0,b:anomaly?0:1};
 rows.push(['1','T1 e T2','Leem A=1,B=1','Invariante: pelo menos um de plantão'],['2','T1','Confirma A=0','T1 só escreve A'],['3','T2',anomaly?'Confirma B=0':'Aborta por conflito de serialização','T2 só escreve B']);
 if(retry)rows.push(['4','T2 nova tentativa','Lê A=0; mantém B=1','Preserva invariante']);
 }
 rows.push(['Resultado',JSON.stringify(result),anomaly?'Anomalia do cenário observada':'Anomalia do cenário evitada',aborted?(retry?'Uma tentativa abortada; retry mostrado':'T2 abortada; retry ainda necessário'):'Sem abort neste histórico']);
 return {result,anomaly,aborted,retry,rows};
}
function locks({order='opposite',resolve='abort'}={}){
 option(order,['opposite','same']);option(resolve,['abort','none']);
 const tx=[{id:'T1',requests:['A','B'],next:0,state:'running'},{id:'T2',requests:order==='same'?['A','B']:['B','A'],next:0,state:'running'}];
 const owner={};const rows=[];let deadlock=false,resolved=false;let tick=0;
 const release=id=>{for(const key of Object.keys(owner))if(owner[key]===id)delete owner[key];};
 for(let round=0;round<10;round++){
 let progress=false;const waiting=[];
 for(const t of tx){if(t.state!=='running')continue;tick++;
 if(t.next===t.requests.length){t.state='committed';release(t.id);progress=true;rows.push([String(tick),t.id,'Commit','Libera todos os locks']);continue;}
 const resource=t.requests[t.next];if(!owner[resource]){owner[resource]=t.id;t.next++;progress=true;rows.push([String(tick),t.id,`Obtém X(${resource})`,'Mantém até commit/abort']);}
 else {waiting.push([t.id,owner[resource]]);rows.push([String(tick),t.id,`Espera X(${resource})`,`Aguarda ${owner[resource]}`]);}
 }
 const cycle=waiting.some(([a,b])=>waiting.some(([c,d])=>c===b&&d===a));
 if(cycle){deadlock=true;rows.push([String(tick),'Grafo','T1 → T2 → T1','Ciclo de espera']);if(resolve==='none')break;const victim=tx[1];victim.state='aborted';release(victim.id);resolved=true;progress=true;rows.push([String(++tick),'T2','Abort vítima; rollback assumido','Libera locks; retry não executado']);}
 if(tx.every(t=>t.state!=='running')||!progress)break;
 }
 rows.push(['Estado final',tx.map(t=>`${t.id}:${t.state}`).join(', '),deadlock?(resolved?'Ciclo resolvido':'Ciclo persiste'):'Sem ciclo','Dois recursos, locks exclusivos']);
 return {states:tx.map(t=>({id:t.id,state:t.state})),deadlock,resolved,owner:{...owner},rows};
}
function mvcc({mode='transaction',start=2,writer='committed',own=false,oldest=2}={}){
 option(mode,['transaction','statement']);option(start,[2,6]);option(writer,['committed','active','aborted']);bool(own);option(oldest,[2,6]);
 const visible=time=>writer==='committed'&&time>=5?120:100;
 const first=visible(start);const second=own?150:visible(mode==='transaction'?start:8);
 const conflict=own&&writer==='committed'&&start<5;
 // Retention conservatively includes the reader's initial view, even in statement mode.
 const horizon=Math.min(start,oldest);const reclaimOld=writer==='committed'&&horizon>=5;
 const rows=[['Versão inicial','100','Commit em0','Visível até ser substituída por commit5'],['Nova versão','120',writer==='committed'?'Commit em5':writer==='active'?'Ainda ativa em8':'Abortada','Só versão confirmada entra nas leituras externas'],['Leitura1',String(first),`Snapshot ${start}`,'Leitor começa em2 ou6'],['Leitura2',String(second),own?'Escrita própria privada150':`Snapshot ${mode==='transaction'?start:8}`,own?'Visibilidade própria antes de tentar commit':'Leitura em instante8'],['Tentativa de escrita',own?(conflict?'Conflito: abortar no commit':'Sem conflito com versão posterior ao início'):'Não escreve','Regra didática: first-committer-wins por item','Sem serializabilidade global demonstrada'],['Retenção',reclaimOld?'Versão100 pode ser coletada':'Manter versão100',`Horizonte conservador ${horizon}`,writer==='committed'?'Não coletar versão requerida por leitor antigo':'100 ainda é a versão confirmada corrente']];
 return {first,second,conflict,horizon,reclaimOld,rows};
}
const api={atomicity,isolation,locks,mvcc};root.TransactionsLab=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
