(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/measurement.js'):root.PerformanceMeasurement;
const api={inspect:domain.profiling,evaluate:state=>domain.profiling(state).rows};
root.PerformanceChapter05=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
