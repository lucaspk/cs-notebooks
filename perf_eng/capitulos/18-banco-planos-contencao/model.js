(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/resources.js'):root.PerformanceResources;
const api={inspect:domain.database,evaluate:state=>domain.database(state).rows};
root.PerformanceChapter18=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
