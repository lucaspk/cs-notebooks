(function(root){
'use strict';
function flag(v,d){if(v===undefined)return d;if(typeof v!=='boolean')throw new TypeError('Esperado booleano');return v;}
function choice(v,d,allowed){v=v===undefined?d:v;if(!allowed.includes(v))throw new RangeError('Opção inválida');return v;}
function boundaries(s={}){
 const split=flag(s.split,true),shared=flag(s.shared,false),async=flag(s.async,false),down=flag(s.down,true);
 const edges=[['checkout','estoque','síncrono']];if(!async)edges.push(['checkout','auditoria','síncrono']);
 const remote=split?edges.length:0,completed=!(split&&down&&!async);
 const rows=[['Dados','pedido / estoque',shared?'escrita cruzada nas tabelas':'cada módulo é dono dos seus dados',shared?'mudança de esquema acopla módulos':'contrato explícito entre módulos'],['Checkout → estoque',split?'chamada remota':'chamada local','reserva obrigatória','continua síncrona neste desenho'],['Checkout → auditoria',async?'intenção durável + consumidor':split?'chamada remota':'chamada local',split&&down?'canal remoto de auditoria indisponível':'auditoria alcançável',async?'auditoria pode atrasar':'conclusão depende da chamada'],['Resultado',remote+' dependências remotas síncronas',completed?'pedido concluído':'pedido bloqueado',split&&async&&down?'1 intenção pendente; entrega posterior assumida':'nenhuma garantia sobre falhas não modeladas']];
 return {split,shared,async,down,edges,remote,completed,pending:split&&async&&down?1:0,rows};
}
function secrets(s={}){
 const source=choice(s.source,'reference',['reference','image']),principal=choice(s.principal,'checkout',['checkout','report']),scope=choice(s.scope,'narrow',['narrow','wide']),valid=flag(s.valid,true),logging=flag(s.logging,false);
 const allowed=scope==='wide'||principal==='checkout',loaded=source==='image'||allowed,connected=loaded&&valid;
 const exposures=[];if(source==='image')exposures.push('camadas/artefato');if(logging&&loaded)exposures.push('log de diagnóstico');
 const rows=[['Configuração pública','TIMEOUT=200 ms','sem credencial','pode acompanhar a versão de configuração'],['Identidade / política',principal,allowed?'pode obter referência':'referência negada',scope==='wide'?'leitura também concedida a report':'somente checkout pode obter referência'],['Origem',source==='image'?'credencial fictícia embutida':'referência resolvida em execução',loaded?'credencial carregada':'não carregada',source==='image'?'ignora política do resolvedor; quem recebe imagem pode ler':'permissão de obter segredo não concede por si só acesso ao banco'],['Conexão',valid?'credencial válida':'credencial revogada',connected?'banco aceita':'banco recusa','validade no banco é condição separada'],['Exposição',exposures.join(' + ')||'nenhuma no cenário',logging?'diagnóstico imprime conteúdo se carregado':'diagnóstico omite conteúdo','nenhum segredo real é armazenado neste laboratório']];
 return {allowed,loaded,connected,exposures,rows};
}
function telemetry(s={}){
 const propagate=flag(s.propagate,true),keep=flag(s.keep,true),label=choice(s.label,'route',['route','request']);
 const requests=[{id:'R1',route:'/buy',duration:120,error:false},{id:'R2',route:'/buy',duration:900,error:true},{id:'R3',route:'/buy',duration:180,error:false},{id:'R4',route:'/status',duration:20,error:false}];
 const failures=requests.filter(r=>r.error).length,series=new Set(requests.map(r=>label==='route'?r.route:r.id)).size;
 const spans=keep?[{service:'checkout',trace:'T2',duration:900},{service:'estoque',trace:propagate?'T2':'T9',duration:800}]:[];
 const linked=spans.filter(x=>x.trace==='T2').map(x=>x.service),correlated=keep&&propagate;
 const rows=[['Métrica de borda','4 requisições; '+failures+' falha','25% falhas nesta amostra','contagem completa, independente da retenção de traces'],['Dimensão da métrica',label==='route'?'rota normalizada':'ID de requisição',series+' séries observadas',label==='request'?'cada novo ID pode abrir série; evitar dimensão ilimitada':'duas rotas neste conjunto'],['Trace T2',keep?'retido':'descartado',linked.join(' → ')||'ausente',correlated?'800 ms em estoque dentro de checkout900 ms':'não há ligação completa entre serviços'],['Log do estoque',propagate?'trace_id=T2':'trace_id=T9','timeout em R2','evidência sintética; duração não prova causa raiz'],['Conclusão',correlated?'contexto atravessa serviços':'investigação incompleta','falha de R2 continua contada','ausência de span não prova ausência de chamada']];
 return {requests,failures,series,spans,linked,correlated,rows};
}
function slo(s={}){
 const window=choice(s.window,'all',['all','recent']),target=choice(s.target,'9900',['9900','9950','9990']),metric=choice(s.metric,'combined',['combined','status']),limit=choice(s.limit,'200',['200','500']);
 const events=Array.from({length:1000},(_,i)=>{const recent=i>=800,j=recent?i-800:i;return {id:i,window:recent?'recent':'old',error:j<(recent?6:4),ms:j>=(recent?4:4)&&j<(recent?10:8)?400:80};});
 const selected=events.filter(e=>window==='all'||e.window==='recent'),bad=selected.filter(e=>e.error||(metric==='combined'&&e.ms>Number(limit))).length,total=selected.length;
 const allowanceUnits=total*(10000-Number(target)),usedUnits=bad*10000,remainingUnits=allowanceUnits-usedUnits,budget=allowanceUnits/10000,remaining=remainingUnits/10000,burn=usedUnits/allowanceUnits;
 const rows=[['População / janela',window==='all'?'800 antigas +200 recentes':'200 recentes',total+' requisições','mesma população no numerador e denominador'],['Evento bom',metric==='combined'?'sucesso e latência ≤'+limit+' ms':'somente sucesso HTTP',(total-bad)+' bons; '+bad+' ruins','erro e lentidão sobrepostos contam uma vez'],['Objetivo',Number(target)/100+'%',budget+' eventos ruins permitidos','orçamento pode ser fracionário; eventos são inteiros'],['Saldo',bad+' eventos ruins',remaining+' eventos restantes',remainingUnits<0?'orçamento ultrapassado':'orçamento não ultrapassado'],['Burn rate',burn.toFixed(2)+' vezes',((total-bad)/total*100).toFixed(2)+'% de bons','fração ruim / fração tolerada; janela finita, sem previsão']];
 return {total,bad,budget,remaining,burn,allowanceUnits,usedUnits,remainingUnits,events:selected,rows};
}
function rollout(s={}){
 const schema=choice(s.schema,'expand',['expand','contract']),writer=choice(s.writer,'dual',['dual','new']),action=choice(s.action,'rollback',['mixed','new','rollback']);
 // Estado inicial possui nome legado e novo iguais. Uma transação v2 tenta Bia.
 const legacyExists=schema==='expand',writeAccepted=!(writer==='dual'&&!legacyExists);
 const data={modern:writeAccepted?'Bia':'Ana',legacy:legacyExists?(writeAccepted&&writer==='dual'?'Bia':'Ana'):null};
 const readers=action==='mixed'?['v1','v2']:action==='rollback'?['v1']:['v2'];
 const reads=readers.map(version=>({version,available:version==='v2'||legacyExists,value:version==='v2'?data.modern:data.legacy}));
 const consistent=writeAccepted&&reads.every(r=>r.available&&r.value==='Bia');
 const rows=[['Esquema',schema==='expand'?'nome legado + nome novo':'só nome novo','estado inicial Ana em todo campo existente','contract remove acesso legado'],['Escrita v2',writer==='dual'?'transação escreve os dois':'escreve apenas novo',writeAccepted?'Bia confirmada':'transação recusada; nenhum campo alterado','escrita dupla é atômica por hipótese'],...reads.map(r=>['Leitura '+r.version,action,r.available?r.value:'erro: campo legado ausente',r.available&&r.value==='Bia'?'observa escrita confirmada':r.available?'leitura obsoleta':'incompatibilidade de esquema']),['Contrato',writeAccepted?'houve nova escrita':'escrita falhou',consistent?'leitores observam Bia':'contrato não atendido','rollback de binário não reverte dados nem recria coluna']];
 return {legacyExists,writeAccepted,data,reads,consistent,rows};
}
function probes(s={}){
 const startup=flag(s.startup,true),coupled=flag(s.coupled,false),deadlock=flag(s.deadlock,false);
 const events=[];let age=0,started=!startup,startFailures=0,liveFailures=0,restarts=0;
 for(let t=0;t<=14;t++){
  const dep=!(t>=5&&t<=8),initialized=age>=4,stuck=deadlock&&t>=10;let ready=false,restart=false,probe;
  if(!started){if(initialized){started=true;startFailures=0;probe='startup OK';}else{startFailures++;probe='startup falha '+startFailures+'/6';if(startFailures>=6)restart=true;}}
  else probe='startup já liberou';
  if(started){const live=initialized&&!stuck&&(!coupled||dep);liveFailures=live?0:liveFailures+1;ready=initialized&&!stuck&&dep;probe+='; liveness '+(live?'OK':liveFailures+'/3');if(liveFailures>=3)restart=true;}
  if(restart){ready=false;restarts++;age=0;started=!startup;startFailures=0;liveFailures=0;}else age++;
  events.push({t,dep,initialized,stuck,ready,restart,probe});
 }
 const rows=events.map(e=>['t='+e.t,(!e.dep?'banco indisponível':e.stuck?'processo travado':e.initialized?'processo iniciado':'inicializando'),e.probe,e.restart?'reinício solicitado':e.ready?'pronto para tráfego':'fora do tráfego']);
 return {events,restarts,readyTicks:events.filter(e=>e.ready).length,rows};
}
const api={boundaries,secrets,telemetry,slo,rollout,probes};root.DistributedOperations=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
