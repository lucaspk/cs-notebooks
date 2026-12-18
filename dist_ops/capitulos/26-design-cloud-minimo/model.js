(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/recovery.js'):root.DistributedRecovery;
function inspect(state={}){return domain.design({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.OperationsChapter26=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
