(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/storage.js'):root.StorageLab;
const api={inspect:domain.composite,evaluate:state=>domain.composite(state).rows};
root.DataChapter14=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
