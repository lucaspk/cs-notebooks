(function(root){
'use strict';
function num(x,lo,hi,name,integer=false){if(!Number.isFinite(x)||x<lo||x>hi||(integer&&!Number.isInteger(x)))throw new Error(name+': valor entre '+lo+' e '+hi+(integer?' (inteiro)':''));return x;}
function choice(x,values){if(!values.includes(x))throw new Error('Opção inválida: '+x);}
const mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
const fmt=x=>x===null?'sem amostras':Number(x.toFixed(3));
function latency({count=8,service=100,workers=2,window=400,errors=0}={}){
 num(count,1,24,'requisições',true);num(service,10,500,'serviço',true);num(workers,1,8,'servidores',true);num(window,10,3000,'janela',true);num(errors,0,count,'erros',true);
 const jobs=Array.from({length:count},(_,i)=>({id:i+1,start:Math.floor(i/workers)*service,finish:(Math.floor(i/workers)+1)*service,error:i<errors}));
 const done=jobs.filter(j=>j.finish<=window),success=done.filter(j=>!j.error),throughput=done.length*1000/window,goodput=success.length*1000/window,latency=mean(done.map(j=>j.finish));
 return {jobs,done:done.length,success:success.length,throughput,goodput,latency,rows:[...jobs.map(j=>['R'+j.id,j.start+' → '+j.finish+' ms',j.finish+' ms desde chegada',j.finish>window?'fora da janela':j.error?'erro':'sucesso']),['Conclusões',done.length+' / '+count,fmt(throughput)+' req/s','inclui erros'],['Sucessos',success.length+' / '+count,fmt(goodput)+' req/s','não inclui erros'],['Latência média concluída',fmt(latency)+' ms','serviço '+service+' ms','janela (0,T], pendentes excluídas']]};
}
function percentile(values,p){num(p,1,100,'percentil',true);if(!values.length)return null;const sorted=[...values].sort((a,b)=>a-b);return sorted[Math.ceil(p*sorted.length/100)-1];}
function distribution({samples='10,10,10,10,10,10,10,10,10,100',p=90}={}){
 if(typeof samples!=='string'||samples.length>2000)throw new Error('Informe até 100 valores em ms');
 const tokens=samples.trim()?samples.split(',').map(x=>x.trim()):[];
 if(tokens.length>100||tokens.some(x=>x===''||!/^\d+(?:\.\d+)?$/.test(x)))throw new Error('Use números não negativos separados por vírgula (ponto decimal)');
 const values=tokens.map(x=>num(Number(x),0,10000,'amostra'));num(p,1,100,'percentil',true);
 const sorted=[...values].sort((a,b)=>a-b),rank=values.length?Math.ceil(p*values.length/100):null,value=percentile(values,p),average=mean(values),cut=Math.floor(values.length/2),groups=[values.slice(0,cut),values.slice(cut)],local=groups.map(g=>percentile(g,p)),localAverage=local.every(x=>x!==null)?mean(local):null;
 return {values,sorted,rank,value,average,local,localAverage,rows:[['Amostra ordenada',sorted.join(', ')||'vazia',values.length+' observações','ms'],['Média',fmt(average),'ms','soma / quantidade'],['P'+p,fmt(value),rank===null?'sem posto':'posto '+rank,'nearest-rank: teto(p × n / 100)'],...groups.map((g,i)=>['Grupo '+(i+1),g.length+' amostras',fmt(local[i])+' ms','corte na ordem de entrada']),['Média dos percentis locais',fmt(localAverage)+' ms','não é percentil global','reunir amostras, não médias de percentis']]};
}
function experiment({pairs=4,order='blocked',drift=1,noise=0}={}){
 num(pairs,2,10,'pares',true);choice(order,['blocked','ab','ba','balanced']);num(drift,0,3,'deriva',true);num(noise,0,4,'perturbação',true);
 const sequence=order==='blocked'?[...Array(pairs).fill('A'),...Array(pairs).fill('B')]:Array.from({length:pairs},(_,i)=>order==='ba'||order==='balanced'&&i%2?['B','A']:['A','B']).flat();
 const samples=sequence.map((version,pos)=>({version,pos,time:(version==='A'?50:46)+pos*drift+[1,-1,-1,1][pos%4]*noise})),a=samples.filter(x=>x.version==='A'),b=samples.filter(x=>x.version==='B'),ma=mean(a.map(x=>x.time)),mb=mean(b.map(x=>x.time)),positionGap=mean(b.map(x=>x.pos))-mean(a.map(x=>x.pos));
 return {samples,a:ma,b:mb,difference:ma-mb,positionGap,rows:[...samples.map(x=>[x.pos,x.version,x.time+' ms','perturbação periódica, não aleatória']),['Médias A / B',fmt(ma)+' / '+fmt(mb)+' ms',pairs+' por versão','mesma carga'],['Diferença A − B',fmt(ma-mb)+' ms','isolada: 4 ms','deriva/perturbação podem confundir'],['Posição média B − A',fmt(positionGap),'balanceado exato com pares par','repetição determinística, sem IC']]};
}
function profiling({pre=10,a=40,b=60,post=10,mode='parallel',factor=1}={}){
 for(const [name,x]of Object.entries({pre,a,b,post}))num(x,0,200,name,true);choice(mode,['parallel','serial']);num(factor,1,8,'fator de aceleração de A',true);
 const optimizedA=a/factor,branch=mode==='parallel'?Math.max(optimizedA,b):optimizedA+b,wall=pre+branch+post,cpu=pre+post,work=pre+optimizedA+b+post,critical=mode==='parallel'?(optimizedA>b?'A':optimizedA<b?'B':'A e B empatam'):'A e B sequenciais';
 return {wall,cpu,work,optimizedA,critical,rows:[['CPU antes / depois',pre+' / '+post+' ms',cpu+' ms de CPU','sem sobreposição com ramos'],['Ramos I/O A / B',fmt(optimizedA)+' / '+b+' ms',mode==='parallel'?'iniciam juntos':'A, depois B','A dividido pelo fator'],['Parede',fmt(wall)+' ms',critical,'pré + ramo crítico + pós'],['Soma de durações',fmt(work)+' ms','não é CPU','esperas paralelas podem sobrepor']]};
}
function amdahl({fraction=60,factor=2,overhead=0,budget=80}={}){
 num(fraction,0,100,'fração %',true);num(factor,1,20,'aceleração',true);num(overhead,0,50,'custo novo ms',true);num(budget,1,150,'orçamento ms',true);
 const remaining=100-fraction,newPart=fraction/factor,total=remaining+newPart+overhead,speedup=100/total,limit=remaining===0?Infinity:100/remaining;
 return {remaining,newPart,total,speedup,limit,meets:total<=budget,rows:[['Baseline',100+' ms',fraction+' ms otimizáveis',remaining+' ms restantes'],['Depois',fmt(total)+' ms',fmt(newPart)+' ms na parcela',overhead+' ms de custo novo'],['Ganho global',fmt(speedup)+'×','limite sem custo novo: '+(limit===Infinity?'sem limite finito':fmt(limit)+'×'),'fração original, não final'],['Orçamento',budget+' ms',total<=budget?'atende':'não atende','mesmo trabalho correto']]};
}
function utilization({rate=50,cpu=10,io=15,cores=1,devices=1}={}){
 num(rate,0,300,'chegadas req/s',true);num(cpu,1,100,'CPU ms/req',true);num(io,1,100,'I/O ms/req',true);num(cores,1,8,'núcleos',true);num(devices,1,8,'dispositivos',true);
 const cpuDemand=rate*cpu/1000,ioDemand=rate*io/1000,cpuLoad=cpuDemand/cores,ioLoad=ioDemand/devices,capacity=Math.min(cores*1000/cpu,devices*1000/io);
 return {cpuLoad,ioLoad,capacity,cpuDemand,ioDemand,rows:[['CPU',fmt(cpuDemand)+' s/s',fmt(cpuLoad*100)+'% por núcleo','capacidade '+fmt(cores*1000/cpu)+' req/s'],['I/O',fmt(ioDemand)+' s/s',fmt(ioLoad*100)+'% por dispositivo','capacidade '+fmt(devices*1000/io)+' req/s'],['Teto por demanda',fmt(capacity)+' req/s',rate<capacity?'folga de demanda':rate===capacity?'no limite, sem folga':'demanda excede capacidade','limite necessário, não SLO'],['Interpretação','carga oferecida, não medição', 'acima de 100% = demanda impossível','recursos idênticos e balanceamento ideal']]};
}
const api={latency,distribution,percentile,experiment,profiling,amdahl,utilization};root.PerformanceMeasurement=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
