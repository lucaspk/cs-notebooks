(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/resources.js'):root.PerformanceResources;
const api={inspect:domain.locality,evaluate:state=>domain.locality(state).rows};
root.PerformanceChapter16=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
