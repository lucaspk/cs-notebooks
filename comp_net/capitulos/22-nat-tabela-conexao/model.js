(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/edge.js'):root.EdgeLab;
function evaluate(state){return Domain.nat(state).events;}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.NatChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
