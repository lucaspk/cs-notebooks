(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/resources.js'):root.PerformanceResources;
const api={inspect:domain.memory,evaluate:state=>domain.memory(state).rows};
root.PerformanceChapter19=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
