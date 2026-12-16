(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/logical.js'):root.DistributedLogical;
function inspect(state={}){return domain.vectors({...state, messageA: state["message-a"], messageB: state["message-b"]});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter06=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
