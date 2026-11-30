(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/query-design.js'):root.QueryDesignLab;
const api={inspect:domain.outer,evaluate:state=>domain.outer(state).rows};
root.QueryChapter06=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
