(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/transport.js'):root.TransportLab;
function evaluate(s){s={...s,returnPath:s?.returnPath??s?.['return-path']};
const r=Domain.icmp(s);return [['Interno: ida',r.forward,'—'],['Interno: mensagem gerada',r.generated?r.generated.label+' de '+r.generated.node:'nenhuma',r.generated?r.generated.type+' / '+r.generated.code:'—'],['Observado em A',r.observation,r.received?r.received.type+' / '+r.received.code:'—']];
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.IcmpChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
