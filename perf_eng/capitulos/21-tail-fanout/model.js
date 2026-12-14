(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/service.js'):root.PerformanceService;
const api={inspect:domain.fanout,evaluate:state=>domain.fanout(state).rows};
root.PerformanceChapter21=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
