(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/demand.js'):root.PerformanceDemand;
const api={inspect:domain.admission,evaluate:state=>domain.admission(state).rows};
root.PerformanceChapter12=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
