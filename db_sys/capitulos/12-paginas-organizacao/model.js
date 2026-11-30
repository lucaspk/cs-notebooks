(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/storage.js'):root.StorageLab;
function inspect(state={}){
const input={...state,pageSize:state.pageSize??state['page-size'],recordSize:state.recordSize??state['record-size']};
for(const key of ['pageSize'])if(typeof input[key]==='string')input[key]=Number(input[key]);
return domain.pages(input);
}
const api={inspect,evaluate:state=>inspect(state).rows};
root.DataChapter12=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
