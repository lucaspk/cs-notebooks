(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/timing.js'):root.DistributedTiming;
function inspect(state={}){return domain.synchrony({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter02=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
