(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/transport.js'):root.TransportLab;
function evaluate(s){
const r=Domain.udp(s);const rows=r.sockets.map(x=>['Socket UDP',x.ip+':'+x.port,'vínculo local',x.app]);rows.push(['Envio',r.source,r.destination,'amostra-1, amostra-2, amostra-3']);if(r.lost)rows.push(['Perda simulada','datagrama '+r.lost,'todas as cópias selecionadas','não chega']);for(const id of r.arrivals)rows.push(['Chegada',r.source,r.destination+' / amostra-'+id,r.receiver?r.receiver.app:'sem socket UDP correspondente']);rows.push(['Recebido pela aplicação','mensagens separadas',r.deliveries.map(x=>x.payload).join(' | ')||'nenhuma','sem retransmissão automática']);return rows;
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.UdpChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
