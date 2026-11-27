(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/edge.js'):root.EdgeLab;
function evaluate(state){state={...state,wrongPeer:state?.wrongPeer??state?.['wrong-peer']};return Domain.firewall(state).events;}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.FirewallChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
