(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/service.js'):root.PerformanceService;
const inspect=state=>domain.capacity({...state,maxError:state?.['max-error']??state?.maxError});
const api={inspect,evaluate:state=>inspect(state).rows};
root.PerformanceChapter23=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
