(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/operations.js'):root.DistributedOperations;
function inspect(state={}){return domain.rollout({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.OperationsChapter05=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
