'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const M = require('./processes.js');

test('fork keeps private values while inherited open object shares offset; thread shares both', () => {
  for (let n=0;n<=8;n++) {
    const fork=M.resources({mode:'fork',writes:n}),thread=M.resources({mode:'thread',writes:n});
    assert.equal(fork.parent,7);assert.equal(fork.child,7+n);assert.equal(fork.offset,n);
    assert.equal(thread.parent,7+n);assert.equal(thread.child,7+n);assert.equal(thread.offset,n);
  }
  assert.match(M.resources({mode:'fork',writes:0}).rows[0].join(' '),/offset=0/);
});
test('state machine rejects double CPU ownership and wrong wake without mutation', () => {
  assert.deepEqual(M.states({events:'run:A,run:B,wake:B'}).state,{A:'executando',B:'pronto'});
  assert.deepEqual(M.states({events:'run:B,io:B,run:A,wake:B,preempt:A'}).state,{A:'pronto',B:'pronto'});
  assert.deepEqual(M.states({events:'run:A,exit:A,run:A'}).state,{A:'terminado',B:'pronto'});
  assert.throws(()=>M.states({events:'run:C'}));
});
test('mode, controlled entry and descriptor validation are different gates', () => {
  assert.match(M.syscall({mode:'user',op:'privileged',valid:true}).result,/proteção/);
  assert.match(M.syscall({mode:'kernel',op:'privileged',valid:false}).result,/executada/);
  assert.match(M.syscall({mode:'user',op:'read',valid:false}).result,/inválido/);
  assert.match(M.syscall({mode:'user',op:'function',valid:false}).result,/função/);
});
test('FCFS arrival order, idle gaps and hand-calculated wait/return', () => {
  const r=M.schedule({tasks:'4:2,0:1,4:1'});
  assert.equal(r.time,7);assert.equal(r.metrics.A.wait,0);assert.equal(r.metrics.C.wait,2);
  assert.equal(r.metrics.B.finish,1);assert.equal(r.metrics.A.finish,6);assert.equal(r.metrics.C.finish,7);
});
test('Round Robin preserves each burst, no overlap and metric identities in 1200 scenarios', () => {
  let count=0;
  for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let q=1;q<=4;q++)for(let c=0;c<=2;c++)for(let arrival=0;arrival<=3;arrival++) {
    const r=M.schedule({tasks:`0:${a},${arrival}:${b}`,quantum:q,cost:c},true),use={A:0,B:0};let end=0;
    for(const row of r.rows){if(!/^(CPU |Despacho |CPU ociosa)/.test(row[0]))continue;const [start,stop]=row[1].split('→').map(Number);assert.ok(start>=end);assert.ok(stop>=start);end=stop;if(/^CPU [AB]$/.test(row[0])){const id=row[0].slice(-1);use[id]+=stop-start;assert.ok(stop-start<=q);assert.ok(start>=(id==='A'?0:arrival));}}
    assert.deepEqual(use,{A:a,B:b});assert.equal(r.useful,a+b);assert.equal(end,r.time);
    for(const [id,burst,t]of [['A',a,0],['B',b,arrival]]){assert.equal(r.metrics[id].turnaround,r.metrics[id].finish-t);assert.equal(r.metrics[id].wait,r.metrics[id].turnaround-burst);assert.ok(r.metrics[id].wait>=r.metrics[id].response);}
    count++;
  }
  assert.equal(count,1200);
});
test('RR boundary arrivals precede requeued task and one worker still pays each dispatch', () => {
  const r=M.schedule({tasks:'0:5,1:2,2:1',quantum:2,cost:0},true);
  assert.deepEqual(r.rows.filter(x=>/^CPU [ABC]$/.test(x[0])).map(x=>x[0]),['CPU A','CPU B','CPU C','CPU A','CPU A']);
  const solo=M.schedule({tasks:'0:5',quantum:2,cost:1},true);assert.equal(solo.time,8);assert.equal(solo.dispatches,3);
});
test('pipe pending write completes after space; empty read receives directly; no silent discard', () => {
  const r=M.pipe({capacity:1,events:'W1,W2,R'});assert.deepEqual(r.buffer,[2]);assert.equal(r.writer,null);
  const b=M.pipe({capacity:1,events:'W1,W2,W3'});assert.deepEqual(b.buffer,[1]);assert.equal(b.writer,2);
  const direct=M.pipe({capacity:1,events:'R,W7'});assert.deepEqual(direct.buffer,[]);assert.equal(direct.reader,false);
  assert.equal(M.pipe({capacity:1,events:'R,R'}).reader,true);
});
test('domain contracts reject invalid input instead of coercing into executions', () => {
  for(const bad of ['1,,2','NaN','1.5','65'])assert.throws(()=>M.list(bad));
  assert.throws(()=>M.resources({mode:'fork',writes:-1}));
  assert.throws(()=>M.schedule({tasks:'0:0'}));assert.throws(()=>M.schedule({tasks:'0:1',quantum:0,cost:0},true));
  assert.throws(()=>M.pipe({capacity:0,events:'W1'}));
});
