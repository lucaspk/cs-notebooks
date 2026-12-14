(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/measurement.js'):root.PerformanceMeasurement;
const api={inspect:domain.utilization,evaluate:state=>domain.utilization(state).rows};
root.PerformanceChapter07=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
