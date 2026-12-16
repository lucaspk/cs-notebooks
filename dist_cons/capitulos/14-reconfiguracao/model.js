(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/protocols.js'):root.ConsensusProtocols;
function inspect(state={}){return domain.reconfigure({...state});}
const api={inspect,evaluate:state=>inspect(state).rows};root.ConsensusChapter14=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
