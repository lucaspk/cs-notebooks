(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/query-design.js'):root.QueryDesignLab;
const api={inspect:domain.aggregate,evaluate:state=>domain.aggregate(state).rows};
root.QueryChapter07=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
