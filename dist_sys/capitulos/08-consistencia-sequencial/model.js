(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/consistency.js'):root.DistributedConsistency;
function inspect(state={}){return domain.sequential({...state, readA: state["read-a"] ?? state.readA, readB: state["read-b"] ?? state.readB});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter08=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
