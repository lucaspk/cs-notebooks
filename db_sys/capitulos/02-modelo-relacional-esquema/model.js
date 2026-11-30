(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/relational.js'):root.RelationalLab;
const api={inspect:domain.schema,evaluate:state=>domain.schema(state).rows};
root.SchemaChapter=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
