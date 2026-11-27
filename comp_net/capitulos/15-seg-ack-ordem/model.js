(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/reliability.js'):root.ReliabilityLab;
function evaluate(s){
return Domain.segments(s).events.map(e=>[e.id,'['+e.start+','+e.end+')',e.ack,e.newBytes,(e.pending.join(', ')||'—')+(e.duplicate?' · cópia repetida':'')]);
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.SegmentsChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
