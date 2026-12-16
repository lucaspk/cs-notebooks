(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/convergence.js'):root.DistributedConvergence;
function inspect(state={}){return domain.quorum({...state, writeStart: state["write-start"] ?? state.writeStart, readStart: state["read-start"] ?? state.readStart});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter13=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
