import assert from 'node:assert/strict';
import * as T from 'three';
import {wakeAge,yachtMotion,yachtAttitude} from '../src/float-motion.mjs';
import {timetable,tinuvielIndex} from '../src/lake-traffic.mjs';
import {passage,slip} from '../src/passage.mjs';

const calm={boats:[],swellAge:-1,lastContact:Infinity};
const still={roll:0,pitch:0,heave:0};
const atDock=(traffic,t=19,night=false)=>yachtMotion(slip,0,t,traffic,night);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} vs ${b}`);

// Isolate the wind at zero speed, including a lull and the night setting.
const gust=atDock(calm,3);
assert.ok(Math.abs(gust.roll)>.012&&Math.abs(gust.pitch)>.004);
assert.ok(Math.abs(atDock(calm,4).heave)>.02);
assert.deepEqual(atDock(calm,3,true),gust);
assert.deepEqual(atDock(calm),still);
assert.deepEqual(atDock(null,3),still);

for(const v of [3.32,-3.39]){
  const launch={x:slip.x,z:66,v,power:1};
  const delay=-wakeAge(launch,slip);
  assert.ok(delay>50&&delay<54);
  const pass=age=>({...calm,boats:[{...launch,x:slip.x+v*(delay+age)}]});
  assert.deepEqual(atDock(pass(-.1)),still);
  assert.deepEqual(atDock(pass(14)),still);
  const wake=pass(2.2),peak=atDock(wake);
  assert.ok(Math.abs(peak.roll)>.03&&Math.sign(peak.pitch)===Math.sign(v));
  assert.ok(Math.abs(atDock(pass(2.9)).heave)>.04);
  assert.deepEqual(atDock(wake,19,true),still);
  assert.deepEqual(atDock({...calm,boats:[{...wake.boats[0],power:0}]}),still);
  // Head-on, the same crest lifts the bow instead of rolling the hull.
  const headOn=yachtMotion(slip,Math.atan2(-Math.sqrt(8),Math.sign(v)),19,wake,false);
  near(headOn.roll,0);
  near(headOn.heave,peak.heave);
  assert.ok(headOn.pitch>.013);
  const boats=Array.from({length:tinuvielIndex},()=>({...launch,power:0}));
  boats.push(wake.boats[0]);
  assert.deepEqual(atDock({...calm,boats}),still);
}

const arrival=(315-slip.z)/2.6;
for(const event of ['swellAge','lastContact']){
  assert.deepEqual(atDock({...calm,[event]:arrival-.1}),still);
  assert.ok(Math.abs(atDock({...calm,[event]:arrival+2.2}).roll)>.02);
}

// Compare the hull and the observer with the same course and sailing heel
// through departure, turns, passing traffic and the return to the slip.
const lake=timetable(),advance=passage();
const hull=new T.Object3D(),gaze=new T.Quaternion(),base=new T.Quaternion();
let active=0;
for(let i=0;i<6000;i++){
  const {position,course,heel,gustHeel}=advance(.1,i>100&&i<5800,i/10);
  const waves=yachtMotion(position,course,i/10,lake.advance(.1),false);
  assert.ok(Math.abs(waves.heave)<.09);
  assert.ok(Math.hypot(waves.roll,waves.pitch)<.07);
  waves.roll+=gustHeel;
  yachtAttitude(hull,course,heel,waves,gaze);
  base.setFromEuler(new T.Euler(heel,-course,0,'YZX'));
  const angle=base.angleTo(hull.quaternion);
  assert.ok(angle<.15);
  near(hull.rotation.x,heel+waves.roll);
  near(gaze.angleTo(base),.56*angle);
  near(gaze.angleTo(hull.quaternion),.44*angle);
  if(angle>.01)active++;
  yachtAttitude(hull,course,heel,still,gaze);
  near(gaze.angleTo(base),0);
  near(hull.quaternion.angleTo(base),0);
}
assert.ok(active>600);
console.log('Verified Tinuviel at rest, in wind, wakes and swell, and camera balance at the dock and under sail.');
