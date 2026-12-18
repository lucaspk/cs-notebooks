(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/orchestration.js'):root.DistributedOrchestration;
function inspect(state={}){return domain.rolling({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.OperationsChapter10=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
