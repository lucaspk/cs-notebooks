(function (root) {
  'use strict';
  const Routing = typeof module !== 'undefined' && module.exports ? require('./routing.js') : root.RoutingLab;
  function integer(n, min, max, label) {
    if (!Number.isInteger(n) || n < min || n > max) throw new RangeError(label);
    return n;
  }
  function boolean(value, label) {
    if (typeof value !== 'boolean') throw new TypeError(label + ' deve ser booleano.');
  }
  function icmp({ ttl = 3, route = true, echo = true, feedback = true, returnPath = true } = {}) {
    for (const [key, value] of Object.entries({route, echo, feedback, returnPath})) boolean(value, key);
    const forward = Routing.packetPath({ttl, route});
    let generated = null;
    if (forward.status === 'TTL expirado em R1') generated = {node:'R1', type:11, code:0, label:'Tempo excedido em trânsito'};
    else if (forward.status === 'TTL expirado em R2') generated = {node:'R2', type:11, code:0, label:'Tempo excedido em trânsito'};
    else if (forward.status === 'Sem rota em R1') generated = {node:'R1', type:3, code:0, label:'Rede inalcançável'};
    else if (echo) generated = {node:'B', type:0, code:0, label:'Echo Reply'};
    const received = generated && feedback && returnPath ? generated : null;
    return {forward:forward.status, generated, received,
      observation: received ? received.label + ' de ' + received.node : 'Timeout: nenhuma resposta ICMP recebida',
      delivered:forward.status === 'Entregue a B'};
  }
  const sockets = [
    {ip:'192.0.2.20', port:9000, app:'Telemetria A'},
    {ip:'192.0.2.20', port:9001, app:'Métricas A'},
    {ip:'192.0.2.21', port:9000, app:'Telemetria B'}
  ];
  function udp({destination='192.0.2.20', port=9000, order='normal', lost=0} = {}) {
    Routing.ip(destination); integer(port,1,65535,'Porta deve ser inteira entre 1 e 65535.');
    integer(lost,0,3,'Escolha 0 (sem perda) ou datagrama 1–3.');
    const schedules={normal:[1,2,3], reverse:[3,2,1], duplicate:[2,1,2,3]};
    if (!Object.hasOwn(schedules,order)) throw new RangeError('Ordem de entrega inválida.');
    const found=sockets.find(s=>s.ip===destination&&s.port===port);
    const receiver=found ? {...found} : null;
    const arrivals=schedules[order].filter(id=>id!==lost);
    const deliveries=receiver ? arrivals.map(id=>({id, payload:'amostra-'+id, app:receiver.app})) : [];
    return {source:'10.0.0.10:40000', destination:destination+':'+port, receiver, arrivals, deliveries, lost,
      sockets:sockets.map(s=>({...s}))};
  }
  function tcp({loss='none', retry=false, listening=true, close=false} = {}) {
    if (!['none','syn','synack','ack'].includes(loss)) throw new RangeError('Perda de handshake inválida.');
    for(const [key,value] of Object.entries({retry,listening,close})) boolean(value,key);
    let client='CLOSED', server=listening?'LISTEN':'CLOSED';
    const events=[];
    const add=(event,segment='—')=>events.push({event,segment,client,server});
    add('Estado inicial');
    client='SYN-SENT'; add('Cliente envia SYN','C → S: SYN seq=100');
    if(loss==='syn') {
      add('SYN perdido antes do servidor');
      if(!retry) return finish();
      add('Timeout didático; cliente retransmite o mesmo SYN','C → S: SYN seq=100');
    }
    if(!listening) {
      client='CLOSED'; add('Servidor sem listener responde RST; cliente encerra tentativa','S → C: RST,ACK ack=101');
      return finish();
    }
    server='SYN-RECEIVED'; add('Servidor recebe SYN e envia SYN+ACK','S → C: SYN,ACK seq=500 ack=101');
    if(loss==='synack') {
      add('SYN+ACK perdido antes do cliente');
      if(!retry) return finish();
      add('Timeout didático; servidor retransmite SYN+ACK','S → C: SYN,ACK seq=500 ack=101');
    }
    client='ESTABLISHED'; add('Cliente recebe SYN+ACK e envia ACK','C → S: ACK seq=101 ack=501');
    if(loss==='ack') {
      add('ACK final perdido antes do servidor');
      if(!retry) return finish();
      add('Timeout didático; servidor retransmite SYN+ACK','S → C: SYN,ACK seq=500 ack=101');
      add('Cliente já estabelecido responde novamente com ACK','C → S: ACK seq=101 ack=501');
    }
    server='ESTABLISHED'; add('Servidor recebe ACK; ambos estabelecidos');
    if(close) {
      client='FIN-WAIT-1'; add('Cliente inicia fechamento de sua direção','C → S: FIN,ACK seq=101 ack=501');
      server='CLOSE-WAIT'; add('Servidor recebe FIN e confirma; ainda pode enviar dados','S → C: ACK seq=501 ack=102');
      client='FIN-WAIT-2'; add('Cliente recebe ACK de seu FIN');
      server='LAST-ACK'; add('Aplicação servidora fecha sua direção','S → C: FIN,ACK seq=501 ack=102');
      client='TIME-WAIT'; add('Cliente recebe FIN e confirma','C → S: ACK seq=102 ack=502');
      server='CLOSED'; add('Servidor recebe ACK final');
      client='CLOSED'; add('Espera didática de 2×MSL concluída; cliente fecha');
    }
    return finish();
    function finish() { return {events,client,server,established:client==='ESTABLISHED'&&server==='ESTABLISHED',closed:client==='CLOSED'&&server==='CLOSED'}; }
  }
  const api={icmp,udp,tcp};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  root.TransportLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
