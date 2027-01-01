import assert from 'node:assert/strict';
import * as T from 'three';
import {lists,ps} from './house-geometry.mjs';
import {treeEyes} from '../src/tree-eyes.mjs';

// Exercise the exported eyes, both sets of glints and the little red
// bird that shares the same black plastic material.
const meshes=[];
let start=0;
for(const [,name,id,n] of lists){
  if(name==='Fir | Googly eyes'||(name==='Fir | Little red bird'&&id===167)){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(ps.slice(3*start,3*(start+n)),3));
    g.computeBoundingSphere();
    const mesh=new T.Mesh(g,new T.ShaderMaterial({uniforms:{id:{value:id}}}));
    mesh.name=name;
    meshes.push(mesh);
  }
  start+=n;
}
const parts=meshes.filter(m=>m.name==='Fir | Googly eyes');
const piece=id=>parts.find(m=>m.material.uniforms.id.value===id);
const bird=meshes.find(m=>m.name==='Fir | Little red bird');
const eyes=treeEyes(meshes,{value:0});
const lids=piece(155).children[0];
const camera=new T.PerspectiveCamera(58,1,.025,100);
function visit(x,y,z,reduced=false){
  camera.position.set(x,y,z);
  camera.lookAt(-7.954,1.101,.093);
  camera.updateMatrixWorld();
  eyes.look(camera,reduced);
}
const vertex=(id,i=0)=>new T.Vector3().fromBufferAttribute(piece(id).geometry.attributes.position,i);
const rest=vertex(167),spark=vertex(166),rim=vertex(166,360);
const offset=()=>vertex(167).sub(rest);
visit(-6,1.46,-.15);
assert.equal(eyes.update(15),false);
assert.equal(lids.visible,false);
assert.equal(offset().length(),0);
eyes.wake();
visit(-6,1.46,-.15);
eyes.update(1/60);
const step=offset().length();
for(let i=0;i<60;i++)eyes.update(1/60);
assert.ok(step>0&&step<offset().length());
assert.ok(offset().x>0&&offset().y>.0208);
assert.ok(vertex(166).sub(spark).distanceTo(offset())<.000001);
assert.ok(vertex(166,360).equals(rim));
assert.equal(bird.geometry.attributes.position.version,0);
eyes.wake();
visit(-7.95,1.2,-2.5);
let blinks=0,closed=0;
for(let i=0;i<20*60;i++){
  const before=lids.visible;
  eyes.update(1/60);
  if(lids.visible&&!before)blinks++;
  if(lids.visible&&lids.children[0].material.uniforms.closure.value===1)closed++;
}
assert.ok(offset().x<0);
assert.ok(blinks>=2&&blinks<=4&&closed>=blinks);
visit(-6,4,-2,true);
assert.ok(offset().y>.03&&!lids.visible);
assert.equal(eyes.update(15),false);
console.log('Verified dormant eyes, gaze, highlights, blinks and reduced motion.');
