(function(root){'use strict';
function flag(s,k,d){const v=s[k]===undefined?d:s[k];if(typeof v!=='boolean')throw new TypeError(k);return v;}
function choice(s,k,d,values){const v=s[k]===undefined?d:s[k];if(!values.includes(v))throw new TypeError(k);return v;}
function integer(s,k,d,min,max){let v=s[k]===undefined?d:s[k];if(typeof v==='string'&&/^\d+$/.test(v))v=Number(v);if(typeof v!=='number'||!Number.isInteger(v)||v<min||v>max)throw new TypeError(k);return v;}
function backup(s={}){
 const isolated=flag(s,'isolated',true),key=flag(s,'key',true),valid=flag(s,'valid',true),point=choice(s,'point','before',['before','after']),logs=flag(s,'logs',false);
 // Transactional prefix: O1 in snapshot t2, O2 in independent log t3; delete t4 replicates.
 const accessible=isolated&&key&&valid,clean=point==='before';
 const orders=accessible&&clean?['O1',...(logs?['O2']:[])]:[];
 const recovered=accessible&&clean,through=recovered?(logs?3:2):null;
 return {accessible,recovered,through,orders,replica:[],rows:[['t1–t3','O1@1; snapshot@2; O2@3','O1,O2','Prefixo transacional assumido'],['t4','Exclusão propagada','Primário e réplica vazios','Replicação não retém histórico'],['Cópia','Isolada / chave / válida',[isolated,key,valid].join(' / '),'Todos necessários'],['Restore',point==='before'?'Snapshot t2':'Snapshot vazio t5',recovered?orders.join(','):'Sem recuperação útil',accessible?'Destino isolado':'Cópia inacessível/inválida'],['Ponto',through===null?'Nenhum':String(through),recovered?(logs?'O2 preservado':'O2 perdido'):'Dados não recuperados','Replay só até t3, antes da exclusão']]};
}
function disaster(s={}){
 const strategy=choice(s,'strategy','warm',['backup','pilot','warm']),scope=choice(s,'scope','remote',['local','remote']),failure=choice(s,'failure','region',['zone','region']),access=flag(s,'access',true),rpo=integer(s,'rpo',2,0,10),rto=integer(s,'rto',10,1,30);
 const table={backup:{lag:5,boot:12,cost:2},pilot:{lag:2,boot:6,cost:5},warm:{lag:1,boot:2,cost:9}},cfg=table[strategy];
 const survives=scope==='remote'||failure==='zone',recoverable=survives&&access;
 const downtime=recoverable?2+cfg.boot+1+2:null; // detect, provision, route, validate (minutes)
 const loss=recoverable?cfg.lag:null,meets=recoverable&&loss<=rpo&&downtime<=rto;
 return {recoverable,downtime,loss,meets,cost:cfg.cost,rows:[['Desastre',failure,scope==='remote'?'Destino R2':'Destino R1/B',survives?'Domínio sobrevive':'Destino atingido'],['Acesso','IAM + chave + dependências',access?'Disponíveis':'Indisponíveis','Oráculo conjunto'],['Tempo','Detecção2 + preparo'+cfg.boot+' + rota1 + validação2',downtime===null?'Não recupera':downtime+' min','Indisponibilidade observada da agenda'],['Dados','Atraso do ponto '+cfg.lag+' min',loss===null?'Sem ponto acessível':loss+' min perdidos','Não é objetivo RPO'],['Objetivos','RPO≤'+rpo+'; RTO≤'+rto,meets?'Ambos atendidos':'Não atendidos','Custo fixo fictício '+cfg.cost+' UM/período']]};
}
function incident(s={}){
 const cause=choice(s,'cause','deploy',['deploy','capacity','iam']),action=choice(s,'action','rollback',['rollback','scale','grant','restart']),evidence=flag(s,'evidence',true),compatible=flag(s,'compatible',true),verify=flag(s,'verify',true);
 const signals={deploy:['Erros só em v2 desde t0','v1 controle saudável; pool com folga'],capacity:['Fila cresce; CPU saturada','v1/v2 lentos; permissões válidas'],iam:['Negação read:orders no trace R2','CPU baixa; v1/v2 negados']};
 const proposed={deploy:'rollback',capacity:'scale',iam:'grant'}[cause],authorized=evidence;
 const mitigated=authorized&&action===proposed&&(action!=='rollback'||compatible),resolved=mitigated&&verify;
 const history=[['t0','Alerta','Declarar impacto e comandante','Registrar linha do tempo'],['t1','Evidência',evidence?signals[cause][0]:'Não coletada',evidence?signals[cause][1]:'Ação bloqueada pelo runbook'],['t2',action,authorized?(mitigated?'Impacto removido':'Impacto persiste'):'Sem alteração','Rollback exige leitura compatível; grant é estreito'],['t3','Verificação',verify?(mitigated?'Sondas de negócio saudáveis':'Sondas falham'):'Não realizada',resolved?'Encerrar e registrar follow-up':'Incidente aberto']];
 return {authorized,mitigated,resolved,history,rows:history};
}
function design(s={}){
 const coordinated=flag(s,'coordinated',true),dedup=flag(s,'dedup',true),restoreids=flag(s,'restoreids',true),fenced=flag(s,'fenced',true),remote=flag(s,'remote',true),access=flag(s,'access',true),compatible=flag(s,'compatible',true),replicas=integer(s,'replicas',3,1,4),budget=integer(s,'budget',30,1,100);
 // Two unique commands compete for the last item. Duplicate delivery of accepted A after regional restore.
 const accepted=coordinated?['A']:['A','B'];let stock=1-accepted.length;
 const snapshot={stock,accepted:[...accepted],ids:dedup&&restoreids?[...accepted]:[]};
 const recoverable=remote&&access,history=[['t0','Pedidos A/B concorrentes',accepted.join(','),coordinated?'Reserva serial atômica':'Ambos leram estoque1'],['t1','Efeito e ACK perdido','ACK de A perdido','Repetição não é nova intenção'],['t2','Falha regional',remote?'Cópia em R2':'Cópia em R1 perdida','Snapshot após commit, antes do retry']];
 let effects=accepted.length,duplicate=false,staleWrite=false;
 if(recoverable){const seen=new Set(snapshot.ids);if(!(dedup&&seen.has('A'))){stock--;effects++;duplicate=true;seen.add('A');}if(!fenced){stock--;effects++;staleWrite=true;}
 history.push(['t3','Restore e retry A',duplicate?'A aplicado novamente':'A reconhecido sem novo efeito','Estoque + IDs exigem corte coerente'],['t4','Escritor antigo',staleWrite?'Token antigo aceito':'Token antigo recusado','Fencing no recurso é hipótese']);
 }else history.push(['t3','Restore','Indisponível','Não há ponto/acesso sobrevivente']);
 const units=recoverable?replicas:0,capacity=units*2,served=access&&compatible?Math.min(6,capacity):0,bad=6-served;
 // One fixed six-request recovery window, target 100% (zero bad). No production SLO claim.
 const invariant=stock>=0&&!duplicate&&!staleWrite;
 const cost=replicas*500+(remote?800:200)+200,within=cost<=budget*100;
 const ready=recoverable&&invariant&&bad===0&&within;
 history.push(['t5','Janela de6 sondas',served+' boas; '+bad+' ruins','Objetivo100%; estoque e ids verificados separadamente'],['Custo','UM fictícias',(cost/100).toFixed(2),'5/réplica + cópia'+(remote?'8':'2')+' + telemetria2; orçamento'+budget],['Resultado','Estoque '+stock,ready?'Critérios didáticos atendidos':'Critérios não atendidos','Não certifica serviço real']);
 return {accepted,snapshot,recoverable,stock,effects,duplicate,staleWrite,invariant,capacity,served,bad,cost,within,ready,rows:history};
}
const api={backup,disaster,incident,design};root.DistributedRecovery=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
