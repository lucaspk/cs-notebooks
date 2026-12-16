(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/consistency.js'):root.DistributedConsistency;
function inspect(state={}){return domain.eventual({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter10=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
