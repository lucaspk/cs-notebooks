(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/convergence.js'):root.DistributedConvergence;
function inspect(state={}){return domain.counter({...state, incA: state["inc-a"] ?? state.incA, incB: state["inc-b"] ?? state.incB});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter16=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
