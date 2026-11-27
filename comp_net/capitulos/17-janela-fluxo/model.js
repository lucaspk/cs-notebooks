(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/reliability.js'):root.ReliabilityLab;
function evaluate(s){
return Domain.flow(s).events.map(e=>[e.round,e.drained,e.rwnd,e.bytes,e.occupied,e.advertised,e.ack]);
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.FlowChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
