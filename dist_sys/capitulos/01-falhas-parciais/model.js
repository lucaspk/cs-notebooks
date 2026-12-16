(function(root){
'use strict';
function inspect({fault='none',delay=8,deadline=10}={}){
 if(!['none','request-loss','crash-before','response-loss'].includes(fault))throw new RangeError('Falha inválida');
 for(const [key,value] of Object.entries({delay,deadline}))if(!Number.isInteger(value)||value<1||value>30)throw new RangeError(key+' deve ser inteiro de 1 a 30 ms');
 // Envio t=0, chegada t=1, efeito atômico t=2; delay é trânsito da resposta.
 const applied=!['request-loss','crash-before'].includes(fault);
 const arrival=applied&&fault!=='response-loss'?2+delay:null;
 const received=arrival!==null&&arrival<=deadline;
 const observed=received?'confirmação recebida':'timeout: resultado desconhecido';
 const rows=[
 ['0 ms','Cliente','Envia reservar 1 unidade','Tentativa única; estoque inicial 1'],
 ['1 ms','Canal de pedido',fault==='request-loss'?'Pedido perdido':'Pedido entregue','Cliente não observa este evento diretamente'],
 ['2 ms','Servidor',applied?'Reserva confirmada; estoque 0':fault==='crash-before'?'Crash antes do efeito; estoque 1':'Sem pedido; estoque 1','Estado real: visão didática externa'],
 [arrival===null?'sem entrega':arrival+' ms','Canal de resposta',arrival===null?'Nenhuma resposta chega':received?'Confirmação chega no prazo':'Confirmação chega depois do prazo','Resposta tardia não desfaz o timeout'],
 [deadline+' ms','Cliente no deadline',observed,received?'Conhece o efeito desta tentativa':'Não distingue perda, crash e atraso']
 ];
 return {applied,stock:applied?0:1,arrival,received,observed,rows};
}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter01=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
