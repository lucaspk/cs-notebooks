(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/applications.js'):root.ApplicationsLab;
function evaluate(s){s={...s,recursiveDown:s?.recursiveDown??s?.['recursive-down']};
return Domain.dns(s).events.map(e=>[e.time,e.stage,e.result,e.remaining]);
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.DnsChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
