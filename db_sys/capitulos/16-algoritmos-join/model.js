(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/storage.js'):root.StorageLab;
function inspect(state={}){return domain.joinAlgorithms({...state,leftRepeat:state.leftRepeat??state['left-repeat'],rightRepeat:state.rightRepeat??state['right-repeat']});}
const api={inspect,evaluate:state=>inspect(state).rows};
root.DataChapter16=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
