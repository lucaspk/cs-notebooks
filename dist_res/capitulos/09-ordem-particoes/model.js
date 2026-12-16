(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/messaging.js'):root.DistributedMessaging;
function inspect(state={}){return domain.ordering({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.ResilienceChapter09=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
