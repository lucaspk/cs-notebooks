(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/query-design.js'):root.QueryDesignLab;
const api={inspect:domain.join,evaluate:state=>domain.join(state).rows};
root.QueryChapter05=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
