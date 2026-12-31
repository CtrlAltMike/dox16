import assert from 'node:assert/strict';
import {sailResponse,sailingPass,sailWind} from '../src/lake-wind.mjs';
import {passage,slip} from '../src/passage.mjs';
import {timetable,tinuvielIndex} from '../src/lake-traffic.mjs';

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} vs ${b}`);
assert.ok(sailWind(5,slip)>sailWind(15,slip)+.2);

// A three-second puff should heel the boat first. She should still be
// gathering speed as it ends, even for a two percent change in the wind.
function puff(wind,hz){
 const advance=sailResponse();
 let peak=0,fastest=0,heelAt=0,speedAt=0;
 for(let j=1;j<=9*hz;j++){
   const t=j/hz;
   const {pressure,drive}=advance(1/hz,t<=3?wind:1,1);
   if(pressure>peak){peak=pressure;heelAt=t}
   if(drive>fastest){fastest=drive;speedAt=t}
   if(t===1)assert.ok(pressure>.8*(wind*wind-1)&&drive>0);
   if(t===4)assert.ok(pressure<peak*.15&&drive>fastest*.8);
   if(t===9)assert.ok(drive>0&&drive<fastest*.35);
 }
 assert.ok(heelAt<2&&speedAt>3&&speedAt<4);
 assert.deepEqual(advance(1/hz,wind,0),{pressure:0,drive:0});
 return {peak,fastest};
}
const slight=puff(1.02,60),strong=puff(1.32,60),slow=puff(1.32,10);
assert.ok(slight.fastest>0&&strong.fastest>slight.fastest*5);
// At 10 Hz the peak can fall between two samples.
assert.ok(Math.abs(slow.fastest-strong.fastest)<.0001);
assert.ok(Math.abs(slow.peak-strong.peak)<.004);
const pinch=sailResponse();
assert.ok(pinch(1,1.4,1,1).drive<0);
assert.deepEqual(pinch(.1,null,1),{pressure:0,drive:0});

// Confirm the actual hull advances at the reported speed, on both
// tacks, independent of engine-only travel, with no carryover at the dock.
const move=passage(),steady=passage(),tacks=new Set();
let last;
for(let j=0;j<3000;j++){
 const t=j/20;
 const s=move(.05,true,t+6),r=steady(.05,true,null);
 near(r.gustHeel,0);
 if(t<3.9){near(s.speed,r.speed);near(s.heel,0);near(s.gustHeel,0)}
 if(t>20){
   near(r.speed,2.89);
   assert.ok(Math.abs(last.distanceTo(s.position)-s.speed*.05)<.004);
   if(Math.abs(s.gustHeel)>.023){
     assert.equal(Math.sign(s.gustHeel),-s.tack);
     tacks.add(s.tack);
   }
 }
 last=s.position.clone();
}
assert.equal(tacks.size,2);
const dock=move(.05,false,6);
assert.ok(!dock.speed&&!dock.heel&&!dock.gustHeel);

// Both featured passes use actual changes in distance, without moving
// any other boat or changing the schedule for its wakes.
for(const reverse of [false,true]){
 const lake=timetable(),adjust=sailingPass();
 lake.sail(reverse);
 let prev,peak=0;
 for(let i=0;i<=820;i++){
   const dt=i?.05:0,boats=lake.advance(dt).boats,track=boats[tinuvielIndex];
   const others=structuredClone(boats.slice(0,tinuvielIndex));
   adjust(track,dt,i*.05);
   assert.deepEqual(boats.slice(0,tinuvielIndex),others);
   if(prev)near(track.x-prev.x,dt*track.v);
   assert.equal(Math.sign(track.v),reverse?-1:1);
   peak=Math.max(peak,track.pressure);
   prev=track;
 }
 assert.ok(peak>.4);
}
console.log('Verified gust heel before peak speed, slight wind changes, lulls, both tacks, redocking and both shore passes.');
