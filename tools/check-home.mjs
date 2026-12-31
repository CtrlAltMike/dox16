// Measure actual contacts in the tour export, including objects batched by
// material. A one-millimetre tolerance allows for coordinate quantization.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {fitHome,originalCutoff} from '../src/home-fit.mjs';
import {galley} from '../src/galley.js';
import {houseDetails,fenderBodies,fenderLines,showerWalls} from '../src/house-details.js';

global.window={};
await import('../docs/scene.js');
const {mesh,lists,verts,mats}=window.compact;
const packed=gunzipSync(readFileSync('docs/'+mesh));
const coords=new Int16Array(3*verts),bytes=new Uint8Array(coords.buffer);
for(let i=0;i<6;i++)for(let j=0;j<verts;j++)bytes[6*j+i]=packed[verts*i+j];
for(let i=3;i<coords.length;i++)coords[i]+=coords[i-3];
const ps=fitHome(coords,lists);
function part(name,id,select=()=>true){
  let start=0;
  const points=[];
  for(const [,key,mat,n] of lists){
    if(name===key&&mat===id)for(let i=start;i<start+n;i++){
      const p=new T.Vector3().fromArray(ps,3*i);
      if(select(p))points.push(p);
    }
    start+=n;
  }
  assert.ok(points.length,name);
  return new T.Box3().setFromPoints(points);
}

const materials=mats.map((_,id)=>({id,side:T.DoubleSide}));
const details=houseDetails(materials);
const fittings=galley(materials);
const geometry=(group,id)=>fittings.find(m=>m.userData.group===group&&m.material.id===id).geometry;
const bounds=g=>new T.Box3().setFromBufferAttribute(g.attributes.position);
const contact=(a,b)=>assert.ok(Math.abs(a-b)<.001,`Expected contact at ${b}, got ${a}`);
for(const g of [...fittings,...details].map(m=>m.geometry).concat(showerWalls(),fenderLines(),fenderBodies())){
  for(const key of ['position','normal','incident','lightuv']){
    const attr=g.attributes[key];
    assert.equal(attr.count,g.attributes.position.count);
    assert.ok(attr.array.every(Number.isFinite),key);
  }
}
for(const group of [9,10]){
  const name='Vanity | Basin and fittings '+(group===9?'09':'10');
  const bowl=bounds(geometry(group,60)),counter=bounds(geometry(group,41));
  const items=[part(name,50),part(name,52)];
  if(group===10)for(const id of [41,52,61])items.push(part('Upper bath | Above the sink',id));
  for(const item of items){
    contact(item.min.y,counter.max.y);
    assert.ok(item.min.z>counter.min.z&&item.max.z<counter.max.z);
    assert.ok(item.min.x>counter.min.x&&item.max.x<counter.max.x);
    assert.ok(!item.intersectsBox(bowl));
    for(const other of items)if(item!==other)assert.ok(!item.intersectsBox(other));
  }
}
// The outlet inserts share the porcelain finish with the kitchen basin.
const porcelain=geometry(8,60).attributes.position;
const sink=new T.Box3();
for(let i=0;i<porcelain.count;i++)if(porcelain.getY(i)<1)sink.expandByPoint(new T.Vector3().fromBufferAttribute(porcelain,i));
const sponge=part('Kitchen | At the sink',61,p=>p.x< -7.45);
contact(sponge.min.y,.9205);
assert.ok(sponge.min.z>sink.max.z);
assert.ok(!sponge.intersectsBox(part('Kitchen | At the sink',46)));
const hob=part('Kitchen | Electric cooktop',60);
const knobs=part('Kitchen | Electric cooktop',19);
contact(knobs.min.y,hob.max.y);
// The two outside knobs are closest to the front burners.
for(const x of [-6.4647,-5.9954]){
  const distance=Math.hypot(T.MathUtils.clamp(x,knobs.min.x,knobs.max.x)-x,knobs.max.z+4.7548);
  assert.ok(distance>.1304,'Control intersects a burner');
}
assert.ok(!hob.intersectsBox(part('Kitchen | Utensils',19)));
const carpet=part('Upper floor | Carpet',17);
contact(part('Primary | Bed frame',12).min.y,carpet.max.y);
contact(part('Primary | Bedside cabinets',30).min.y,carpet.max.y);
const fenders=bounds(fenderBodies());
assert.ok(fenders.min.x>part('Tender | Inflatable tubes and rubbing strakes',56).max.x);
assert.ok(fenders.max.x<part('Float | Timber pontoons',26).min.x);

// Keep the old square jambs and loose brackets out of both the tour and bake.
for(const [,name,id] of lists){
  if(['Stairs | Handrails','Stairs | Handrail brackets','Office bedroom | Painted window jambs'].includes(name))
    assert.equal(originalCutoff(name,id),-Infinity);
}
function hits(objects,origin,direction,far){
  return new T.Raycaster(new T.Vector3(...origin),new T.Vector3(...direction).normalize(),0,far)
    .intersectObjects(objects,false);
}
// A line across the opening must pass either way. Test near the edge and
// outside the clear radius, including the former corners of the window.
for(let i=0;i<32;i++){
  const a=i*Math.PI/16;
  for(const sign of [-1,1]){
    const through=r=>hits(details,[-2.1179+r*Math.cos(a),3.707+r*Math.sin(a),-4.412-sign*.20],[0,0,sign],.4);
    assert.equal(through(.386).length,0,'Obstruction in the overlook');
    assert.ok(through(.397).length,'Gap in pine lining');
    assert.ok(through(.422).length,'Gap in round casing');
    if(i%8===4)assert.ok(through(.549).length,'Unfilled corner');
  }
}
const guard=details.find(m=>m.name.endsWith('Landing posts and spindles'));
const wood=details.find(m=>m.name.endsWith('Landing rail and caps'));
const slopes=details.find(m=>m.name.endsWith('Sloping rails'));
contact(bounds(guard.geometry).min.y,carpet.max.y);
// A cross-section just inside the post must contain the ends of both
// wooden rails. The two handrails approach the post at different depths.
for(const [rail,z] of [[wood,-6.553],[slopes,-6.47]]){
  const cross=mesh=>hits([mesh],[-4.614,3.5,z],[0,1,0],.4);
  const end=cross(rail);
  assert.ok(end.length>=2&&end[1].distance<cross(guard)[0]?.distance,'Rail misses the landing post');
}
for(let i=1;i<15;i++){
  const x=-4.657+1.916*i/15;
  const up=mesh=>hits([mesh],[x,3.7,-6.553],[0,1,0],.08)[0]?.distance;
  assert.ok(up(guard)>=up(wood),'Spindle stops short of the landing rail');
}
console.log('Verified house fittings, landing rail connections and round overlook clearance.');
