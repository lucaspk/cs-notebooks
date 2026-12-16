(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/isolation.js'):root.DistributedIsolation;
function inspect(state={}){return domain.degradation({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.ResilienceChapter14=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
