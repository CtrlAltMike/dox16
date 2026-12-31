// Test the real export. Both deck edges and the fixture batches vary by house.
import assert from 'node:assert/strict';
import * as T from 'three';
import {houseDetails} from '../src/house-details.js';
import {lists,ps,packed,part} from './house-geometry.mjs';
import {removeCoincidentFaces} from '../src/home-fit.mjs';
import {berths,removeBlockBoats} from '../src/eastlake-berths.mjs';
import {dockTethers} from '../src/float-motion.mjs';

const {verts,indices}=window.compact;
const ids=new Uint32Array(indices),bytes=new Uint8Array(ids.buffer);
for(let i=0;i<4;i++)for(let j=0;j<indices;j++)bytes[4*j+i]=packed[20*verts+indices*i+j];
for(let i=1;i<indices;i++)ids[i]+=ids[i-1];

const kayaks='Waterfront | Stacked kayaks',cleats='Deck | Mooring cleats';
assert.ok(part(kayaks,115).max.y+.1<part(kayaks,121).min.y);
assert.ok(part(cleats,29,p=>p.x< -8&&p.z< -3&&p.z> -5).min.z> -4.20);
assert.ok(part(cleats,29,p=>p.z< -6).max.z<part(kayaks,115).min.z);
const side={side:T.DoubleSide};
const pads=houseDetails(window.compact.mats.map(()=>side)).find(m=>m.name.endsWith('Padded saddles'));
const dock=part('Dock | Weathered planking',26).max.y;
for(const [name,id] of [['Galvanized handrail',20],['Low path lights',20],['Planters',38],['Power pedestals',20]]){
  assert.ok(Math.abs(part('Dock | '+name,id).min.y-dock)<.001,name);
}
const line='Mooring | Cleats, spring lines and hawsers';
const all=new Map(),walks=new Map(),obstacles=[];
let start=0,offset=0,removed=0,coincident=0;
for(const [group,name,mat,n,count] of lists){
  const g=new T.BufferGeometry();
  const p=new T.BufferAttribute(ps.subarray(start*3,(start+n)*3),3);
  g.setAttribute('position',p);
  g.setIndex(new T.BufferAttribute(ids.subarray(offset,offset+count),1));
  start+=n;offset+=count;
  removeCoincidentFaces(name,mat,g);
  coincident+=(count-g.index.count)/3;
  if(name===kayaks&&(mat===115||mat===121)){
    const hull=new T.Mesh(g,side),x=mat===115?-8.428:-8.433;
    // Sample both sides of each V at the two contact patches.
    for(const z of [-5.6965,-7.4403])for(const dx of [-.08,.08]){
      const origin=new T.Vector3(x+dx,mat===115?.066:.44,z);
      const ray=new T.Raycaster(origin,new T.Vector3(0,1,0),0,.12);
      const top=ray.intersectObject(pads).at(-1)?.distance;
      const keel=ray.intersectObject(hull)[0]?.distance;
      assert.ok(Math.abs(top-keel)<.002,'Kayak misses its saddle');
    }
  }
  if(group===19){
    removeBlockBoats(name,mat,g);
    if(count!==g.index.count){
      const unused=new Set(Array.from({length:n},(_,i)=>i));
      for(const k of g.index.array)unused.delete(k);
      removed+=unused.size;
    }
  }
  if(name===line){
    dockTethers(g,group,name,mat);
    const t=g.attributes.tether;
    if(mat===118)for(const i of [0,455,1584,2376,3168,3960]){
      assert.equal(t.getX(i)+t.getY(i),0,'Pile wrap moved with dock');
    }
    if(mat===119){
      assert.equal(t.getY(280),1);
      assert.equal(t.getY(399),0);
      assert.equal(t.getX(2280),1);
      assert.equal(t.getX(2399),0);
      for(const i of [2960,3640,4320]){
        assert.equal(t.getY(i),0);
        assert.equal(t.getY(i+119),1);
      }
    }
  }
  if(group>=13&&group<=15&&[15,18,19,20,31,33,124].includes(mat)){
    for(let i=0;i<n;i++){
      const v=new T.Vector3().fromBufferAttribute(p,i);
      if(v.y>.015&&v.y<1.16)obstacles.push(v);
    }
  }
  if(group<16||group>18)continue;
  if(!all.has(name))all.set(name,new Map());
  all.get(name).set(mat,g);
  if(mat===32){
    const walk=new T.Box3();
    for(let i=0;i<n;i++)if(Math.abs(p.getY(i)-.008)<.0006)
      walk.expandByPoint(new T.Vector3().fromBufferAttribute(p,i));
    if(!walk.isEmpty())walks.set(name,walk);
  }
}
assert.equal([...berths.values()].flat().length,15);
assert.equal(removed,15*(2*42+3*24),'Expected only the old hulls, decks and cabins to be removed');
assert.equal(walks.size,15);
assert.equal(coincident,1344+42+336+4);
let posts=0;
for(const [name,walk] of walks){
  for(const v of obstacles){
    assert.ok(v.x<walk.min.x||v.x>walk.max.x||v.z<walk.min.z||v.z>walk.max.z,
      name+' blocked at '+v.toArray());
  }
  if(!name.startsWith('Fairview | '))continue;
  const pieces=all.get(name),points=[];
  for(const id of [3,19,35]){
    const p=pieces.get(id)?.attributes.position;
    if(!p)continue;
    for(let i=0;i<p.count;i++){
      if(p.getX(i)>0&&p.getX(i)<3.1&&Math.abs(p.getY(i)-2.255)<.006)
        points.push(new T.Vector3().fromBufferAttribute(p,i));
    }
  }
  const center=walk.getCenter(new T.Vector3());
  const deck=[26,32,35].filter(id=>pieces.has(id)).map(id=>new T.Mesh(pieces.get(id),side));
  for(const sign of [-1,1]){
    const top=new T.Box3().setFromPoints(points.filter(q=>(q.z-center.z)*sign>0));
    const foot=top.getCenter(new T.Vector3());
    assert.ok(Math.abs(top.max.x-top.min.x-.065)<.005,name+' missing post');
    foot.y=.02;
    const ray=new T.Raycaster(foot,new T.Vector3(0,-1,0),0,.031);
    assert.ok(ray.intersectObjects(deck).some(h=>Math.abs(h.point.y+.0092)<.001),name+' over water');
    posts++;
  }
}
assert.equal(posts,26);
console.log('Checked kayak clearance, dock hardware, line attachments, 15 gangways, 26 porch supports and 15 launch replacements.');
