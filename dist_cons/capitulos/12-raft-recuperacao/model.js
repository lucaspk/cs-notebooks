(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/protocols.js'):root.ConsensusProtocols;
function inspect(state={}){return domain.recovery({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.ConsensusChapter12=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
