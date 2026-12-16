(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/messaging.js'):root.DistributedMessaging;
function inspect(state={}){return domain.pressure({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.ResilienceChapter10=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
