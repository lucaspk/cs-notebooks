(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/demand.js'):root.PerformanceDemand;
const api={inspect:domain.pools,evaluate:state=>domain.pools(state).rows};
root.PerformanceChapter11=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
