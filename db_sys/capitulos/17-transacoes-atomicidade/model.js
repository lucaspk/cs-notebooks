(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/transactions.js'):root.TransactionsLab;
const api={inspect:domain.atomicity,evaluate:state=>domain.atomicity(state).rows};
root.DataChapter17=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
