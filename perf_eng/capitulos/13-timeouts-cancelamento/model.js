(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/demand.js'):root.PerformanceDemand;
const api={inspect:domain.timeout,evaluate:state=>domain.timeout(state).rows};
root.PerformanceChapter13=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
