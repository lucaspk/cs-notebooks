(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/edge.js'):root.EdgeLab;
function evaluate(state){return Domain.ipv6(state).events;}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.Ipv6Chapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
