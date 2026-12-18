(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/operations.js'):root.DistributedOperations;
function inspect(state={}){return domain.boundaries({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.OperationsChapter01=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
