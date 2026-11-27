'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const R=require('./reliability.js');

test('ACK cumulativo e liberação contra conjunto independente de bytes para sequências pequenas',()=>{
  function visit(order,depth){
    if(order.length){
      const r=R.segments({order:order.join(' ')});const bytes=new Set();let prior=1000;
      r.events.forEach((event,i)=>{
        const start=1000+(order[i]-1)*100;for(let byte=start;byte<start+100;byte++)bytes.add(byte);
        let expected=1000;while(bytes.has(expected))expected++;
        assert.equal(event.ack,expected);assert.equal(event.newBytes,expected-prior);prior=expected;
      });
      assert.equal(r.delivered,prior-1000);assert.equal(r.unique,bytes.size);
    }
    if(depth)for(let id=1;id<=4;id++)visit([...order,id],depth-1);
  }
  visit([],5);
  assert.deepEqual(R.segments().events.map(e=>e.ack),[1000,1000,1300,1300,1400]);
  assert.equal(R.segments({order:'1 3 4'}).delivered,100);
});
test('estimador usa SRTT antigo para atualizar variação e respeita piso de 1 segundo',()=>{
  const r=R.retransmission();
  assert.deepEqual(r.estimates.map(e=>e.srtt),[100,102.5,99.6875]);
  assert.deepEqual(r.estimates.map(e=>e.variation),[50,42.5,37.5]);
  assert.ok(r.estimates.every(e=>e.rto===1000));
  assert.equal(R.retransmission({samples:'100 1900 100'}).rto,1984.375);
  assert.equal(R.retransmission({samples:'2000'}).rto,6000);
});
test('timeout necessário, prematuro, fronteira e backoff mantêm cronologia',()=>{
  const history='100 120 80';
  for(const actual of [1,500,999,1000,1001,1500,2000])for(const lost of [false,true]){
    const r=R.retransmission({samples:history,actual,lost});
    assert.equal(r.resent,lost||actual>1000);assert.equal(r.spurious,!lost&&actual>1000);
    assert.equal(r.ackTime,lost?1000+actual:actual);
    assert.equal(r.nextRto,r.resent?2000:1000);
    assert.ok(r.events.every((e,i)=>!i||e.time>=r.events[i-1].time));
    assert.ok(r.ackTime<=3000);
    if(r.resent)assert.match(r.events.at(-1).event,/Karn/);
  }
});
test('fluxo conserva bytes, não excede buffer e ACK independe de consumo',()=>{
  for(let capacity=0;capacity<=16;capacity++)for(let read=0;read<=16;read++)for(const total of [0,1,8,24,64]){
    const r=R.flow({capacity,read,total,rounds:12});let sent=0,consumed=0;
    for(const e of r.events){
      sent+=e.bytes;consumed+=e.drained;
      assert.equal(sent-consumed,e.occupied);assert.ok(e.occupied>=0&&e.occupied<=capacity);
      assert.equal(e.advertised,capacity-e.occupied);assert.equal(e.ack,1000+sent);
      assert.ok(e.bytes<=e.rwnd);assert.ok(sent<=total);
    }
    if(read===0)assert.equal(r.sent,Math.min(capacity,total));
    if(capacity===0)assert.equal(r.sent,0);
  }
  assert.deepEqual(R.flow({read:0,rounds:4}).events.map(e=>e.bytes),[8,0,0,0]);
  assert.equal(R.flow({read:2}).events[1].bytes,2);
  assert.equal(R.allowance(8,6,4),2);assert.equal(R.allowance(0,64,0),0);assert.equal(R.allowance(3,8,5),0);
});
test('congestionamento: limiar, crescimento aditivo, timeout e conservação por rodada',()=>{
  const r=R.congestion();assert.deepEqual(r.events.slice(0,4).map(e=>e.sent),[1,2,4,8]);
  assert.deepEqual([r.events[3].accepted,r.events[3].lost,r.events[3].next,r.events[3].nextThreshold],[6,2,1,4]);
  assert.deepEqual(R.congestion({threshold:2,capacity:32,rounds:5}).events.map(e=>e.sent),[1,2,3,4,5]);
  for(let capacity=1;capacity<=32;capacity++)for(const threshold of [2,8,32]){
    const {events}=R.congestion({capacity,threshold,rounds:16});
    events.forEach((e,i)=>{
      assert.equal(e.sent,e.accepted+e.lost);assert.ok(e.accepted<=capacity);
      if(e.lost){assert.equal(e.next,1);assert.equal(e.nextThreshold,Math.max(2,Math.floor(e.sent/2)));}
      if(i)assert.equal(e.sent,events[i-1].next);
      assert.ok(e.sent>=1);
    });
  }
});
test('entradas inválidas não chegam aos modelos TCP',()=>{
  for(const order of ['','0','5','1 bad','1 -2','1.5'])assert.throws(()=>R.segments({order}));
  assert.throws(()=>R.retransmission({samples:'100',actual:2001}));assert.throws(()=>R.flow({read:-1}));
  assert.throws(()=>R.congestion({capacity:0}));assert.throws(()=>R.allowance(1,2,-1));
});
