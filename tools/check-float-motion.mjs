import assert from 'node:assert/strict';
import * as T from 'three';
import {dockTethers,floatMotion,wakeAge} from '../src/float-motion.mjs';
import {timetable} from '../src/lake-traffic.mjs';

const home=new T.Vector3(-4.34,-.5212,-4.17),pier=new T.Vector3(1.58,-.5212,-5.13);
const f=floatMotion(),still=new T.Matrix4(),camera=new T.PerspectiveCamera(55,1,.025,800);
const calm={boats:[],swellAge:-1,lastContact:Infinity};
const atRest=m=>assert.ok(m.equals(still));
const near=(a,b)=>assert.ok(a.distanceTo(b)<1e-6);
const tilt=m=>new T.Quaternion().setFromRotationMatrix(m).angleTo(new T.Quaternion());

// Isolate each source at a quiet point in the wind cycle.
for(const v of [3.32,-3.39]){
  const boat={x:home.x,z:66,v,power:1};
  const delay=-wakeAge(boat,home);
  assert.ok(delay>54&&delay<60);
  const pass=t=>f.update(0,{...calm,boats:[{...boat,x:home.x+v*t}]},false);
  pass(0);atRest(f.houseToLake);atRest(f.dockToLake);
  const dockDelay=-wakeAge(boat,pier);
  pass(dockDelay);assert.equal(f.wash.wake,0);
  pass(dockDelay+3);assert.ok(f.wash.wake>.95);
  pass(delay-.1);atRest(f.houseToLake);
  pass(delay+3);
  assert.ok(tilt(f.houseToLake)>.001);
  assert.ok(!f.dockToLake.equals(f.houseToLake));
  pass(delay+20);atRest(f.houseToLake);atRest(f.dockToLake);
  assert.equal(f.wash.wake,0);
}
f.update(0,{...calm,swellAge:119},false);atRest(f.houseToLake);
f.update(0,{...calm,lastContact:126},false);assert.ok(tilt(f.houseToLake)>.001);
assert.ok(f.wash.wake>.5);

// Walking coordinates stay immutable and the two view matrices agree on
// the same physical eye, including on both sides of the short bridge.
f.update(6,calm,true);
assert.ok(f.wash.wind>0&&f.wash.wake===0);
assert.ok(f.moving);
assert.ok(tilt(f.dockToLake)>tilt(f.houseToLake)&&tilt(f.houseToLake)>0);
const deck=new T.BufferGeometry();
deck.setAttribute('position',new T.Float32BufferAttribute([-.26,0,-5.13,.34,0,-5.13,.68,0,-5.13],3));
assert.equal(dockTethers(deck,13,'Dock | Piles',19),false);
assert.ok(dockTethers(deck,13,'Dock | Approach bridge',26));
const weights=deck.attributes.tether;
assert.equal(weights.getY(0),1);assert.equal(weights.getY(2),0);
assert.ok(weights.getY(1)>.4&&weights.getY(1)<.6);
// Each fender and the bottom of its cord move together. The deck eye
// stays rigidly attached to the house all the way through a wake.
const cord=new T.BufferGeometry();
cord.setAttribute('position',new T.Float32BufferAttribute([-8.997,-.098,-.686,-8.84,.026,-.686],3));
for(const [mat,end] of [[19,.5],[56,1]]){
  assert.ok(dockTethers(cord,20,'Tender | Painter and spring line',mat));
  assert.ok(Math.abs(cord.attributes.tether.getY(0)-.5)<.002);
  assert.ok(Math.abs(cord.attributes.tether.getY(1)-end)<.002);
}
for(const [x,z,frame] of [[-4,-4,f.houseToLake],[1.58,-6,f.dockToLake],[1.58,-84,still]]){
  camera.position.set(x,1.46,z);
  const original=camera.position.clone();
  f.views(camera,false,false);
  near(camera.position,original);
  near(f.lakeView.position,original.applyMatrix4(frame));
  near(f.roomView.position.clone().applyMatrix4(f.houseToLake),f.lakeView.position);
}
camera.position.set(-19,1,14);
f.views(camera,true,false);
near(f.lakeView.position,camera.position);
assert.ok(f.update(6,null));atRest(f.houseToLake);atRest(f.dockToLake);
assert.deepEqual(f.wash,{wind:0,wake:0});
assert.ok(!f.moving);
assert.equal(f.update(7,null),false);

const lake=timetable();
let quiet=0,homeMax=0,dockMax=0;
for(let i=0;i<12000;i++){
  if(!f.update(i/10,lake.advance(.1),false))quiet++;
  homeMax=Math.max(homeMax,tilt(f.houseToLake));
  dockMax=Math.max(dockMax,tilt(f.dockToLake));
  for(const [p,frame] of [[home,f.houseToLake],[pier,f.dockToLake]]){
    assert.ok(p.clone().applyMatrix4(frame).distanceTo(p)<.05);
  }
}
assert.ok(quiet>4000&&quiet<9500);
assert.ok(homeMax<.007&&dockMax<.014&&dockMax>homeMax);
console.log('Verified wind lulls, wake delays, independent dock motion, bridge, balanced views and return to rest.');
