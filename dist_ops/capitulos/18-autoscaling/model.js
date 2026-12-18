(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/elasticity.js'):root.DistributedElasticity;
function inspect(state={}){return domain.autoscale({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.OperationsChapter18=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
