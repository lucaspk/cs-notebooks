(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/transactions.js'):root.TransactionsLab;
function inspect(state={}){
const input={...state};
for(const key of ['start', 'oldest'])if(typeof input[key]==='string')input[key]=Number(input[key]);
return domain.mvcc(input);
}
const api={inspect,evaluate:state=>inspect(state).rows};
root.DataChapter20=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
