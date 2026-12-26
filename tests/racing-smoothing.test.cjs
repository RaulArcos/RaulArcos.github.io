'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../racing-core.js');
const peer = (sequence,x,angle=0,driving=true) => ({sequence,x,y:100,angle,driving});

test('buffered peer motion advances continuously between200ms snapshots',()=>{
  const view=Core.createPeerInterpolator();
  for(let t=0;t<=600;t+=200)view.push(peer(t/200+1,100+t/10),t);
  assert.equal(view.sample(600).x,125); //350ms playout delay: render the250ms point
  assert.equal(view.sample(650).x,130);
  assert.equal(view.sample(700).x,135);
  assert.equal(view.sample(750).x,140);
});

test('peer rendering is time-based, not dependent on frame rate',()=>{
  const make=()=>{const v=Core.createPeerInterpolator();for(let t=0;t<=1000;t+=200)v.push(peer(t/200+1,100+t/10),t);return v;};
  const slow=make(),fast=make();
  for(let t=0;t<800;t+=1000/30)slow.sample(t);
  for(let t=0;t<800;t+=1000/144)fast.sample(t);
  assert.deepEqual(slow.sample(800),fast.sample(800));
  assert.equal(slow.sample(800).x,145);
});

test('angles take the short arc and brief jitter uses bounded prediction, never indefinite coasting',()=>{
  const view=Core.createPeerInterpolator();
  view.push(peer(1,100,Math.PI-0.1),0);view.push(peer(2,120,-Math.PI+0.1),200);
  assert.ok(Math.abs(Math.abs(view.sample(450).angle)-Math.PI)<1e-8);
  assert.equal(view.sample(600).x,125); // render250ms,50ms beyond latest snapshot
  assert.equal(view.sample(1000).x,132); // at most120ms of prediction at100units/s
  assert.equal(view.sample(100000).x,132);
});

test('paused peers hold their final pose; duplicates, stale and invalid frames do not shift the timeline',()=>{
  const view=Core.createPeerInterpolator();
  view.push(peer(1,100),0);view.push(peer(2,120,0,false),200);
  view.push(peer(2,999),300);view.push(peer(1,700),400);view.push(peer(3,NaN),450);
  assert.equal(view.sample(1000).x,120);
  assert.equal(view.sample(2000).x,120);
});

test('long gaps and large teleports reset the visual buffer; predicting stays inside world bounds',()=>{
  const view=Core.createPeerInterpolator();
  assert.equal(view.sample(0),null);
  view.push(peer(1,100),0);view.push(peer(2,800),200);
  assert.equal(view.sample(250).x,800,'do not draw a fast sweep across the whole track');
  view.push(peer(3,810),2000);assert.equal(view.sample(2100).x,810);
  const edge=Core.createPeerInterpolator();edge.push(peer(1,880),0);edge.push(peer(2,900),200);
  assert.equal(edge.sample(1000).x,900);
});

test('visual sampling never publishes or changes the raw peer coordinates',()=>{
  const state=Object.freeze(peer(1,100));const view=Core.createPeerInterpolator();view.push(state,0);
  for(let frame=0;frame<10000;frame++)view.sample(frame*16);
  assert.deepEqual(state,peer(1,100));
  // A capped history still interpolates the most recent samples after a long race.
  for(let t=200,sequence=2;sequence<1000;t+=200,sequence++)view.push(peer(sequence,100+(sequence%2)*10),t);
  assert.ok(Number.isFinite(view.sample(199600).x));
});

test('sender-clock snapshots replay at a steady speed despite uneven arrival and unrelated clocks',()=>{
  const view=Core.createPeerInterpolator(),base=1.8e12,late=[30,190,60,210,20,170,90,200];
  const arrivals=Array.from({length:40},(_,i)=>({at:i*200+late[i%late.length],state:peer(base+i*200,100+i*20)}));
  let next=0,last=null;
  for(let t=0;t<7800;t+=1000/60){
    while(next<arrivals.length&&arrivals[next].at<=t)view.push(arrivals[next++].state,t);
    const shown=view.sample(t);
    if(shown&&t>1500){const speed=(shown.x-last)*60;assert.ok(speed>85&&speed<115,`steady speed at ${t}: ${speed}`);}
    last=shown&&shown.x;
  }
});

test('corners are drawn as curves and a new snapshot does not bend the segment on screen',()=>{
  const view=Core.createPeerInterpolator(),R=100,at=i=>({sequence:i+1,x:300+R*Math.cos(i*0.3),y:300+R*Math.sin(i*0.3),angle:0,driving:true});
  for(let i=0;i<5;i++)view.push(at(i),i*200);
  const mid=view.sample(850); // halfway between snapshots 2 and 3
  assert.ok(Math.abs(Math.hypot(mid.x-300,mid.y-300)-R)<0.1,'a straight segment would cut the corner by over 1 unit');
  const before=view.sample(1100);view.push({...at(5),x:320,y:320},1100);
  assert.deepEqual(view.sample(1100),before);
});
