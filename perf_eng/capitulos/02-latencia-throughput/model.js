(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/measurement.js'):root.PerformanceMeasurement;
const api={inspect:domain.latency,evaluate:state=>domain.latency(state).rows};
root.PerformanceChapter02=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
