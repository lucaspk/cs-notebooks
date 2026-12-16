(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/replication.js'):root.DistributedReplication;
function inspect(state={}){return domain.leader({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter11=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
