(function(root){
  'use strict';
  function int(n,min,max,label){if(!Number.isInteger(n)||n<min||n>max)throw new RangeError(label);return n;}
  function bool(v){if(typeof v!=='boolean')throw new TypeError('Use controles booleanos.');}
  function numbers(text,min,max,count,label){
    if(typeof text!=='string'||!/^\s*\d+(?:[\s,]+\d+)*\s*$/.test(text))throw new RangeError(label);
    const values=text.trim().split(/[\s,]+/).map(Number);
    if(values.length>count)throw new RangeError(label);
    values.forEach(v=>int(v,min,max,label));return values;
  }
  function segments({order='2 3 1 2 4'}={}){
    const arrivals=numbers(order,1,4,24,'Informe até 24 identificadores de 1 a 4.');
    const received=new Set();let next=1000;
    const events=arrivals.map(id=>{
      const start=1000+(id-1)*100,duplicate=received.has(id);received.add(id);
      const before=next;
      while(next<1400&&received.has(1+Math.floor((next-1000)/100)))next+=100;
      return {id,start,end:start+100,duplicate,ack:next,newBytes:next-before,
        pending:[...received].sort().filter(x=>1000+(x-1)*100>=next)};
    });
    return {events,ack:next,delivered:next-1000,unique:received.size*100};
  }
  function retransmission({samples='100 120 80',actual=1500,lost=false}={}){
    const values=numbers(samples,1,2000,12,'Use de 1 a 12 amostras RTT inteiras de 1 a 2000 ms.');
    int(actual,1,2000,'RTT real deve estar entre 1 e 2000 ms.');bool(lost);
    let srtt=null,variation=null;const estimates=[];
    for(const sample of values){
      if(srtt===null){srtt=sample;variation=sample/2;}
      else{variation=0.75*variation+0.25*Math.abs(srtt-sample);srtt=0.875*srtt+0.125*sample;}
      estimates.push({sample,srtt,variation,rto:Math.max(1000,srtt+Math.max(1,4*variation))});
    }
    const rto=estimates.at(-1).rto,resent=lost||actual>rto;
    const ackTime=lost?rto+actual:actual;
    const events=[{time:0,event:'Envia segmento original'}];
    if(lost)events.push({time:0,event:'Original perdido na ida'});
    if(resent)events.push({time:rto,event:'Timeout: retransmite; RTO dobra para '+(rto*2)+' ms'});
    events.push({time:ackTime,event:'ACK recebido; '+(resent?'não coletar amostra ambígua (Karn)':'amostra não ambígua disponível')});
    return {estimates,rto,resent,ackTime,events,spurious:resent&&!lost,nextRto:resent?2*rto:rto};
  }
  function allowance(rwnd,cwnd,flight){
    for(const n of [rwnd,cwnd,flight])int(n,0,100000,'Janelas e bytes em voo devem ser inteiros não negativos.');
    return Math.max(0,Math.min(rwnd,cwnd)-flight);
  }
  function flow({capacity=8,read=2,total=24,rounds=8}={}){
    int(capacity,0,16,'Buffer: 0–16 bytes.');int(read,0,16,'Leitura: 0–16 bytes por rodada.');
    int(total,0,64,'Dados: 0–64 bytes.');int(rounds,1,12,'Rodadas: 1–12.');
    let occupied=0,sent=0,consumed=0;const events=[];
    for(let round=1;round<=rounds;round++){
      const drained=Math.min(read,occupied);occupied-=drained;consumed+=drained;
      const rwnd=capacity-occupied,bytes=Math.min(total-sent,allowance(rwnd,64,0));
      occupied+=bytes;sent+=bytes;
      events.push({round,drained,rwnd,bytes,occupied,advertised:capacity-occupied,ack:1000+sent,remaining:total-sent,consumed});
    }
    return {events,sent,consumed,occupied};
  }
  function congestion({capacity=6,threshold=8,rounds=10}={}){
    int(capacity,1,32,'Capacidade: 1–32 segmentos por rodada.');int(threshold,2,32,'Limiar inicial: 2–32 segmentos.');int(rounds,1,16,'Rodadas: 1–16.');
    let cwnd=1,ssthresh=threshold;const events=[];
    for(let round=1;round<=rounds;round++){
      const sent=cwnd,accepted=Math.min(sent,capacity),lost=sent-accepted;
      const mode=cwnd<ssthresh?'slow start idealizado':'congestion avoidance idealizado';
      const oldThreshold=ssthresh;
      if(lost){ssthresh=Math.max(2,Math.floor(sent/2));cwnd=1;}
      else cwnd=cwnd<ssthresh?Math.min(ssthresh,2*cwnd):cwnd+1;
      events.push({round,sent,accepted,lost,mode,threshold:oldThreshold,next:cwnd,nextThreshold:ssthresh});
    }
    return {events};
  }
  const api={numbers,segments,retransmission,allowance,flow,congestion};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.ReliabilityLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
