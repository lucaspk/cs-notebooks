const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./measurement.js');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('latência: janelas, erros e lote concorrente contra contagem por intervalos',()=>{
 for(const count of [1,5,8,24])for(const workers of [1,2,8])for(const service of [10,100])for(const window of [10,50,200,400,3000])for(const errors of [0,count]){
  const r=M.latency({count,workers,service,window,errors});
  let completed=0,sum=0;for(let end=service;end<=window;end+=service){const batch=Math.min(workers,Math.max(0,count-completed));completed+=batch;sum+=batch*end;}
  assert.equal(r.done,completed);assert.equal(r.latency,completed?sum/completed:null);assert.equal(r.success,errors?0:completed);close(r.throughput,completed*1000/window);
 }
 const d=M.latency({errors:2});assert.equal(d.latency,250);assert.equal(d.throughput,20);assert.equal(d.goodput,15);
 assert.equal(M.latency({workers:1}).done,4);assert.equal(M.latency({window:50}).latency,null);
});
test('nearest-rank: rangos, duplicatas, permutações, entrada vazia e agregação incorreta',()=>{
 for(let n=1;n<=30;n++)for(let p=1;p<=100;p++){
  const a=Array.from({length:n},(_,i)=>i*2),value=M.percentile([...a].reverse(),p);
  // Empirical quantile: first observation with cumulative proportion >= p/100.
  const expected=a.find((x,i)=>(i+1)*100>=p*n);assert.equal(value,expected);
 }
 const d=M.distribution();assert.equal(d.average,19);assert.equal(d.value,10);assert.equal(d.rank,9);assert.equal(d.localAverage,55);
 assert.equal(M.distribution({p:100}).value,100);assert.equal(M.distribution({samples:d.values.concat(100).join(',')}).value,100);
 const reversed=M.distribution({samples:d.values.slice().reverse().join(',')});assert.equal(reversed.value,d.value);
 const empty=M.distribution({samples:'  '});assert.equal(empty.value,null);assert.equal(empty.average,null);assert.equal(empty.localAverage,null);
 assert.equal(M.distribution({samples:'0,0.5,10',p:1}).value,0);
});
test('experimento: ordem, balanceamento linear e perturbação correlacionada',()=>{
 assert.equal(M.experiment().difference,0);assert.equal(M.experiment({order:'ab'}).difference,3);assert.equal(M.experiment({order:'ba'}).difference,5);
 for(let pairs=2;pairs<=10;pairs++)for(let drift=0;drift<=3;drift++){
  const r=M.experiment({pairs,drift,order:'balanced'});close(r.positionGap,pairs%2?1/pairs:0);close(r.difference,4-drift*r.positionGap);
  if(pairs%2===0)assert.equal(r.difference,4);
 }
 assert.equal(M.experiment({order:'balanced',noise:1}).difference,6,'balancear deriva não remove sincronismo periódico');
 close(M.experiment({order:'balanced',pairs:5}).difference,3.8);
});
test('profiling: parede vs CPU, sobreposição, empate e mudança do caminho crítico',()=>{
 for(const a of [0,40,100])for(const b of [0,60,200])for(const factor of [1,2,8]){
  const parallel=M.profiling({a,b,factor}),serial=M.profiling({a,b,factor,mode:'serial'});
  assert.equal(parallel.cpu,20);assert.equal(serial.wall,serial.work);assert.ok(parallel.wall<=parallel.work);
  close(parallel.wall,20+(a/factor>=b?a/factor:b));close(serial.wall,20+a/factor+b);
 }
 const r=M.profiling({factor:4});assert.equal(r.wall,80);assert.equal(r.work,90);
 assert.equal(M.profiling({a:100,factor:2}).critical,'B');assert.equal(M.profiling({a:60}).critical,'A e B empatam');
});
test('Amdahl: custo, orçamento, frações extremas e ganho global',()=>{
 for(const fraction of [0,20,60,100])for(const factor of [1,2,10,20])for(const overhead of [0,20,50]){
  const r=M.amdahl({fraction,factor,overhead});close(100-r.total,fraction*(1-1/factor)-overhead);close(r.speedup*r.total,100);assert.equal(r.meets,r.total<=80);
 }
 assert.equal(M.amdahl().total,70);assert.equal(M.amdahl({overhead:20}).meets,false);assert.equal(M.amdahl({fraction:20,factor:10}).total,82);assert.equal(M.amdahl({fraction:100}).limit,Infinity);
});
test('utilização: unidades, gargalo deslocado, zero, igualdade e sobrecarga',()=>{
 const r=M.utilization();assert.equal(r.cpuLoad,.5);assert.equal(r.ioLoad,.75);close(r.capacity,1000/15);
 close(M.utilization({cores:2}).capacity,r.capacity);assert.equal(M.utilization({devices:2}).capacity,100);assert.equal(M.utilization({rate:100}).ioLoad,1.5);
 for(const rate of [0,50,100,300])for(const cores of [1,2,8])for(const devices of [1,2,8]){
  const x=M.utilization({rate,cores,devices});close(x.cpuLoad*cores,rate*.01);close(x.ioLoad*devices,rate*.015);close(x.capacity,Math.min(100*cores,1000/15*devices));
 }
});
test('entradas rejeitadas e resultados sem estado compartilhado',()=>{
 for(const [fn,states]of [[M.latency,[{count:0},{workers:1.5},{errors:9},{window:NaN}]],[M.distribution,[{samples:'1,,2'},{samples:'-1'},{samples:'Infinity'},{p:0},{samples:Array(101).fill(1).join(',')}]],[M.experiment,[{pairs:1},{order:'random'},{noise:5}]],[M.profiling,[{pre:-1},{mode:'any'},{factor:0}]],[M.amdahl,[{fraction:101},{overhead:-1},{factor:Infinity}]],[M.utilization,[{rate:-1},{cpu:0},{devices:0}]]]){
  for(const s of states)assert.throws(()=>fn(s));const baseline=JSON.stringify(fn());const first=fn();first.rows[0][0]='changed';assert.equal(JSON.stringify(fn()),baseline);
 }
});
