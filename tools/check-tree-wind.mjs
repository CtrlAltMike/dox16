import assert from 'node:assert/strict';
import * as T from 'three';
import {lists,ps} from './house-geometry.mjs';
import {treeWind} from '../src/tree-wind.mjs';

// Assemble the same per-material batches used by the renderer.
const meshes=[];
let start=0;
for(const [,name,id,n] of lists){
  if(name.startsWith('Fir | ')){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(ps.slice(start*3,(start+n)*3),3));
    g.computeBoundingSphere();
    const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{id:{value:id}}}));
    m.name=name;
    meshes.push(m);
  }
  start+=n;
}
const wind=treeWind(meshes);
const find=(name,id)=>meshes.find(m=>m.name==='Fir | '+name&&m.material.uniforms.id.value===id);
const caps=find('Hanging ornaments',141),silk=find('Ribbon',156),trim=find('Ribbon',165);
const pose=(m,i)=>m.material.uniforms.sway.value[m.geometry.attributes.joint.getX(i)];
const point=(m,i)=>new T.Vector3().fromBufferAttribute(m.geometry.attributes.position,i);
const moved=(m,i)=>point(m,i).applyMatrix4(pose(m,i));
const view=new T.PerspectiveCamera(60,1,.025,800);
view.position.set(-6.95,1.27,-1);
view.lookAt(-8.12,1.1,.28);
view.updateMatrixWorld();
const joints=caps.material.uniforms.sway.value;
const boxes=Array.from({length:24},()=>new T.Box3());
for(const id of [152,153,165,173]){
  const m=find('Hanging ornaments',id);
  const joint=m.geometry.attributes.joint;
  for(let i=0;i<joint.count;i++)boxes[joint.getX(i)-1].expandByPoint(point(m,i));
}
const centers=boxes.map(b=>b.getCenter(new T.Vector3()));
const hooks=[];
const ids=caps.geometry.attributes.joint;
for(let i=1;i<ids.count;i++)if(!ids.getX(i)&&ids.getX(i-1)){
  const box=new T.Box3();
  for(let k=0;k<5;k++)box.expandByPoint(point(caps,i+k));
  hooks.push(box.getCenter(new T.Vector3()));
}
assert.equal(hooks.length,24);
for(let i=0;i<24;i++){
  const delta=hooks[i].clone().sub(centers[i]);
  assert.ok(Math.hypot(delta.x,delta.z)<.001&&delta.y>.05&&delta.y<.10);
}
assert.equal(find('Googly eyes',167).geometry.attributes.joint,undefined);
for(let j=0;j<52;j++)assert.equal(pose(silk,j*7),pose(trim,j*4));

const tips=[moved(silk,175),moved(silk,363)];
const peaks=Array(24).fill(0),flutter=[0,0];
let calm=0,gust=0;
for(let frame=0;frame<=60*30;frame++){
  const t=frame/30;
  wind.pose(view,t);
  for(let i=0;i<24;i++){
    const transform=joints[i+1];
    const distance=centers[i].clone().applyMatrix4(transform).distanceTo(centers[i]);
    assert.ok(hooks[i].clone().applyMatrix4(transform).distanceTo(hooks[i])<1e-6);
    assert.ok(Math.abs(transform.determinant()-1)<1e-6);
    peaks[i]=Math.max(peaks[i],distance);
    if(t>=7&&t<10)gust+=distance;
    if(t>=17&&t<20)calm+=distance;
  }
  for(let s=0;s<2;s++)flutter[s]=Math.max(flutter[s],tips[s].distanceTo(moved(silk,175+s*182)));
  // The left ribbon must clear the top striped ornament, even at peak swing.
  const ball=centers[0].clone().applyMatrix4(joints[1]);
  for(const [m,n] of [[silk,182],[trim,104]])for(let i=0;i<n;i++){
    const p=moved(m,i).sub(ball);
    assert.ok(Math.hypot(p.x/.024,p.y/.034,p.z/.024)>1);
  }
}
assert.ok(peaks.every(d=>d>.002&&d<.015)&&gust>calm*2);
assert.ok(flutter.every(d=>d>.01&&d<.035));
assert.ok(wind.due(60.04));
wind.pose(view,null);
assert.ok(!wind.due(61)&&joints.every(m=>m.equals(new T.Matrix4())));
assert.ok(tips[0].equals(moved(silk,175))&&tips[1].equals(moved(silk,363)));
view.lookAt(0,1,-1);view.updateMatrixWorld();
wind.pose(view,65);
assert.equal(wind.due(66),false);
console.log('Verified 24 anchored ornaments, ribbon clearance, wind response and still poses.');
