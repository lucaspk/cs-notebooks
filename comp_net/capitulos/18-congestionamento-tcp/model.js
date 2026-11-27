(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/reliability.js'):root.ReliabilityLab;
function evaluate(s){
return Domain.congestion(s).events.map(e=>[e.round,e.sent,e.mode,e.accepted,e.lost,e.nextThreshold,e.next]);
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.CongestionChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
