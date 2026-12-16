(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/convergence.js'):root.DistributedConvergence;
function inspect(state={}){return domain.repair({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter15=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
