(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/recovery.js'):root.DistributedRecovery;
function inspect(state={}){return domain.backup({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.OperationsChapter23=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
