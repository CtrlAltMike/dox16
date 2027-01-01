import assert from 'node:assert/strict';
import * as T from 'three';
import {build} from 'esbuild';
import {cabinSun,vanityMirrors} from '../src/cabin-optics.mjs';
import {yachtAttitude} from '../src/float-motion.mjs';

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} vs ${b}`);
const sun=cabinSun(),hull=new T.Object3D(),ray=new T.Vector3(.26,.63,.84).normalize();
const projected=p=>p.clone().applyMatrix4(sun.view);
const sameTexel=(a,b)=>{near(a.x,b.x);near(a.y,b.y)};

// Small increments well below the old redraw threshold must move the
// light immediately. Check both tacks and both edges of the portlight.
for(const side of [-1,1]){
 const anchors=[];
 let last;
 for(let frame=-24;frame<=24;frame++){
   yachtAttitude(hull,side===1?0:Math.PI,0,{roll:frame*.0005,pitch:frame*.0001});
   assert.ok(sun.align(hull.quaternion));
   assert.ok(!sun.align(hull.quaternion));
   near(sun.direction.clone().applyQuaternion(hull.quaternion).distanceTo(ray),0);
   for(const [i,h] of [-.091,.091].entries()){
     const p=new T.Vector3(.32,1.61+h,side*(1.44-.52*h));
     const edge=projected(p);
     anchors[i]??=edge;
     sameTexel(edge,anchors[i]);
     const landing=p.clone().addScaledVector(sun.direction,(.40-p.y)/sun.direction.y);
     sameTexel(edge,projected(landing));
   }
   const receiver=projected(new T.Vector3(-.13,.4,-.2*side));
   if(last)assert.ok(Math.abs(last.y-receiver.y)>1e-5);
   last=receiver;
 }
}
for(let degrees=0;degrees<360;degrees+=2){
 yachtAttitude(hull,T.MathUtils.degToRad(degrees),.075,{roll:.03,pitch:.02});
 sun.align(hull.quaternion);
 const p=new T.Vector3(.38,1.97,.15);
 const hit=projected(p.clone().addScaledVector(sun.direction,-1.2));
 sameTexel(projected(p),hit);
 assert.ok(hit.z>projected(p).z&&Math.max(Math.abs(hit.x),Math.abs(hit.y))<1);
}

// Check the actual mirror meshes, their cropped UVs and the camera used
// to draw them. The sampled ray must reflect at the glass, not its backing.
let camera;
const assembly=new T.Mesh();
const mirrors=vanityMirrors(assembly,{
 getRenderTarget(){return null},setRenderTarget(){},
 render(_,view){view.updateMatrixWorld();camera=view}
});
for(const eye of [
 [-1.964,1.521,.882],[-3.578,.896,.58],
 [-2.018,1.452,.851],[-2.18,1.35,1.03],[-1.94,1.31,1.17],
 [-3.248,1.052,.509],[3.745,1.391,.087]
]){
 mirrors.render(...eye);
 assembly.updateMatrixWorld();
 const panels=assembly.children.filter(m=>m.visible);
 assert.equal(panels.length,eye[0]<-1.9&&eye[2]>.8?2:1);
 for(const panel of panels){
   const {position,uv}=panel.geometry.attributes;
   const normal=new T.Vector3(0,0,1).applyQuaternion(panel.quaternion);
   for(let i=0;i<position.count;i++){
     const point=panel.localToWorld(new T.Vector3().fromBufferAttribute(position,i));
     const expected=point.clone().sub(new T.Vector3(...eye)).reflect(normal).normalize();
     const sampled=new T.Vector3(2*uv.getX(i)-1,2*uv.getY(i)-1,0)
       .unproject(camera).sub(camera.position).normalize();
     near(sampled.distanceTo(expected),0);
     assert.ok(point.project(camera).z< -1,'Backing visible in the reflection');
   }
 }
}
mirrors.render(-1.604,1.42,.194);
assert.ok(assembly.children.every(panel=>!panel.visible));
console.log('Verified continuous cabin lighting on both tacks and reflected rays across all four mirrors.');

// Load the same cabin (including its shader imports) as the viewer. Cast
// from just above the counter so the mixer doesn't mask the bowl floors.
await build({entryPoints:['src/saloon.js'],bundle:true,format:'esm',loader:{'.glsl':'text'},
  outfile:'output/check-cabin.mjs'});
const {cabinGeometry}=await import('../output/check-cabin.mjs');
const cabin=new T.Mesh(cabinGeometry(),new T.MeshBasicMaterial({side:T.DoubleSide}));
// From the pillow, check that the port recess is open all the way to
// the saloon bulkhead and that the locker has a curved, solid underside.
const firstHit=(origin,direction)=>{
  const ray=new T.Raycaster(new T.Vector3(...origin),new T.Vector3(...direction),0,2);
  const [hit]=ray.intersectObject(cabin);
  assert.ok(hit,'Open cabin surface at '+origin);
  return hit;
};
const trace=(origin,direction)=>firstHit(origin,direction).point;
for(const z of [-.907,-.5855,-.246]){
  near(trace([2.65,.808,z],[-1,0,0]).x,1.9595);
  near(trace([2.65,1.21,z],[-1,0,0]).x,2.243);
}
near(trace([2.1,.81,-.5855],[0,1,0]).y,1.071);
assert.ok(trace([2.1,.81,-.907],[0,1,0]).y<1.05);
console.log('Verified port berth recess depth and curved locker opening.');

// Sample the first visible face so a buried plate or a dark rocker on
// a pale surround cannot pass just because the palette is correct.
function checkFinish(label,origin,direction,light){
  const {face}=firstHit(origin,direction);
  const rgb=new T.Color().fromBufferAttribute(cabin.geometry.attributes.color,face.a).toArray();
  assert.ok(light?Math.min(...rgb)>.75:Math.max(...rgb)<.33,label+' '+rgb);
}
checkFinish('Forward berth rocker',[2.44,.819,-.052],[-1,0,0],true);
for(const z of [.044,.082])checkFinish('Vanity rocker',[-2.92,1.093,z],[1,0,0],true);
checkFinish('Vanity outlet',[-2.92,.968,.092],[1,0,0],true);
checkFinish('Fan switch surround',[-4.53,1.03,1.144],[-1,0,0],false);
checkFinish('Aft control plate',[-4.53,1.004,-1.065],[-1,0,0],true);
checkFinish('Aft control',[-4.53,1.018,-1.043],[-1,0,0],false);
checkFinish('Covered outlet',[-1.6,.64,1.62],[-1,0,0],true);
checkFinish('Chart station outlet',[.36,1.054,1.444],[-1,0,0],true);
for(const [x,y] of [[-.288,1.044],[.63,1.045]]){
  checkFinish('Port outlet plate',[x+.028,y,-1.27],[0,0,-1],true);
  checkFinish('Port outlet slot',[x-.0064,y+(x<0?.028:.023),-1.27],[0,0,-1],false);
}
console.log('Verified ivory switches and outlets, dark slots and contrasting aft controls.');

const a=.595,c=Math.cos(a),s=Math.sin(a);
const sample=(u,v,up=false)=>{
  const p=new T.Vector3(-.945+s*u+c*v,.82,-.974+c*u-s*v);
  const ray=new T.Raycaster(p,new T.Vector3(0,up?1:-1,0),0,.25);
  const [hit]=ray.intersectObject(cabin);
  assert.ok(hit,'Open surface at '+[u,v]);
  return hit.point.y;
};
// Both bowls share one cutout. Only a slim recessed bridge of steel
// separates them, with more room on the stove side of the divider.
for(const v of [-.11,0,.11]){
  for(const u of [-.34,.34])near(sample(u,v),.816);
  near(sample(.05,v),.79);
  for(const u of [-.23,.01,.09,.25])assert.ok(sample(u,v)<.69);
}
const outlet=sample(-.10,.035,true);
assert.ok(outlet>.92&&outlet<.96);
near(sample(-.10,.035),.635);
console.log('Verified the undermount, unequal bowls, recessed divider and spray head clearance.');
