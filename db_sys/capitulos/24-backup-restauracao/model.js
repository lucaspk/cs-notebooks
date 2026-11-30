(function(root){
'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/recovery-design.js'):root.RecoveryDesignLab;
function inspect(state={}){const input={...state};for(const key of ["base", "target"])if(typeof input[key]==='string')input[key]=Number(input[key]);return domain.backup(input);}
const api={inspect,evaluate:state=>inspect(state).rows};root.DataChapter24=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
