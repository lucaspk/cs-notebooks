(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/queues.js'):root.PerformanceQueues;
const api={inspect:domain.variability,evaluate:state=>domain.variability(state).rows};
root.PerformanceChapter10=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
