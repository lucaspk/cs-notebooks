(function(root){
'use strict';
const Domain=typeof module!=='undefined'&&module.exports?require('../../lib/applications.js'):root.ApplicationsLab;
function evaluate(s){
const r=Domain.http(s);return [...r.events.map(e=>[e.stage,e.start,e.end,e.duration,e.detail]),['Primeiro byte',0,r.firstByte,r.firstByte,'desde início da navegação'],['Total',0,r.total,r.total,r.status]];
}
const api={evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.HttpChapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
