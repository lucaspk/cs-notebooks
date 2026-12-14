(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/resources.js'):root.PerformanceResources;
const api={inspect:domain.io,evaluate:state=>domain.io(state).rows};
root.PerformanceChapter20=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
