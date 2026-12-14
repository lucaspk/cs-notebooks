(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/measurement.js'):root.PerformanceMeasurement;
const api={inspect:domain.experiment,evaluate:state=>domain.experiment(state).rows};
root.PerformanceChapter04=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
