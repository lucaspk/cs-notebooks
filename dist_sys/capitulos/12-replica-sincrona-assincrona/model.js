(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/replication.js'):root.DistributedReplication;
function inspect(state={}){return domain.durability({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter12=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
