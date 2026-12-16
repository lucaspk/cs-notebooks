(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/placement.js'):root.DistributedPlacement;
function inspect(state={}){return domain.partition({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.DistributedChapter17=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
