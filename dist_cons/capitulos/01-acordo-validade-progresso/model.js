(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/coordination.js'):root.DistributedCoordination;
function inspect(state={}){return domain.agreement({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.ConsensusChapter01=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
