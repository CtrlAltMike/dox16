import * as T from 'three';
import {sailWind} from './lake-wind.mjs';

// The breeze travels northeast across the lake and deck. Rotate hanging objects
// about the horizontal axis perpendicular to it, in the house frame.
const axis=new T.Vector3(1,0,-1).normalize();
const tree=new T.Vector3(-8.12,1.1,.28);
const bounds=new T.Box3(new T.Vector3(-8.48,.38,-.14),new T.Vector3(-7.68,1.75,.69));
const rows=26;

function midpoint(position,start,count){
  const box=new T.Box3(),p=new T.Vector3();
  for(let i=start;i<start+count;i++)box.expandByPoint(p.fromBufferAttribute(position,i));
  return box.getCenter(new T.Vector3());
}

// Bind one transform per object or ribbon cross-section. Keep the original
// material batches, including the narrow metallic edges on each ribbon.
function bind(mesh,poses){
  const {material,geometry}=mesh;
  const p=geometry.attributes.position;
  const ids=new Uint8Array(p.count);
  geometry.setAttribute('joint',new T.BufferAttribute(ids,1));
  geometry.boundingSphere.radius+=.04;
  material.defines.TREE_JOINTS=poses.length;
  material.uniforms.sway={value:poses};
  return {p,ids,at:0};
}

function baubles(meshes,poses){
  const batches=new Map();
  for(const m of meshes){
    const id=m.material.uniforms.id.value;
    if(id!==151)batches.set(id,bind(m,poses)); // support twigs stay put
  }
  const take=(id,count,joint)=>{
    const batch=batches.get(id),start=batch.at;
    batch.at+=count;
    batch.ids.fill(joint,start,batch.at);
    return start;
  };
  // The export groups vertices by finish, in this hanging order. Each
  // striped drop has four finishes, including gold bands in the cap batch.
  const drop=173,pearl=165,red=153;
  const order=[drop,pearl,red,drop,red,pearl,drop,red,red,pearl,red,drop,
    pearl,red,pearl,red,red,red,pearl,red,drop,red,pearl,pearl];
  const pieces=order.map((id,i)=>{
    const joint=i+1;
    const count=id===drop?340:360;
    const start=take(id,count,joint);
    const center=midpoint(batches.get(id).p,start,count);
    if(id===drop){
      take(152,204,joint);
      take(pearl,136,joint);
      take(141,272,joint);
    }
    // Cap, eyelet and the bottom of the wire move together. The bend
    // at the top of the wire and its return over the twig stay fixed.
    take(141,48+60+10,joint);
    const hook=take(141,15,0);
    const pivot=midpoint(batches.get(141).p,hook,5);
    return {pose:poses[joint],pivot,length:pivot.y-center.y,phase:i*2.4,angle:0,rate:0};
  });
  for(const {at,p} of batches.values())if(at!==p.count)throw Error('Fir ornament topology changed');
  return pieces;
}

export function treeWind(meshes){
  const matrices=()=>Array.from({length:2*rows},()=>new T.Matrix4());
  const rigid=matrices(),silk=matrices();
  const pieces=baubles(meshes.filter(m=>m.name==='Fir | Hanging ornaments'),rigid);
  const tails=[];
  for(const m of meshes){
    if(m.name==='Fir | Little red bird'){
      bind(m,rigid).ids.fill(25);
    }else if(m.name==='Fir | Ribbon'){
      const id=m.material.uniforms.id.value;
      if(id===168){
        // The first 48 vertices form the knot between the two loops.
        const {ids}=bind(m,rigid);
        ids.fill(26,48,240);ids.fill(27,240);
      }else{
        const {ids,p}=bind(m,silk);
        const width=id===156?7:4;
        for(let j=0;j<silk.length;j++){
          ids.fill(j,j*width,(j+1)*width);
          if(id===156)tails.push(midpoint(p,j*width,width));
        }
      }
    }
  }
  const bow=new T.Vector3(-8.096,1.651,.28);
  const feet=new T.Vector3(-8.226,1.270,.111),perch=new T.Vector3(.71,0,.70).normalize();
  const v=new T.Vector3(),offset=new T.Vector3(),twist=new T.Matrix4();
  // In the static export the left tail runs through the highest striped
  // ornament. Tip it behind the ball from its tie, even in still air.
  const drape=new T.Matrix4().makeRotationAxis(new T.Vector3(-1,0,-1).normalize(),.29);
  function hinge(matrix,pivot,around,angle){
    matrix.makeRotationAxis(around,angle);
    matrix.setPosition(v.copy(pivot).applyMatrix4(matrix).negate().add(pivot));
  }
  function flutter(t,pressure){
    hinge(rigid[25],feet,perch,pressure*(.012+.009*Math.sin(t*5.3)));
    for(let side=0;side<2;side++){
      const phase=t*4.3+side*1.8;
      hinge(rigid[26+side],bow,axis,-pressure*(.035+.028*Math.sin(phase)));
      // Propagate the bend from the knot down the two free tails. Join
      // successive rows at their centres to preserve the fabric's length.
      for(let j=1;j<rows;j++){
        const i=side*rows+j,u=j/(rows-1);
        const bend=pressure*u*(.094+.078*Math.sin(phase-3*u)+.046*Math.sin(9*t+side-5*u));
        const roll=pressure*u*.12*Math.sin(6*t-4*u+side);
        const row=silk[i].makeRotationAxis(axis,bend).multiply(twist.makeRotationY(roll));
        if(side===0)row.multiply(drape);
        const anchor=tails[i-1];
        const next=v.copy(anchor).applyMatrix4(silk[i-1]);
        row.setPosition(next.sub(offset.copy(anchor).applyMatrix4(row)));
      }
    }
  }
  // A shorter wire swings faster. Small eddies excite the pendulums at
  // different times, while the broad pressure change moves them together.
  function swing(t,elapsed){
    for(const b of pieces){
      const wind=sailWind(t,b.pivot);
      const pressure=wind*wind-.53;
      const aim=pressure*(.045+.018*Math.sin(4.7*t+b.phase)+.011*Math.sin(8.1*t-b.phase));
      if(elapsed>.4||elapsed<0){
        b.angle=aim;b.rate=0;
      }else{
        const steps=Math.max(1,Math.ceil(elapsed*90)),dt=elapsed/steps;
        for(let j=0;j<steps;j++){
          b.rate+=(9.81/b.length*(aim-b.angle)-4.8*b.rate)*dt;
          b.angle+=b.rate*dt;
        }
      }
      hinge(b.pose,b.pivot,axis,b.angle);
    }
  }
  const clip=new T.Matrix4(),frustum=new T.Frustum();
  let last=null,close=false;
  flutter(0,0);
  function pose(view,t){
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse));
    const visible=frustum.intersectsBox(bounds);
    // Only request extra frames where several millimetres of travel
    // will be visible. Distant views can reuse the normal lake cadence.
    close=visible&&t!==null&&view.position.distanceTo(tree)<3.3*view.projectionMatrix.elements[5];
    if(t===null){
      if(last!==null){
        for(const matrix of rigid)matrix.identity();
        flutter(0,0);
      }
      last=null;
    }else if(visible&&t!==last){
      swing(t,last===null?Infinity:t-last);
      flutter(t,sailWind(t,tree)**2-.53);
      last=t;
    }
  }
  return {pose,due:t=>close&&t-last>=.031};
}
