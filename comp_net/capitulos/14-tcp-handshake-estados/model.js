(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/transport.js'):root.TransportLab;
function evaluate(s){
if(!Number.isInteger(s.visible)||s.visible<0||s.visible>16)throw new RangeError('Escolha de 0 a 16 eventos.');const r=Domain.tcp(s);if(s.visible===0)return [['Estado inicial','—','CLOSED',s.listening?'LISTEN':'CLOSED']];const rows=r.events.slice(0,s.visible).map(e=>[e.event,e.segment,e.client,e.server]);if(s.visible>=r.events.length)rows.push(['Fim do rastro simulado','—',r.client,r.server]);return rows;
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.TcpChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
