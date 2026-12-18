(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/elasticity.js'):root.DistributedElasticity;
function inspect(state={}){return domain.costs({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.OperationsChapter22=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
