(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/reliability.js'):root.DistributedReliability;
function inspect(state={}){return domain.retry({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.ResilienceChapter03=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
