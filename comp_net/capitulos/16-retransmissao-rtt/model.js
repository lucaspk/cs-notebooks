(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/reliability.js'):root.ReliabilityLab;
function evaluate(s){
const r=Domain.retransmission(s);return [...r.estimates.map((e,i)=>['Histórico '+(i+1),e.sample,e.srtt,e.variation,e.rto]),...r.events.map(e=>['Novo envio',e.time,e.event,'—','—'])];
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.RetransmissionChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
