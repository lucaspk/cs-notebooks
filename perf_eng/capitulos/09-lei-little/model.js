(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/queues.js'):root.PerformanceQueues;
const api={inspect:domain.little,evaluate:state=>domain.little(state).rows};
root.PerformanceChapter09=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
