(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/storage.js'):root.StorageLab;
function inspect(state={}){
const input={...state};
for(const key of ['fanout'])if(typeof input[key]==='string')input[key]=Number(input[key]);
return domain.btree(input);
}
const api={inspect,evaluate:state=>inspect(state).rows};
root.DataChapter13=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
