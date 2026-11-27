(function(root){
'use strict';
function integer(v,min,max,label){if(!Number.isInteger(v)||v<min||v>max)throw new Error(label+': inteiro entre '+min+' e '+max);return v;}
function bool(v){if(typeof v!=='boolean')throw new Error('Esperado booleano');return v;}
function choice(v,values){if(!values.includes(v))throw new Error('Opção inválida');return v;}
function dhcp({lease=80,service='up',conflict=false}={}){
 integer(lease,8,800,'Lease');choice(service,['up','unicast-blocked','down']);bool(conflict);
 const events=[[0,'INIT → SELECTING','DHCPDISCOVER','0.0.0.0:68 → broadcast:67']];
 // service describes reachability after initial acquisition, not at boot.
 events.push([0,'SELECTING','DHCPOFFER','192.0.2.100/24; proposta, ainda sem uso'],[0,'REQUESTING','DHCPREQUEST','Seleciona oferta de 192.0.2.1'],[0,'Verificar endereço','DHCPACK','Gateway 192.0.2.1; DNS 192.0.2.53']);
 if(conflict){events.push([0,'INIT','DHCPDECLINE','Conflito detectado: não usar 192.0.2.100']);return {events,usable:false,expires:null};}
 events.push([0,'BOUND','Lease adquirido','192.0.2.100 utilizável até '+lease+' s']);
 const t1=lease/2,t2=lease*7/8;
 events.push([t1,'RENEWING','DHCPREQUEST unicast','Servidor original 192.0.2.1']);
 if(service==='up'){events.push([t1,'BOUND','DHCPACK de renovação','Novo vencimento '+(t1+lease)+' s']);return {events,usable:true,expires:t1+lease};}
 events.push([t1,'RENEWING','Sem ACK','Continua usando lease original, ainda válido'],[t2,'REBINDING','DHCPREQUEST broadcast','Qualquer servidor apto pode responder']);
 if(service==='unicast-blocked'){events.push([t2,'BOUND','DHCPACK de rebinding','Novo vencimento '+(t2+lease)+' s']);return {events,usable:true,expires:t2+lease};}
 events.push([lease,'INIT','Lease expirado','Cessar uso de 192.0.2.100; reiniciar aquisição']);
 return {events,usable:false,expires:lease};
}
function nat({clients=2,capacity=2,idle=10,forward=false,unsolicited=false}={}){
 integer(clients,1,4,'Clientes');integer(capacity,1,4,'Portas');integer(idle,0,90,'Tempo ocioso');bool(forward);bool(unsolicited);
 const mappings=[],events=[],publicIP='198.51.100.7';
 for(let i=0;i<clients;i++){
  const local='192.0.2.'+(10+i)+':5000';
  if(mappings.length===capacity){events.push([0,local+' → 203.0.113.8:443','Sem porta livre','Sem tradução; datagrama descartado']);continue;}
  const port=40000+mappings.length;mappings.push({local,port,expires:30});
  events.push([0,local+' → 203.0.113.8:443',publicIP+':'+port,'NAPT UDP: associação criada até 30 s']);
 }
 const active=mappings.filter(m=>idle<m.expires);
 events.push([idle,'Tabela dinâmica',active.length+' associação(ões)','Expira em 30 s sem atividade; cada execução começa vazia']);
 const port=unsolicited?8080:40000;
 const match=active.find(m=>m.port===port);
 const target=match?match.local:forward&&port===8080?'192.0.2.50:80':null;
 events.push([idle,'203.0.113.8:443 → '+publicIP+':'+port,target||'Sem associação',''+(target?'Tradução de destino; política de firewall é separada':'Descartado pelo tradutor: destino interno desconhecido')]);
 return {events,mappings:active,target};
}
function firewall({idle=10,outbound=true,service=false,wrongPeer=false,early=false}={}){
 integer(idle,0,90,'Tempo');[outbound,service,wrongPeer,early].forEach(bool);
 const events=[],local='192.0.2.10:5000',remote='203.0.113.8:443';let tracked=false;
 if(early)events.push([0,'Entrada antes da saída',remote+' → '+local,'DROP: sem estado nem regra para porta 5000']);
 events.push([0,'Saída UDP',local+' → '+remote,outbound?'ACCEPT: cria estado por 30 s':'DROP: regra de saída nega']);tracked=outbound&&idle<30;
 const peer=wrongPeer?'203.0.113.9:443':remote;
 const accepted=tracked&&!wrongPeer;
 events.push([idle,'Entrada UDP',peer+' → '+local,accepted?'ACCEPT: tupla reversa no estado':'DROP: sem estado correspondente']);
 events.push([idle,'Entrada nova UDP',remote+' → 192.0.2.10:8080',service?'ACCEPT: regra explícita UDP/8080':'DROP: política padrão de entrada']);
 events.push([idle,'Estado',tracked?local+' ↔ '+remote:'Tabela vazia','Não autentica usuário nem valida conteúdo da aplicação']);
 return {events,accepted,tracked,serviceAccepted:service};
}
function tls({mode='tls',trusted=true,name=true,valid=true,tamper=false,malicious=false}={}){
 choice(mode,['tls','plain']);[trusted,name,valid,tamper,malicious].forEach(bool);
 const events=[];
 if(mode==='plain'){events.push(['Transporte','HTTP sem TLS','Sem autenticação criptográfica do servidor'],['Observador no caminho','Cabeçalhos e corpo legíveis','Pode ler conteúdo'],['Alteração em trânsito',tamper?'Conteúdo alterado chega à aplicação':'Sem alteração nesta execução','Sem detecção criptográfica pelo canal']);return {events,connected:true,delivered:true,confidential:false,authenticated:false};}
 events.push(['ClientHello / ServerHello','Negociação e acordo de chaves','Handshake completo TLS 1.3, sem 0-RTT']);
 const authenticated=trusted&&name&&valid;
 events.push(['Identidade do servidor',authenticated?'Cadeia, nome e validade aceitos':!trusted?'Cadeia não confiável':!name?'Nome não corresponde a aula.example':'Certificado fora da validade','Cliente exige validação e aborta se falhar']);
 if(!authenticated){events.push(['Resultado','Handshake abortado','Nenhum dado de aplicação enviado']);return {events,connected:false,delivered:false,confidential:false,authenticated:false};}
 events.push(['Finished','Handshake verificado','Posse de chave e integridade do handshake abstraídas'],['Observador no caminho','Conteúdo protegido; IPs, volume e tempo observáveis','Confidencialidade entre pontos de término TLS']);
 events.push(['Registro de aplicação',tamper?'Falha de autenticação do registro; abortar':'Registro íntegro entregue',tamper?'Alteração detectada, sem entrega do registro':'Proteção de integridade']);
 events.push(['Servidor autenticado',malicious?'Pode servir conteúdo enganoso mesmo com certificado válido':'Conteúdo avaliado pela aplicação','Identidade não prova honestidade nem autoriza usuário']);
 return {events,connected:true,delivered:!tamper,confidential:true,authenticated:true};
}
function ipv6Number(input){
 if(typeof input!=='string'||!input||!/^[0-9a-fA-F:]+$/.test(input))throw new Error('IPv6 hexadecimal sem zona ou IPv4 embutido');
 const parts=input.split('::');if(parts.length>2)throw new Error('IPv6: apenas uma compressão ::');
 const left=parts[0]?parts[0].split(':'):[],right=parts.length===2&&parts[1]?parts[1].split(':'):[];
 const all=left.concat(right);if(all.some(x=>!x||x.length>4))throw new Error('Grupo IPv6 inválido');
 const missing=8-all.length;if(parts.length===1&&missing!==0||parts.length===2&&missing<1)throw new Error('IPv6 precisa representar oito grupos');
 const groups=parts.length===2?[...left,...Array(missing).fill('0'),...right]:left;
 return groups.reduce((n,g)=>(n<<16n)+BigInt('0x'+g),0n);
}
function expanded(n){return Array.from({length:8},(_,i)=>((n>>BigInt((7-i)*16))&65535n).toString(16).padStart(4,'0')).join(':');}
function ipv6({destination='2001:db8:1::20',cache=false,neighbor=true,router=true,hop=64}={}){
 [cache,neighbor,router].forEach(bool);integer(hop,1,255,'Hop Limit');const target=ipv6Number(destination);
 if(target===0n||target===1n||(target>>120n)===255n)throw new Error('Use destino unicast não local ao próprio host');
 const source=ipv6Number('2001:db8:1::10');if(target===source)throw new Error('Escolha outro host');
 // Prefix is explicitly configured on-link (e.g. PIO L=1), not inferred from SLAAC alone.
 const onLink=(target>>64n)===(source>>64n)||(target>>118n)===1018n;
 const events=[['Endereço destino',expanded(target),'128 bits: oito grupos de 16 bits'],['Decisão de rota',onLink?'Destino on-link':'Fora do prefixo on-link /64','LAN configurada 2001:db8:1::/64 e fe80::/10 link-local']];
 if(!onLink&&!router){events.push(['Encaminhamento','Sem roteador padrão','Não há próximo salto; nada enviado']);return {events,onLink,delivered:false,next:null};}
 const next=onLink?target:ipv6Number('fe80::1');
 const multicast='ff02::1:ff'+((next>>16n)&255n).toString(16).padStart(2,'0')+':'+(next&65535n).toString(16).padStart(4,'0');
 events.push(['Próximo salto',expanded(next),onLink?'Resolver MAC do destino':'Resolver MAC do roteador, não do destino remoto']);
 if(!cache){events.push(['Neighbor Solicitation',multicast,'ICMPv6 multicast para resolver vizinho; sem ARP nem broadcast']);
  if(!neighbor){events.push(['Neighbor Advertisement','Sem resposta','Resolução pendente/falha; não transmite o pacote de dados']);return {events,onLink,delivered:false,next:expanded(next)};}
  events.push(['Neighbor Advertisement','MAC aprendido','Resposta do vizinho; cache inicialmente vazio']);
 }else events.push(['Cache de vizinhos','MAC já conhecido e utilizável','Dispensa NS/NA nesta execução']);
 const delivered=onLink||hop>1;
 events.push(['Pacote de dados',delivered?'Entregue ao destino':'Descartado no roteador: Hop Limit esgotado',onLink?'Enlace direto; Hop Limit '+hop:'Um roteador; Hop Limit '+hop+' → '+(hop-1)]);
 return {events,onLink,delivered,next:expanded(next)};
}
const api={dhcp,nat,firewall,tls,ipv6,ipv6Number,expanded};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.EdgeLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
