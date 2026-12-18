(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/cloud.js'):root.DistributedCloud;
function inspect(state={}){return domain.responsibility({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.OperationsChapter11=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
