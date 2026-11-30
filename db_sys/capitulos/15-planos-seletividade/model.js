(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/storage.js'):root.StorageLab;
const api={inspect:domain.plan,evaluate:state=>domain.plan(state).rows};
root.DataChapter15=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
