(function(root){'use strict';
const choice=(v,d,values)=>{v=v===undefined?d:v;if(!values.includes(v))throw new TypeError('Opção inválida');return v;};
const flag=(v,d)=>{v=v===undefined?d:v;if(typeof v!=='boolean')throw new TypeError('Booleano esperado');return v;};
const integer=(v,d,min,max)=>{v=v===undefined?d:v;if(!(typeof v==='number'||typeof v==='string'&&/^\d+$/.test(v))||!Number.isInteger(+v)||+v<min||+v>max)throw new TypeError('Inteiro fora dos limites');return +v;};
function responsibility(s={}){
 const mode=choice(s.mode,'paas',['iaas','paas','saas']),patch=flag(s.patch,false),access=flag(s.access,true);
 const owners={physical:'provedor',os:mode==='iaas'?'cliente':'provedor',runtime:mode==='iaas'?'cliente':'provedor',application:mode==='saas'?'provedor':'cliente',access:'cliente',data:'cliente'};
 const gap=owners.os==='cliente'&&!patch,exposed=!access;
 return {mode,owners,gap,exposed,rows:[['Infraestrutura física',mode,owners.physical,'Operação do provedor'],['SO e runtime',patch?'Cliente preparou patch':'Sem patch do cliente',owners.os,'PaaS/SaaS transferem operação desta camada'],['Código da aplicação',mode,owners.application,'Configuração do tenant permanece com cliente'],['Acesso do tenant',access?'Restrito':'Excessivo',owners.access,exposed?'Exposição permanece em qualquer modelo':'Escopo controlado'],['Dados',mode,owners.data,'Classificação, retenção e recuperação a especificar'],['Lacuna de patch do SO',mode,gap?'Sim':'Não neste contrato','Não é auditoria completa de segurança']]};
}
function domains(s={}){
 const layout=choice(s.layout,'zones',['single','zones','regions']),failure=choice(s.failure,'zone',['none','zone','region']),data=choice(s.data,'regional',['zonal','regional','replicated']);
 const instances=({single:['R1/A','R1/A','R1/A'],zones:['R1/A','R1/B','R1/C'],regions:['R1/A','R1/B','R2/A']})[layout];
 const live=loc=>failure==='none'?true:failure==='zone'?loc!=='R1/A':!loc.startsWith('R1/');
 const dataLocations=({zonal:['R1/A'],regional:['R1/A','R1/B'],replicated:['R1/A','R1/B','R2/A']})[data];
 const survivors=instances.filter(live),dataAlive=dataLocations.some(live),available=survivors.length>=2&&dataAlive;
 return {instances,survivors,dataAlive,available,rows:[...instances.map((loc,i)=>['Instância '+(i+1),loc,live(loc)?'Viva':'Perdida','Capacidade homogênea de uma unidade']),['Dados',dataLocations.join(', '),dataAlive?'Cópia acessível':'Sem cópia acessível','Cópias atuais e roteáveis por hipótese'],['Capacidade restante',survivors.length+' unidades','Exige 2',survivors.length>=2?'Suficiente':'Insuficiente'],['Serviço',failure,available?'Disponível no modelo':'Indisponível','Capacidade ≥2 E dados acessíveis']]};
}
function compute(s={}){
 const mode=choice(s.mode,'platform',['vm','platform']),desired=integer(s.desired,4,1,6),quota=integer(s.quota,4,1,6),capacity=integer(s.capacity,3,1,6),kernel=flag(s.kernel,false);
 const supported=mode==='vm'||!kernel,admitted=supported?Math.min(desired,quota,capacity):0;
 return {admitted,supported,deficit:desired-admitted,rows:[['Contrato',mode,mode==='vm'?'Cliente mantém SO':'Provedor mantém plataforma','Ambos: cliente mantém código e configuração'],['Módulo de kernel próprio',kernel?'Exigido':'Não exigido',supported?'Compatível':'Não suportado','Plataforma fictícia não permite módulo próprio'],['Pedido',desired,'Quota '+quota,'Capacidade livre '+capacity],['Instâncias admitidas',admitted,'Déficit '+(desired-admitted),'Mínimo de pedido, quota e capacidade, se compatível'],['Garantia de desempenho','Não medida','Admissão ≠ SLO','Números fictícios; sem promessa de capacidade reservada']]};
}
function network(s={}){
 const path=choice(s.path,'nat',['public','nat','endpoint']),direction=choice(s.direction,'outbound',['outbound','inbound']),route=flag(s.route,true),address=flag(s.address,false),policy=flag(s.policy,true);
 // Destino externo HTTPS; endpoint é privado para serviço de objetos, sem internet genérica.
 const supported=direction==='outbound'||path==='public';
 const stage=!route?'route':!supported?'initiation':path==='public'&&!address?'address':!policy?'policy':'delivered';
 return {stage,delivered:stage==='delivered',rows:[['Fluxo',direction==='outbound'?'Workload inicia':'Internet inicia',path,'IPv4; resposta do fluxo permitido já admitida'],['Rota ao destino',route?'Presente':'Ausente',route?'Passa':'Bloqueia','Gateway/endpoint operacional por hipótese'],['Tipo de caminho',path,supported?'Aceita a iniciação':'Sem entrada espontânea','NAT só saída; endpoint só serviço privado'],['IPv4 público da workload',address?'Presente':'Ausente',path==='public'?'Necessário':'Dispensado','NAT público tem endereço próprio assumido'],['Política e listener',policy?'Permitem':'Recusam',stage,'TLS, IAM e aplicação ficam fora'],['Entrega',stage,stage==='delivered'?'Caminho lógico completo':'Bloqueado','Endpoint não oferece internet genérica']]};
}
function storage(s={}){
 const kind=choice(s.kind,'object',['object','block','file']),need=choice(s.need,'objects',['objects','database','shared']),backup=flag(s.backup,false),deletion=flag(s.deletion,true);
 const compatible=({objects:'object',database:'block',shared:'file'})[need]===kind;
 const current=deletion?'ausente':'v2',restored=deletion&&backup?'v1':current;
 return {compatible,current,restored,rows:[['Interface',kind,({object:'Chave e objeto por API',block:'Blocos para um host',file:'Arquivos e diretórios compartilhados'})[kind],'Contratos fictícios sem adaptadores'],['Necessidade',need,compatible?'Compatível':'Incompatível','Banco: um escritor com disco; compartilhamento: dois hosts'],['Histórico','v1 → backup opcional → v2 → exclusão opcional',current,'Exclusão lógica propagada às réplicas'],['Cópia de recuperação',backup?'v1 retida isolada':'Ausente',restored,'Backup precede v2 e a exclusão'],['Perda após restauração',deletion&&backup?'v2 não recuperada':'Ver histórico','Replicação ≠ backup','Sem estimativa de latência ou durabilidade']]};
}
function iam(s={}){
 const principal=choice(s.principal,'checkout',['checkout','report']),action=choice(s.action,'read',['read','write']),resource=choice(s.resource,'orders',['orders','payroll']),wide=flag(s.wide,false),deny=flag(s.deny,false),valid=flag(s.valid,true);
 const allow=wide||(principal==='checkout'&&resource==='orders'&&action==='read'),explicitDeny=deny&&resource==='payroll',allowed=valid&&allow&&!explicitDeny;
 const reason=!valid?'credential':explicitDeny?'explicit-deny':!allow?'implicit-deny':'allow';
 return {allowed,reason,allow,explicitDeny,rows:[['Principal',principal,valid?'Credencial temporária válida':'Credencial expirada','Autenticação não é permissão'],['Pedido',action,resource,'Um recurso exato; sem wildcard parcial'],['Política de concessão',wide?'Todos: todas ações/recursos':'checkout:read:orders',allow?'Allow aplicável':'Sem Allow','Ausência de concessão nega'],['Deny opcional',deny?'payroll para todos':'Nenhum',explicitDeny?'Deny aplicável':'Sem Deny aplicável','Deny explícito prevalece'],['Decisão',allowed?'Permitido':'Negado',reason,'Subconjunto didático de políticas de identidade']]};
}
function rotation(s={}){
 const switchAt=integer(s.publish,2,1,4),refreshAt=integer(s.refresh,3,1,5),revokeAt=integer(s.revoke,4,1,5),overlap=flag(s.overlap,true);
 let published='v1',cached='v1',accepted=new Set(['v1']);const history=[];
 for(let tick=0;tick<=5;tick++){
  if(tick===1){accepted.add('v2');if(!overlap)accepted.delete('v1');}
  if(tick===switchAt)published='v2';
  if(tick===refreshAt)cached=published;
  if(tick===revokeAt)accepted.delete('v1');
  history.push({tick,published,cached,accepted:[...accepted],ok:accepted.has(cached)});
 }
 const failures=history.filter(e=>!e.ok).map(e=>e.tick);
 return {history,failures,rows:history.map(e=>['t='+e.tick,'Referência '+e.published+' / cache '+e.cached,e.ok?'Nova conexão aceita':'Nova conexão recusada','Destino aceita '+e.accepted.join(', ')])};
}
const api={responsibility,domains,compute,network,storage,iam,rotation};root.DistributedCloud=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
