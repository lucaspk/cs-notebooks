(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/convergence.js'):root.DistributedConvergence;
function inspect(state={}){return domain.versions({...state, clockA: state["clock-a"] ?? state.clockA, clockB: state["clock-b"] ?? state.clockB});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter14=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
