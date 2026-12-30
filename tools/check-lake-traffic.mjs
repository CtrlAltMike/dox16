import assert from 'node:assert/strict';
import {berth,buoys,castOff,contact,flight,kenmore,signal,tieUp,timetable,tinuvielIndex,vessels} from '../src/lake-traffic.mjs';

assert.equal(buoys.length,5);
assert.ok(Math.abs(buoys[0].x-113.25)<.02);
assert.ok(Math.abs(buoys[4].z-321.04)<.02);
for(let i=1;i<5;i++){
 const a=buoys[i-1],b=buoys[i];
 assert.ok(Math.abs(Math.hypot(b.x-a.x,b.z-a.z)-750*.3048)<.5);
}

assert.equal(signal(-.1).clicks,4);
assert.equal(signal(-.1).yellow,false);
assert.equal(signal(0).clicks,5);
assert.equal(signal(0).yellow,true);
assert.equal(signal(59.999).yellow,true);
assert.equal(signal(60).yellow,false);
assert.equal(signal(61).flash,0);
assert.equal(signal(64).flash,1);
for(let i=0;i<60;i++){
 assert.equal(signal(i).flash,1);
 assert.equal(signal(i+.65).flash,0);
}
const moored=flight(tieUp,false);
assert.deepEqual(moored,flight(castOff,true));
assert.deepEqual([moored.x,moored.z,moored.height,moored.speed,moored.yaw],
                 [berth.x,berth.z,0,0,Math.PI/2]);
for(const departing of [true,false]){
 const before=flight(contact-3,departing),after=flight(contact+3,departing);
 assert.equal(before.height===0,departing);
 assert.equal(after.height>0,departing);
 assert.equal(after.speed>before.speed,departing);
 assert.ok(flight(contact,departing).foam>.1);
 for(let t=departing?castOff:-32;t<= (departing?82:tieUp);t+=.25){
   const p=flight(t,departing);
   if(!p.height){
     const q=flight(t+.25,departing);
     assert.equal(p.visibility,1);
     assert.ok(Math.hypot(q.x-p.x,q.z-p.z)<.25*(p.speed+.5));
     assert.ok(Math.cos(q.yaw-p.yaw)>.99);
     if(p.z>=kenmore.z-33)assert.ok(kenmore.x-p.x>=3.32);
   }
   if(!p.visibility||p.height>5)continue;
   for(const b of buoys)assert.ok(Math.hypot(p.x-b.x,p.z-b.z)>30);
   assert.ok(p.z>260);
 }
}

// Track the leading crest at the outer edge of the houseboat. A change
// of view or a replay of a flight must not reset any of the hull tracks.
const clock=timetable();
assert.equal(vessels(0).length,4);
for(const [i,boat] of vessels(0).entries()){
 const pass=(-4.17-boat.x)/boat.v;
 const delay=(boat.z*Math.sqrt(8)-3)/Math.abs(boat.v);
 assert.ok(delay>50&&delay<195);
 const arrival=vessels(pass+delay)[i];
 const distance=(arrival.x+4.17)*Math.sign(boat.v);
 assert.ok(Math.abs((distance+3)/Math.sqrt(8)-boat.z)<1e-6);
 assert.ok(distance<690);
}
// Patrol 2, Patrol 9 and Fairview share one lane and change offstage.
assert.deepEqual([0,550,1100,1650].map(t=>vessels(t)[0].unit),[2,9,0,2]);
for(const lead of [0,241]){
 const lake=timetable(lead);
 for(const unit of [2,9,2]){
   const before=lake.advance(3.7);
   lake.patrol(unit);
   const after=lake.advance(0);
   assert.deepEqual(after.plane,before.plane);
   assert.deepEqual(after.boats.slice(1),before.boats.slice(1));
   const boat=lake.advance(15).boats[0];
   assert.equal(boat.unit,unit);
   assert.equal(Math.sign(boat.v),unit===9?-1:1);
   assert.ok(Math.abs(boat.x+4.17)<1e-6&&boat.visibility===1);
   const delay=(boat.z*Math.sqrt(8)-3)/Math.abs(boat.v);
   assert.ok(delay>54&&delay<56);
   const wake=lake.advance(delay).boats[0];
   assert.ok(Math.abs((Math.abs(wake.x+4.17)+3)/Math.sqrt(8)-boat.z)<1e-6);
 }
}
// A requested pass swaps only Tinuviel's course. Check both directions
// on the regular clock and with a clear sightline on direct entry.
for(const lead of [0,241]){
 const lake=timetable(lead);
 for(const reverse of [false,true,false]){
   const before=lake.advance(9.6);
   lake.sail(reverse);
   const after=lake.advance(0);
   assert.deepEqual(before.plane,after.plane);
   assert.deepEqual(before.boats.slice(0,3),after.boats.slice(0,3));
   const boat=after.boats[tinuvielIndex];
   assert.equal(boat.v,reverse?-2.32:2.32);
   const abeam=lake.advance((-4.17-boat.x)/boat.v).boats[tinuvielIndex];
   assert.ok(Math.abs(abeam.x+4.17)<1e-6&&abeam.visibility===1);
   const wake=lake.advance((boat.z*Math.sqrt(8)-3)/Math.abs(boat.v)).boats[tinuvielIndex];
   assert.ok(Math.abs((Math.abs(wake.x+4.17)+3)/Math.sqrt(8)-boat.z)<1e-6);
 }
}
const first=vessels(0)[tinuvielIndex];
assert.equal(vessels(785)[tinuvielIndex].v,-first.v);
assert.equal(vessels(1570)[tinuvielIndex].v,first.v);
const state=clock.advance(32);
clock.cue(true);
assert.deepEqual(clock.advance(0).boats,state.boats);
assert.deepEqual(clock.advance(0).plane,moored);
assert.ok(clock.advance(12,true).cut);
assert.ok(clock.advance(1.21,true).lights.yellow);
assert.ok(clock.advance(22).plane.height>0);
assert.ok(!clock.advance(38).lights.yellow);
clock.cue(false);
assert.ok(clock.advance(41.25,true).cut);
const arrival=clock.advance(16,true);
assert.deepEqual(arrival.plane,moored);
assert.ok(arrival.lights.yellow&&arrival.swellAge>34&&arrival.swellAge<35);
assert.ok(!clock.advance(4).lights.yellow);
const traffic=timetable();
let arrivals=0,takeoffs=0,turnarounds=0,last;
for(let i=0;i<3600;i++){
 const f=traffic.advance(.5);
 assert.ok(!f.cut);
 if(last&&!last.departure&&f.departure){
   assert.deepEqual(last.plane,moored);
   assert.deepEqual(f.plane,moored);
   turnarounds++;
 }
 last=f;
 if(f.time===contact){
   assert.ok(f.lights.yellow);
   if(f.departure)takeoffs++;else arrivals++;
 }
}
assert.ok(arrivals>=2&&takeoffs>=2&&turnarounds>=2);
console.log('Verified Kenmore turnarounds, both flight replays, lights, clearances, wake arrivals, patrol rotation and both Tinuviel passes.');
