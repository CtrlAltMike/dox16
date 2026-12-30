import assert from 'node:assert/strict';
import {planStride,stepHeight,walkingPlace} from '../src/walk.mjs';

function walk(x,z,level,yaw,pitch=0){
 const a=yaw*Math.PI/180,p=pitch*Math.PI/180;
 const path=planStride(x,z,level,4.78,Math.sin(a)*Math.cos(p),Math.cos(a)*Math.cos(p),Math.sin(p));
 assert.ok(path&&path.distance>=0&&path.distance<=6.6);
 // Check the route between the start and end, including intermediate
 // heights on the risers. This is independent of rendering frame rate.
 let h=level;
 for(let i=1;i<=200;i++){
   const d=path.distance*i/200;
   h=stepHeight(x+path.ax*d,z+path.az*d,h);
   assert.notEqual(h,null);
 }
 assert.ok(Math.abs(h-path.level)<.0001);
 return [x+path.ax*path.distance,z+path.az*path.distance,path.level,path.face*180/Math.PI];
}
const table=walk(8.57,10.76,0,171,-10);
assert.ok(table[1]>=6.26&&table[1]<6.45);
const dock=walk(-3.36,24.96,0,152,-9);
assert.ok(dock[0]<-3.7&&dock[1]<21);
assert.ok(walk(23.12,10.64,9.1,180)[1]>=5.62);
const near=walk(16.94,9.74,0,0,-60),far=walk(16.94,9.74,0,0);
assert.ok(Math.abs(near[1]-9.74-4.78/Math.sqrt(3))<.01);
assert.ok(far[1]>16);
for(const [z,start,target] of [[16.32,0,9.1],[19.45,9.1,0]]){
 const landing=walk(16.94,z,start,-90);
 assert.equal(landing[2],4.55);
 assert.equal(walkingPlace(...landing),'Stair landing');
 const corner=walk(...landing);
 assert.equal(corner[3],90);
 const end=walk(...corner);
 assert.equal(end[2],target);
 assert.ok(end[0]>16);
}
assert.equal(stepHeight(13,16.32,9.1),null);
assert.equal(stepHeight(13,19.45,0),null);
assert.equal(walkingPlace(...walk(21.17,17.1,9.1,180)),'Terrace');
assert.equal(walkingPlace(...walk(2.99,17.75,0,180)),'Front door');
assert.equal(planStride(16,16,0,4.78,0,0,1),null);
console.log('Verified tap distances, dock clearance, coffee table, deck edges, front door and both flights in both directions.');
