(function(root){'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/routing.js'):root.RoutingLab;
function evaluate(s){const r=Domain.localDecision(s);return [['Rede da origem',r.sourceBlock.network+'/'+s.prefix],['Rede do destino sob a mesma máscara',r.destinationBlock.network+'/'+s.prefix],['Máscara',r.sourceBlock.mask],['Último endereço do bloco local',r.sourceBlock.last],['Decisão',r.status],['IP do próximo salto',r.nextHop||'—'],['IP de destino preservado',r.destination]];}
const api={evaluate};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.SubnetChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
