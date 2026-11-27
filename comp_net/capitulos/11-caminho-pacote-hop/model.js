(function(root){'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/routing.js'):root.RoutingLab;
function evaluate(s){s={...s,linkUp:s?.linkUp??s?.['link-up']};if(!Number.isInteger(s.visible)||s.visible<0||s.visible>5)throw new RangeError('Escolha de 0 a 5 eventos.');const p=Domain.packetPath(s);const rows=p.steps.slice(0,s.visible).map(e=>[e.node,e.action,e.source+' → '+e.destination,e.macSource+' → '+e.macDestination,e.ttl]);if(s.visible>=p.steps.length)rows.push(['Fim',p.status,'','','']);else rows.push(['Próximo evento',s.visible+1,'','','']);return rows;}
const api={evaluate};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.HopChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
