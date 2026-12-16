(function(root){'use strict';
function int(v,min,max,name){if(!Number.isInteger(v)||v<min||v>max)throw new RangeError(name);}
function flag(v,name){if(typeof v!=='boolean')throw new TypeError(name);}
function option(v,choices,name){if(!choices.includes(v))throw new RangeError(name);}
function paxos({chosen=true,ignore=false,preempt=false}={}){
 [chosen,ignore,preempt].forEach(v=>flag(v,'flag'));
 const acceptors=['a','b','c'].map((id,i)=>({id,promise:1,accepted:i<(chosen?2:1)?{ballot:1,value:'X'}:null}));
 const replies=acceptors.slice(1).map(a=>{a.promise=2;return {id:a.id,accepted:a.accepted&&{...a.accepted}};});
 const prior=replies.map(r=>r.accepted).filter(Boolean).sort((a,b)=>b.ballot-a.ballot)[0];
 const value=prior&&!ignore?prior.value:'Y';if(preempt)acceptors[2].promise=3;
 const accepted=[];for(const a of acceptors.slice(1))if(a.promise<=2){a.promise=2;a.accepted={ballot:2,value};accepted.push(a.id);}
 const secondChosen=accepted.length>=2,safe=!(chosen&&secondChosen&&value!=='X');
 return {replies,value,accepted,secondChosen,safe,acceptors,rows:[['Rodada1 / proposta1','a'+(chosen?', b':''),'aceitaram X',chosen?'X escolhido por2/3':'Uma aceitação não escolhe X'],['Prepare2','b, c',replies.map(r=>r.id+': '+(r.accepted?r.accepted.value+'@'+r.accepted.ballot:'vazio')).join('; '),'Respostas incluem aceitação persistente'],['Proposta2',value,ignore?'ignora histórico: modo inseguro':'maior proposta aceita nas respostas ou valor próprio','Promessa não é aceitação'],['Accept2',accepted.join(', ')||'ninguém',secondChosen?'escolhido '+value:'sem nova escolha',preempt?'c prometeu3 e rejeita2':'Quórum fixo2/3'],['Segurança do traço',safe?'sem duas escolhas diferentes':'X e Y escolhidos','um único decreto','Não simula todas as agendas de Paxos']]};
}
function vote({term=5,lastterm=2,index=3,reachable=1}={}){
 int(term,4,6,'term');int(lastterm,1,3,'lastterm');int(index,1,5,'index');int(reachable,0,2,'reachable');
 // B já incrementou e persistiu seu termo/voto próprio. Índice e termo resumem logs válidos escolhidos separadamente.
 const fresh=lastterm>2||(lastterm===2&&index>=3),voters=[];
 for(let i=0;i<reachable;i++){
  const oldvote=i===0?'A':null,grant=term>=4&&fresh&&(term>4||oldvote===null);
  voters.push({id:i===0?'A':'C',term:Math.max(4,term),vote:term>4?(grant?'B':null):(grant?'B':oldvote),grant});
 }
 const votes=1+voters.filter(v=>v.grant).length,elected=votes>=2;
 return {fresh,voters,votes,elected,rows:[['Candidatura B','termo '+term+'; último ('+lastterm+','+index+')','auto-voto persistido','Eleição local disparada por timeout assumido'],['Logs dos votantes','último (2,3)',fresh?'B tão atualizado quanto':'B desatualizado','Compara termo antes do índice'],...voters.map(v=>['RequestVote → '+v.id,'termo local '+v.term,v.grant?'concede B':'recusa','A já votou A no termo4; C ainda não votou']),['Apuração',votes+'/3 votos',elected?'B eleito':'B candidato','Maioria2; silêncio não concede voto']]};
}
function log({variant='conflict',match=true,heartbeat=false}={}){
 option(variant,['conflict','extra'],'variant');flag(match,'match');flag(heartbeat,'heartbeat');
 const leader=[{term:1,value:'a'},{term:2,value:'b'},{term:3,value:'c'}];
 let follower=variant==='conflict'?[...leader.slice(0,2),{term:2,value:'x'},{term:2,value:'y'}]:[...leader,{term:4,value:'d'}];
 follower=follower.map(x=>({...x}));const before=follower.map(x=>({...x})),prevIndex=2,prevTerm=match?2:1;
 const accepted=follower[prevIndex-1].term===prevTerm;
 if(accepted&&!heartbeat){const pos=2;if(follower[pos]&&follower[pos].term!==leader[pos].term)follower=follower.slice(0,pos);if(follower.length<=pos)follower.push({...leader[pos]});}
 return {before,follower,accepted,rows:[['Antes',before.map(e=>e.value+'@'+e.term).join(' '),'seguidor','Índices começam em1'],['AppendEntries','prev=(2,'+prevTerm+'); '+(heartbeat?'sem entradas':'entrada3=c@3'),accepted?'prefixo confere':'rejeitado sem alteração','Termo RPC5 aceito por hipótese'],['Depois',follower.map(e=>e.value+'@'+e.term).join(' '),accepted?'RPC aceito':'líder deve recuar nextIndex','Remove sufixo só ao encontrar entrada conflitante'],['Contrato','mesmo índice e termo','prefixo compatível sob invariantes Raft','Não repara corrupção bizantina de comandos no mesmo termo']]};
}
function commit({target=2,acks=3,unsafe=false,apply=false}={}){
 int(target,2,3,'target');int(acks,1,5,'acks');flag(unsafe,'unsafe');flag(apply,'apply');
 const current=target===3,advanced=acks>=3&&(current||unsafe),commitIndex=advanced?target:1,applied=apply?commitIndex:1;
 return {advanced,commitIndex,applied,safe:!advanced||current,rows:[['Líder termo3','log: 1@1, 2@2, 3@3','commit inicial1 / aplicado1','Cinco votantes; quórum3'],['Replicação até índice'+target,acks+'/5 incluindo líder',acks>=3?'maioria':'sem maioria','ACK pressupõe log durável'],['Avanço direto',unsafe?'contagem sem regra de termo: inseguro':'exige entrada do termo atual','commitIndex='+commitIndex,current?'Entrada3@3 pode comprometer prefixo':'Entrada2@2 não avança só por contagem'],['Aplicação',apply?'aplica até commit':'executor atrasado','lastApplied='+applied,'Comprometer prefixo não significa já executá-lo']]};
}
function recovery({loss='none',rebuild=true}={}){
 option(loss,['none','vote','all'],'loss');flag(rebuild,'rebuild');
 const term=loss==='all'?0:4,vote=loss==='none'?'A':null,logLength=loss==='all'?0:2;
 const grantsB=4>term||(4===term&&vote===null);
 const value=logLength<2?10:(rebuild?15:20);
 return {term,vote,logLength,grantsB,value,safe:loss==='none'&&rebuild,rows:[['Antes do crash','termo4; votoA; log1:set10, 2:add5','estado15; ambas entradas comprometidas','Voto e log gravados antes de respostas'],['Reinício / disco',loss,'termo'+term+'; voto'+(vote||'vazio')+'; log'+logLength,loss==='none'?'Estado persistente preservado':'Perda deliberada viola hipótese'],['RequestVote B no termo4','candidato atualizado por hipótese',grantsB?'concede voto B':'nega: já votou A',grantsB?'Risco de dois votos no mesmo termo':'Persistência restringe reinício'],['Máquina reconstruída',rebuild?'snapshot índice1=10 + entrada2':'reutiliza15 mas esquece lastApplied=2','valor='+value,logLength<2?'Perdeu entrada comprometida':rebuild?'Rebuild não duplica efeito':'Reaplica add5 indevidamente']]};
}
function reads({mode='barrier',quorum=false,applied=2}={}){
 option(mode,['barrier','local'],'mode');flag(quorum,'quorum');int(applied,2,4,'applied');
 // Nova liderança/termo atual e commit4 já foram estabelecidos fora do modelo; barreira é por requisição.
 const authorized=mode==='barrier'&&quorum,respond=mode==='local'||(authorized&&applied>=4),value=respond?(applied>=4?20:10):null;
 return {authorized,respond,value,linear:respond?authorized&&applied>=4:null,rows:[['Estado confirmado','write20 concluída antes da leitura','readIndex=4','Cliente exige ordem de tempo real'],['Barreira da requisição',quorum?'confirmação de maioria no termo atual':'sem confirmação atual',authorized?'autoridade confirmada':'autoridade não estabelecida','Termo atual já tem entrada comprometida por hipótese'],['Aplicação local','lastApplied='+applied,applied>=4?'prefixo4 disponível':'aguarda apply≥4','Confirmação de autoridade não atualiza a máquina'],['Resposta',respond?'valor '+value:'bloqueia / aguarda',mode==='local'?'atalho sem contrato linear':'barreira + aplicação','Valor correto por acaso não prova autoridade']]};
}
const old=['a','b','c'],next=['c','d','e'];
function majority(set,acks){return set.filter(x=>acks.includes(x)).length>=2;}
function reconfigure({acks='abc',mode='joint'}={}){
 option(acks,['abc','cde','bcd','abde','abcde'],'acks');option(mode,['joint','old','new'],'mode');
 const ids=[...acks],oldMajority=majority(old,ids),newMajority=majority(next,ids),accepted=mode==='joint'?oldMajority&&newMajority:mode==='old'?oldMajority:newMajority;
 return {oldMajority,newMajority,accepted,rows:[['Configurações','antiga abc / nova cde','maioria2 em cada','Mudança coordenada pelo log assumida'],['ACKs desta entrada',ids.join(', '),'antiga '+old.filter(x=>ids.includes(x)).length+'; nova '+next.filter(x=>ids.includes(x)).length,'Não basta maioria da união'],['Regra',mode,accepted?'limiar satisfeito':'não satisfaz limiar','joint exige ambas; modos isolados são contraexemplos durante transição'],['Contraexemplo de troca abrupta','ab pode escolher X; de pode escolher Y','quóruns disjuntos','Somente geometria; não executa protocolo de mudança']]};
}
function snapshot({cut=2,atomic=true,compatible=true}={}){
 int(cut,1,3,'cut');flag(atomic,'atomic');flag(compatible,'compatible');
 // Operações: set10@1, add5@2, add2@3. Snapshot só inclui prefixo aplicado.
 const values=[0,10,15,17],terms=[0,1,2,3],storedIndex=cut,storedValue=atomic?values[cut]:values[cut-1];
 const suffix=compatible?[{index:2,term:2,delta:5},{index:3,term:3,delta:2}].filter(e=>e.index>cut):[];
 const value=storedValue+suffix.reduce((s,e)=>s+e.delta,0);
 return {storedIndex,storedTerm:terms[cut],storedValue,suffix,value,safe:atomic,rows:[['Prefixo aplicado','set10, add5, add2','corte='+cut,'Nunca compactar entrada não aplicada'],['Snapshot publicado','lastIncludedIndex='+cut+'; term='+terms[cut],'estado='+storedValue,atomic?'estado + metadados publicados juntos':'metadado novo com estado anterior: inseguro'],['Sufixo local',compatible?'fronteira tem mesmo índice/termo':'fronteira incompatível',compatible?'preserva entradas posteriores ao corte':'descarta sufixo local; precisa transferir entradas','Teste de compatibilidade idealizado'],['Restauração','snapshot + sufixo retido (commit3 já conhecido)' ,'valor='+value,'Estado compacto deve equivaler ao prefixo removido; configuração também precisa ser preservada']]};
}
function service({expired=true,reread=true,fence=true}={}){
 [expired,reread,fence].forEach(v=>flag(v,'flag'));
 // Histórico fixo: watch de dado v1=10; duas atualizações v2=20/v3=30 antes do tratamento.
 const cached=reread?30:10,oldAccepted=expired?!fence:true;
 return {cached,oldAccepted,rows:[['Watch convencional','cache v1=10; servidor v2=20, v3=30','um aviso consumido','Aviso pede releitura; não é journal de todos os valores'],['Tratamento',reread?'relê e rearma o watch':'usa cache antigo','cache='+cached,'Releitura + registro atômicos são assumidos'],['Sessão A',expired?'expirou; B assumiu token2':'ativa; A mantém token1','nó efêmero '+(expired?'removido':'presente'),'Desconexão isolada não equivale a expiração'],['Recurso externo',fence?'valida token atômico':'ignora token',oldAccepted?'A1 aceita':'A1 rejeitada',expired?'B2 já foi aplicado; A1 atrasada':'Não houve troca de titular neste ramo']]};
}
function byzantine({n=4,f=1,q=3}={}){
 int(n,3,7,'n');int(f,1,2,'f');int(q,1,n,'q');
 const overlap=Math.max(0,2*q-n),honestOverlap=Math.max(0,overlap-f),intersectionSafe=honestOverlap>0,available=q<=n-f;
 return {overlap,honestOverlap,intersectionSafe,available,rows:[['Configuração','n='+n+'; até f='+f+' arbitrários','certificado requer q='+q,'Identidades autenticadas assumidas'],['Interseção mínima','max(0,2q−n)='+overlap,'corretos garantidos ≥'+honestOverlap,'Bizantinos podem assinar valores conflitantes'],['Condição de segurança geométrica',intersectionSafe?'há correto em toda interseção':'interseção pode ser só maliciosa','exige regra de não equivocar entre certificados','Não demonstra PBFT completo'],['Disponibilidade de votos corretos','n−f='+(n-f),available?'q alcançável sem bizantinos':'depende de voto malicioso','Mensagens/estabilização ainda condicionam progresso']]};
}
function design({quorum=true,durable=true,fence=true,dedupe=true,retry=true}={}){
 [quorum,durable,fence,dedupe,retry].forEach(v=>flag(v,'flag'));
 const committed=quorum&&durable,attempts=committed?(retry?2:1):0,effects=committed?(dedupe?1:attempts):0,stale=committed&&!fence;
 return {committed,attempts,effects,stale,rows:[['Decisão interna: pedido R',quorum?'maioria acessível':'sem maioria',committed?'registro durável comprometido':'não confirma sucesso','Sem durabilidade, desenho recusa admissão por hipótese'],['Entrega externa / ACK perdido','mesmo ID R em todas as tentativas',attempts+' tentativas; '+effects+' efeitos','Repetição manual; não implementa relay durável'],['Destino',dedupe?'ID+efeito atômicos e retidos':'sem deduplicação',effects>1?'efeito duplicado':'sem duplicação neste traço','Consenso do log não torna efeito externo atômico'],['Escritor antigo A1 após B2',fence?'fencing persistente':'sem fencing',committed?(stale?'escrita antiga aceita':'escrita antiga rejeitada'):'não executado','Deduplicação e autoridade resolvem problemas distintos'],['Escopo','verificador de contrato composto','não é implementação de Raft ou outbox','Aceitação de configuração idealizada; não valida toda agenda']]};
}
const api={paxos,vote,log,commit,recovery,reads,reconfigure,snapshot,service,byzantine,design};root.ConsensusProtocols=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
