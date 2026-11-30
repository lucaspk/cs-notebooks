(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/relational.js'):root.RelationalLab;
const api={inspect:domain.nulls,evaluate:state=>domain.nulls(state).rows};
root.NullChapter=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
