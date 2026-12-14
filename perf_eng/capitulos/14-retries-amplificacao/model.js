(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/demand.js'):root.PerformanceDemand;
const api={inspect:domain.retries,evaluate:state=>domain.retries(state).rows};
root.PerformanceChapter14=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
