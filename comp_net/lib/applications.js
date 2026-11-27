(function(root){
  'use strict';
  const Core=typeof module!=='undefined'&&module.exports?require('./reliability.js'):root.ReliabilityLab;
  function int(n,min,max,label){if(!Number.isInteger(n)||n<min||n>max)throw new RangeError(label);}
  function bool(v){if(typeof v!=='boolean')throw new TypeError('Use controles booleanos.');}
  function http({rtt=40,dns=30,processing=20,bytes=100000,mbps=10,cached=false,reuse=false,tls=true,status='200'}={}){
    int(rtt,1,500,'RTT: 1–500 ms.');int(dns,0,1000,'DNS: 0–1000 ms.');int(processing,0,2000,'Processamento: 0–2000 ms.');
    int(bytes,0,1000000,'Corpo: 0–1000000 bytes.');int(mbps,1,1000,'Banda: 1–1000 Mbit/s.');
    [cached,reuse,tls].forEach(bool);
    const labels={'200':'200 OK','404':'404 Not Found','503':'503 Service Unavailable'};
    if(!Object.hasOwn(labels,status))throw new RangeError('Status HTTP inválido.');
    let time=0;const events=[];
    function add(stage,duration,detail){const start=time;time+=duration;events.push({stage,start,end:time,duration,detail});}
    add('DNS',reuse||cached?0:dns,reuse?'conexão já existente; sem nova resolução':cached?'IP no cache DNS':'nome aula.example → IP');
    add('TCP',reuse?0:rtt,reuse?'conexão compatível reutilizada':'handshake modelado em 1 RTT');
    add('TLS',tls&&!reuse?rtt:0,tls?(reuse?'sessão já estabelecida':'TLS 1.3 completo, custo ideal de 1 RTT'):'HTTP sem TLS');
    add('Requisição e primeiro byte',rtt+processing,'GET /amostra → '+labels[status]+'; RTT + processamento');
    const firstByte=time;
    add('Corpo da resposta',bytes*8/(mbps*1000),bytes+' bytes; banda efetiva constante');
    return {events,firstByte,total:time,status:labels[status]};
  }
  function dns({times='0 20 60 61',ttl=60,negative=30,initial='answer',change=false,recursiveDown=false}={}){
    const queries=Core.numbers(times,0,3600,12,'Use até 12 instantes inteiros de 0 a 3600 s.');
    if(queries.some((t,i)=>i>0&&t<queries[i-1]))throw new RangeError('Instantes devem estar em ordem não decrescente.');
    int(ttl,0,300,'TTL positivo: 0–300 s.');int(negative,0,300,'SOA.MINIMUM: 0–300 s.');[change,recursiveDown].forEach(bool);
    if(!['answer','nxdomain','nodata','servfail','timeout'].includes(initial))throw new RangeError('Resposta inicial inválida.');
    let cache=null;const events=[];
    for(const time of queries){
      if(recursiveDown){events.push({time,stage:'Stub → recursor',result:'Timeout: resolvedor recursivo indisponível',remaining:0});continue;}
      if(cache&&time<cache.expires){events.push({time,stage:'Cache do recursor',result:cache.result,remaining:cache.expires-time});continue;}
      cache=null;
      events.push({time,stage:'Recursor → raiz → TLD → autoridade',result:'consulta aula.example / A / IN',remaining:0});
      const kind=change&&time>=30?'answer':initial;
      const result=kind==='answer'?(change&&time>=30?'192.0.2.21':'192.0.2.20'):kind==='nxdomain'?'NXDOMAIN: nome não existe':kind==='nodata'?'NOERROR sem registro A (NODATA)':kind==='servfail'?'SERVFAIL: falha de resolução':'Timeout na consulta à autoridade';
      const lifetime=kind==='answer'?ttl:['nxdomain','nodata'].includes(kind)?Math.min(120,negative):5;
      if(lifetime>0)cache={result,expires:time+lifetime};
      events.push({time,stage:kind==='timeout'?'Sem resposta autoritativa':'Resposta ao recursor',result,remaining:lifetime});
    }
    return {events};
  }
  const api={http,dns};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.ApplicationsLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
