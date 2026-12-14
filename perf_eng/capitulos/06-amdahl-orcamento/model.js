(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/measurement.js'):root.PerformanceMeasurement;
const api={inspect:domain.amdahl,evaluate:state=>domain.amdahl(state).rows};
root.PerformanceChapter06=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
