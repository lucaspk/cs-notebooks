(function(root){
'use strict';
function integer(v,name,min,max){if(!Number.isInteger(v)||v<min||v>max)throw new RangeError(name+' fora dos limites');return v;}
function choice(v,options){if(!options.includes(v))throw new RangeError('Opção inválida');return v;}
function bool(v){if(typeof v!=='boolean')throw new RangeError('Esperado booleano');return v;}
function synchrony({mode='sync',delay=5,service=2,bound=5,limit=3,deadline=12,begin=0,gst=15}={}){
 choice(mode,['sync','async','eventual']);
 for(const [k,v] of Object.entries({delay,service,bound,limit,deadline}))integer(v,k,1,60);
 integer(begin,'begin',0,30);integer(gst,'gst',0,30);
 const elapsed=2*delay+service,upper=2*bound+limit;
 const applies=mode==='sync'||mode==='eventual'&&begin>=gst;
 const valid=!applies||(delay<=bound&&service<=limit);
 const received=elapsed<=deadline;
 return {elapsed,upper,applies,valid,received,rows:[
 ['Contrato',mode==='sync'?'Síncrono':mode==='async'?'Assíncrono':'Eventualmente síncrono',applies?'Limites aplicáveis nesta tentativa':'Sem limite aplicável nesta tentativa','GST é visível só ao observador didático'],
 ['Agenda','envio '+begin+' ms','efeito '+(begin+delay+service)+' ms; resposta '+(begin+elapsed)+' ms','Canal ida/volta com mesmo atraso'],
 ['Prazo relativo',deadline+' ms',received?'Resposta recebida no prazo':'Timeout antes da resposta','Igualdade conta como recebida'],
 ['Limite sob contrato',upper+' ms',applies?(valid?'Agenda respeita limites':'Agenda viola as hipóteses'):'Não é garantia aplicável','2 × limite de canal + limite de processamento'],
 ['Diagnóstico',received?'Há confirmação':'Falta confirmação no prazo',applies&&valid&&deadline>=upper?'Prazo cobre limite assumido':'Prazo não justifica certeza de crash','O simulador não injeta crash nem perda']
 ]};
}
function channels({a=8,b=2,c=1,loss='none',duplicate=false,fifo=false}={}){
 for(const [k,v]of Object.entries({a,b,c}))integer(v,k,1,20);
 choice(loss,['none','A','B','C']);bool(duplicate);bool(fifo);
 let previous=-1;const deliveries=[];
 for(const [i,id]of ['A','B','C'].entries()){
  if(id===loss)continue;
  const raw=i+({A:a,B:b,C:c}[id]);const at=fifo?Math.max(raw,previous+1):raw;previous=at;
  deliveries.push({id,at,copy:1});
  if(id==='B'&&duplicate){deliveries.push({id,at:at+1,copy:2});if(fifo)previous=at+1;}
 }
 deliveries.sort((x,y)=>x.at-y.at||x.id.localeCompare(y.id)||x.copy-y.copy);
 const seen=new Set();let effects=0;const rows=deliveries.map(d=>{effects++;const repeated=seen.has(d.id);seen.add(d.id);return [d.at+' ms',d.id+' / cópia '+d.copy,'Efeito ingênuo '+effects+'; por identidade '+seen.size,repeated?'Duplicata do mesmo ID':'Primeira entrega deste ID'];});
 rows.push(['Resumo','Enviadas A@0, B@1, C@2',deliveries.length+' entregas; '+seen.size+' IDs únicos','Ordem: '+(deliveries.map(d=>d.id).join(' → ')||'nenhuma')]);
 rows.push(['Contrato',fifo?'FIFO entre entregas':'Reordenação permitida','Perda e duplicação são controles separados','FIFO não garante entrega nem efeito único']);
 return {deliveries,effects,unique:seen.size,rows};
}
function clocks({time=10,gap=2,offsetA=3,offsetB=-3,epsilon=3}={}){
 integer(time,'time',0,100);integer(gap,'gap',0,20);integer(offsetA,'offsetA',-10,10);integer(offsetB,'offsetB',-10,10);integer(epsilon,'epsilon',0,10);
 const a=time+offsetA,b=time+gap+offsetB;
 const intervalA=[a-epsilon,a+epsilon],intervalB=[b-epsilon,b+epsilon];
 const valid=Math.abs(offsetA)<=epsilon&&Math.abs(offsetB)<=epsilon;
 const inferred=intervalA[1]<intervalB[0]?'A antes de B':intervalB[1]<intervalA[0]?'B antes de A':'ordem indeterminada';
 const order=valid?inferred:'garantia inválida';
 return {a,b,intervalA,intervalB,valid,order,rows:[
 ['Evento A','real '+time+' ms','relógio A: '+a+' ms','Intervalo ['+intervalA.join(', ')+'] ms'],
 ['Evento B','real '+(time+gap)+' ms','relógio B: '+b+' ms','Intervalo ['+intervalB.join(', ')+'] ms'],
 ['Hipótese','erro absoluto ≤ '+epsilon+' ms',valid?'Erros reais respeitam limite':'Erro excede limite assumido','A visão real é externa, não fornecida ao participante'],
 ['Inferência pelos intervalos',order,'Comparação exige separação estrita','Sobreposição ou toque não estabelece ordem estrita'],
 ['Tempo real',gap===0?'Eventos simultâneos':'A antes de B','Ordenar timestamps isolados pode inverter eventos','Sem drift, sincronização dinâmica ou causalidade de mensagens']
 ]};
}
const api={synchrony,channels,clocks};root.DistributedTiming=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
