(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/transactions.js'):root.TransactionsLab;
const api={inspect:domain.locks,evaluate:state=>domain.locks(state).rows};
root.DataChapter19=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
