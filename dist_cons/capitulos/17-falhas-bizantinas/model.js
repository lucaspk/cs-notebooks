(function(root){'use strict';
const domain=typeof module!=='undefined'&&module.exports?require('../../lib/protocols.js'):root.ConsensusProtocols;
function inspect(state={}){const scenarios={'4-1-3':[4,1,3],'4-1-2':[4,1,2],'3-1-3':[3,1,3],'7-2-5':[7,2,5],'7-2-4':[7,2,4],'7-2-6':[7,2,6]};const key=state.scenario||'4-1-3';if(!scenarios[key])throw new RangeError('scenario');const [n,f,q]=scenarios[key];return domain.byzantine({n,f,q});}
const api={inspect,evaluate:state=>inspect(state).rows};root.ConsensusChapter17=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
