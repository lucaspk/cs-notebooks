(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/relational.js'):root.RelationalLab;
const api={inspect:domain.select,evaluate:state=>domain.select(state).rows};
root.SelectChapter=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
