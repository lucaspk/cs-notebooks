(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/query-design.js'):root.QueryDesignLab;
const api={inspect:domain.paginate,evaluate:state=>domain.paginate(state).rows};
root.QueryChapter09=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
