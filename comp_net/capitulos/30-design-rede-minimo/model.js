(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/operations.js'):root.OperationsLab;
function evaluate(state){return Domain.design(state).events;}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.DesignChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
