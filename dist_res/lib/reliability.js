(function(root){
'use strict';
function integer(v,lo,hi,name){if(!Number.isInteger(v)||v<lo||v>hi)throw new Error(name+': inteiro entre '+lo+' e '+hi);return v;}
function choice(v,values,name){if(!values.includes(v))throw new Error(name+': opção inválida');return v;}
function flag(v,name){if(typeof v!=='boolean')throw new Error(name+': booleano obrigatório');return v;}
function deadline({deadline=8,pre=2,service=6,reserve=1,policy='propagate'}={}){
 integer(deadline,1,30,'deadline');integer(pre,0,10,'pre');integer(service,1,15,'service');integer(reserve,0,4,'reserve');choice(policy,['propagate','reset'],'policy');
 const start=pre+1, budget=policy==='propagate'?Math.max(0,deadline-start-reserve):deadline;
 const committed=service<=budget,finish=start+Math.min(service,budget),response=committed?finish+1:null,success=committed&&response<=deadline;
 return {start,budget,committed,finish,response,success,rows:[['Cliente','t=0','deadline t='+deadline,'Orçamento único fim a fim'],['Filho','início t='+start,'orçamento '+budget,'Pré-trabalho + trânsito de ida (1)'],['Execução','t='+finish,committed?'efeito confirmado':'cancelado sem efeito','Checagem cooperativa antes do commit'],['Resposta',response===null?'ausente':'t='+response,success?'sucesso no prazo':'cliente sem sucesso no prazo','Retorno custa 1; reserva configurada='+reserve]]};
}
function cancellation({effect=4,cancel=2,delay=3,cooperate=true}={}){
 integer(effect,1,12,'effect');integer(cancel,0,10,'cancel');integer(delay,0,8,'delay');flag(cooperate,'cooperate');
 const arrival=cancel+delay,prevented=cooperate&&arrival<=effect,committed=!prevented;
 return {arrival,prevented,committed,rows:[['Cliente','t='+cancel,'desiste de esperar','Não é rollback'],['Sinal','t='+arrival,'cancelamento chega ao servidor','Empate: sinal processado antes do commit'],['Servidor','commit previsto t='+effect,committed?'efeito durável':'efeito impedido',cooperate?'Consulta cancelamento antes de confirmar':'Ignora sinal'],['Resultado','resposta perdida','cliente sem confirmação',committed?'Consultar resultado pelo ID; compensação é outra operação':'Ausência de efeito conhecida só no estado didático']]};
}
function retry({attempts=4,base=1,work=2,deadline=12,recover=7,mode='exponential'}={}){
 integer(attempts,1,5,'attempts');integer(base,1,4,'base');integer(work,1,4,'work');integer(deadline,1,40,'deadline');integer(recover,0,30,'recover');choice(mode,['fixed','exponential'],'mode');
 const events=[];let start=0,success=false;for(let i=0;i<attempts;i++){
 if(start+work>deadline)break;
 const end=start+work,ok=start>=recover;events.push({attempt:i+1,start,end,ok});if(ok){success=true;break;}
 const wait=Math.min(8,base*(mode==='fixed'?1:2**i));start=end+wait;
 }
 return {events,success,used:events.length,rows:[...events.map(e=>['Tentativa '+e.attempt,'['+e.start+','+e.end+']',e.ok?'sucesso':'falha transitória','Início deve ser ≥ recuperação t='+recover]),['Limites','deadline '+deadline,events.length+' chamadas / máximo '+attempts,success?'Parou no sucesso':'Parou no teto ou sem tempo para chamada completa'],['Amplificação','um único dono de retry',events.length+'× a chamada inicial','Backoff não torna um efeito idempotente']]};
}
function jitter({clients=4,rounds=3,base=2,mode='full',seed=1}={}){
 integer(clients,2,8,'clients');integer(rounds,1,4,'rounds');integer(base,1,4,'base');integer(seed,1,99,'seed');choice(mode,['fixed','full'],'mode');
 // Gerador determinístico para reprodução; não é fonte de aleatoriedade de produção.
 let rng=seed;const draw=max=>{rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng%(max+1);};
 const events=[];for(let c=0;c<clients;c++){let at=0;for(let r=0;r<rounds;r++){const cap=Math.min(16,base*2**r),wait=mode==='fixed'?cap:draw(cap);at+=1+wait;events.push({client:c+1,round:r+1,at,wait,cap});}}
 const bins={};events.forEach(e=>{bins[e.at]=(bins[e.at]||0)+1;});const peak=Math.max(...Object.values(bins));
 return {events,bins,peak,rows:[...events.map(e=>['Cliente '+e.client+' / retry '+e.round,'t='+e.at,'espera '+e.wait+' / teto '+e.cap,'Cada tentativa anterior dura 1']),['Concentração','apenas retries','pico '+peak+' no mesmo tick','Não inclui rajada inicial; colisões continuam possíveis']]};
}
function idempotency({identity='same',changed=false,mode='atomic',crash=true}={}){
 choice(identity,['same','distinct'],'identity');choice(mode,['atomic','split','none'],'mode');flag(changed,'changed');flag(crash,'crash');
 const records=new Map(),effects=[],outcomes=[];for(let i=0;i<2;i++){
 const id=i===1&&identity==='distinct'?'op-b':'op-a',body=i===1&&changed?20:10,old=records.get(id);
 if(mode!=='none'&&old){outcomes.push({id,body,status:old.body===body?'replay':'conflict',result:old.body===body?old.result:null});continue;}
 const result=effects.length+1;effects.push({id,body,result});
 if(mode!=='none'&&!(mode==='split'&&crash&&i===0))records.set(id,{body,result});
 outcomes.push({id,body,status:i===0&&crash?'response-lost':'created',result});
 }
 return {effects,outcomes,rows:[...outcomes.map((o,i)=>['Envio '+(i+1),o.id+' / valor '+o.body,o.status,o.result===null?'Rejeita mudança de parâmetros':'Resultado #'+o.result]),['Negócio','efeitos duráveis',effects.length,'Chave representa intenção; payload sozinho não identifica operação'],['Atomicidade',mode,'crash inicial '+crash,'atomic: efeito + ID + parâmetros + resultado juntos; split tem janela']]};
}
function retention({ttl=5,late=6,pinned=false,changed=false}={}){
 integer(ttl,1,12,'ttl');integer(late,1,16,'late');flag(pinned,'pinned');flag(changed,'changed');
 const retained=pinned||late<ttl,status=retained?(changed?'conflict':'replay'):'created',effects=retained?1:2;
 return {retained,status,effects,rows:[['Primeiro envio','t=0','1 efeito; resposta perdida','ID op-a e parâmetros gravados atomicamente'],['Registro','janela [0,'+ttl+')',pinned?'retido sem expiração neste modelo':retained?'ainda presente':'expirou antes da repetição','No instante TTL o registro já expirou'],['Repetição','t='+late,status,changed?'Mesmo ID com parâmetros alterados':'Mesmo ID e mesmos parâmetros'],['Negócio','efeitos duráveis',effects,'Expirar dedupe não apaga o efeito; retenção ilimitada tem custo']]};
}
const api={deadline,cancellation,retry,jitter,idempotency,retention};root.DistributedReliability=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
