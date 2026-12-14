(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/service.js'):root.PerformanceService;
const api={inspect:domain.load,evaluate:state=>domain.load(state).rows};
root.PerformanceChapter22=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
