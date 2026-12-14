(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/resources.js'):root.PerformanceResources;
const api={inspect:domain.batching,evaluate:state=>domain.batching(state).rows};
root.PerformanceChapter17=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
