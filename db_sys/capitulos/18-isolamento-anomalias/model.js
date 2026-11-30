(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/transactions.js'):root.TransactionsLab;
const api={inspect:domain.isolation,evaluate:state=>domain.isolation(state).rows};
root.DataChapter18=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
