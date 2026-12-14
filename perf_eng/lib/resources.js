(function(root){
'use strict';
const num=(v,n,lo,hi)=>{if(!Number.isInteger(v)||v<lo||v>hi)throw new RangeError(n+': inteiro entre '+lo+' e '+hi);return v;};
const choice=(v,n,opts)=>{if(!opts.includes(v))throw new RangeError(n+': '+opts.join(', '));return v;};
const f=x=>Number(x.toFixed(3));
function trace(text){if(typeof text!=='string'||text.length>500)throw new TypeError('sequência: texto de até 500 caracteres');if(!text.trim())throw new RangeError('sequência vazia');const a=text.split(',').map(x=>x.trim());if(a.length>60||a.some(x=>! /^[A-Za-z0-9_-]{1,12}$/.test(x)))throw new RangeError('1–60 chaves alfanuméricas, separadas por vírgulas');return a;}
function cacheRun(sequence,capacity,policy){const entries=[];return sequence.map((key,i)=>{const pos=entries.indexOf(key),hit=pos>=0;let evicted=null;if(hit&&policy==='lru')entries.splice(pos,1);if(!hit||policy==='lru'){if(entries.length>=capacity)evicted=entries.shift();entries.push(key);}return {id:i+1,key,hit,evicted,entries:[...entries]};});}
function cache({sequence='A,B,A,B,A,B',lookup=1,origin=20,enabled=true}={}){
 const keys=trace(sequence);num(lookup,'lookup',0,20);num(origin,'origin',1,100);if(typeof enabled!=='boolean')throw new TypeError('enabled booleano');
 const seen=new Set(),jobs=keys.map((key,i)=>{const hit=enabled&&seen.has(key);seen.add(key);return {id:i+1,key,hit,cost:enabled?lookup+(hit?0:origin):origin};});const hits=jobs.filter(j=>j.hit).length,total=jobs.reduce((s,j)=>s+j.cost,0);
 return {jobs,hits,misses:jobs.length-hits,total,average:total/jobs.length,rows:[['Hits / misses',hits+' / '+(jobs.length-hits),'acessos','cache inicialmente vazio'],['Custo total / médio',total+' / '+f(total/jobs.length),'ms','lookup pago inclusive no miss'],...jobs.map(j=>['R'+j.id,j.key,j.hit?'hit':'origem',j.cost+' ms'])]};
}
function locality({sequence='A,B,C,A,B,C',capacity=2,policy='lru'}={}){
 const keys=trace(sequence);num(capacity,'capacity',1,10);choice(policy,'policy',['lru','fifo']);const jobs=cacheRun(keys,capacity,policy),hits=jobs.filter(j=>j.hit).length;
 return {jobs,hits,misses:jobs.length-hits,rows:[['Hits / misses',hits+' / '+(jobs.length-hits),'acessos','vazio no início'],['Política / capacidade',policy+' / '+capacity,'entradas','hit atualiza apenas LRU'],...jobs.map(j=>['R'+j.id,j.key+' '+(j.hit?'hit':'miss'),j.entries.join(', '),'remove '+(j.evicted??'ninguém')])]};
}
function batching({count=10,batch=5,fixed=10,per=1,bytes=2}={}){
 num(count,'count',1,100);num(batch,'batch',1,100);num(fixed,'fixed',0,100);num(per,'per',1,20);num(bytes,'bytes',1,100);
 const trips=1+Math.ceil(count/batch),baselineTrips=1+count,work=(count+1)*per,payload=(count+1)*bytes,total=trips*fixed+work,baseline=baselineTrips*fixed+work;
 return {trips,baselineTrips,work,payload,total,baseline,rows:[['Viagens',trips,'1 raiz + ceil(N/lote)','baseline '+baselineTrips],['Tempo',total,'ms','baseline '+baseline+' ms'],['Trabalho variável',work,'ms','mesmas N+1 linhas'],['Payload',payload,'KiB','sem cabeçalhos ou duplicação'],...Array.from({length:Math.ceil(count/batch)},(_,i)=>['Lote '+(i+1),Math.min(batch,count-i*batch),'linhas','mesma semântica e snapshot assumidos'])]};
}
function database({count=4,scan=20,index=5,plan='scan',lock=true}={}){
 num(count,'count',1,24);num(scan,'scan',1,100);num(index,'index',1,100);choice(plan,'plan',['scan','index']);if(typeof lock!=='boolean')throw new TypeError('lock booleano');
 const service=plan==='scan'?scan:index,jobs=Array.from({length:count},(_,i)=>({id:i+1,start:lock?i*service:0,finish:lock?(i+1)*service:service})),wait=jobs.reduce((s,j)=>s+j.start,0)/count,response=wait+service;
 return {jobs,service,wait,response,end:Math.max(...jobs.map(j=>j.finish)),work:count*service,rows:[['Acesso por consulta',service,'ms','mesmo conjunto de resultados assumido'],['Espera média',f(wait),'ms','lock cobre todo o acesso'],['Resposta média',f(response),'ms','espera + acesso'],['Trabalho total',count*service,'ms','paralelismo ideal sem lock'],...jobs.map(j=>['Q'+j.id,j.start+'–'+j.finish,j.finish+' ms resposta','todas chegam em 0'])]};
}
function memory({count=6,allocation=4,retained=0,heap=16,pause=5}={}){
 num(count,'count',1,30);num(allocation,'allocation',1,16);num(retained,'retained',0,16);num(heap,'heap',1,128);num(pause,'pause',0,30);if(retained>allocation)throw new RangeError('retido por operação não pode exceder alocação');
 let used=0,live=0,collections=0,completed=0,oom=false;const jobs=[];
 for(let i=0;i<count;i++){
  let collected=false;if(used+allocation>heap){collections++;used=live;collected=true;}
  if(used+allocation>heap){oom=true;jobs.push({id:i+1,collected,oom:true,used,live});break;}
  used+=allocation;live+=retained;completed++;jobs.push({id:i+1,collected,oom:false,used,live});
 }
 return {jobs,used,live,collections,completed,oom,totalPause:collections*pause,allocated:completed*allocation,rows:[['Concluídas / solicitadas',completed+' / '+count,'operações',oom?'sem espaço após coleta':'lote concluído'],['Coletas / pausa',collections+' / '+collections*pause,'coletas / ms','coleta só antes de alocação que excede heap'],['Alocado / vivo',completed*allocation+' / '+live,'MiB','vivo retido até o fim'],...jobs.map(j=>['Operação '+j.id,'usado '+j.used+'; vivo '+j.live,j.oom?'sem espaço':j.collected?'após coleta':'sem coleta','MiB'])]};
}
function io({count=8,size=4,latency=10,bandwidth=4,depth=1}={}){
 num(count,'count',1,64);num(size,'size',1,64);num(latency,'latency',0,100);num(bandwidth,'bandwidth',1,64);num(depth,'depth',1,16);
 let previous=0;const jobs=[];for(let i=0;i<count;i++){const issued=i<depth?0:jobs[i-depth].finish,ready=issued+latency,start=Math.max(ready,previous),finish=start+size/bandwidth;previous=finish;jobs.push({id:i+1,issued,ready,start,finish});}
 const end=jobs.at(-1).finish,volume=count*size,transfer=volume/bandwidth;
 return {jobs,end,volume,transfer,throughput:volume/end,rows:[['Volume',volume,'MiB','N × tamanho'],['Tempo final',f(end),'ms','latências sobrepostas; transferência serial'],['Transferência mínima',f(transfer),'ms','volume / banda'],['Vazão efetiva',f(volume/end),'MiB/ms','teto '+bandwidth],...jobs.map(j=>['I/O '+j.id,'emissão '+f(j.issued)+'; pronto '+f(j.ready),f(j.start)+'–'+f(j.finish),'transferência serial'])]};
}
const api={cache,locality,batching,database,memory,io};root.PerformanceResources=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
