(function(root){'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/routing.js'):root.RoutingLab;
function evaluate(s){return Domain.routeRows(s);}
const api={evaluate};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.LpmChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
