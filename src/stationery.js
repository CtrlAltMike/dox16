import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const mapleTop=.427792, graphite=3, berry=67, brass=89, spring=97;
export const padCenter=new T.Vector3(-2.354,mapleTop+.0173,-1.629);
export const padRotation=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,Math.PI-.15,0,'YXZ'));
// Bare maple beyond the pens, angled toward the seated reader.
export const sheetCenter=new T.Vector3(-2.274,mapleTop+.00038,-1.461);
export const sheetRotation=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,Math.PI+.66,0,'YXZ'));
export const pens={
  black:{id:graphite,x:-2.220,z:-1.654,angle:.206,ink:'#1e2230'},
  burgundy:{id:berry,x:-2.248,z:-1.667,angle:.246,ink:'#652038'}
};
export function nibAt(pen){
  return new T.Vector3(pen.x-.074*Math.sin(pen.angle),mapleTop+.0056,pen.z-.074*Math.cos(pen.angle));
}

// Only the stationery beside the albums is replaced. The green pads at
// opposite ends of the coffee table share one mesh in the room export.
export function keepStationery(g,id){
  if(id===spring){
    const pos=g.attributes.position;
    g.setIndex(Array.from(g.index.array).filter(i=>pos.getX(i)<-2.6));
  }
  return id!==graphite && id!==berry && id!==brass;
}

export function stationery(mats){
  const parts=new Map();
  function add(id,g,object='pad'){
    const key=object+id;
    if(!parts.has(key))parts.set(key,{id,object,pieces:[]});
    parts.get(key).pieces.push(g.index?g.toNonIndexed():g);
  }

  // A single squared stack with a fine shadow line under the top pages.
  function paper(bottom,h,w,d,r){
    const g=new RoundedBoxGeometry(w,h,d,2,r);
    add(spring,g.rotateY(-.15).translate(padCenter.x,mapleTop+bottom+h/2,padCenter.z));
  }
  paper(0,.015,.100,.114,.00065);
  paper(.015,.0017,.0999,.1139,.00024);
  paper(.0167,.0006,.100,.114,.00016);

  // Profiles run from point to cap in millimetres. The two collars at
  // radius 5.6 mm touch the wood. Each nib follows its own barrel axis.
  for(const [object,{id:color,x,z,angle}] of Object.entries(pens)){
    const y=mapleTop+.0056;
    function turn(id,profile){
      const path=profile.map(([s,r])=>new T.Vector2(r*.001,s*.001));
      const g=new T.LatheGeometry(path,32);
      add(id,g.rotateX(Math.PI/2).rotateY(angle).translate(x,y,z),object);
    }
    turn(color,[[-58,5.3],[-57.6,5.5],[54,5.5],[65,5.3],[67,5.1],[67,0]]);
    turn(brass,[[-74,0],[-73.6,.5],[-71,.72],[-70.7,1.34],[-60,5.22],
                [-59.2,5.6],[-58.2,5.6],[-58,5.3]]);
    turn(brass,[[34,5.45],[34.2,5.6],[35.7,5.6],[35.9,5.45]]);
    turn(brass,[[64,5.24],[64.3,5.6],[66,5.6],[66.5,5.2],[67,3.85],[70,3.85],[70.4,3.5],[70.4,0]]);
    const clip=new RoundedBoxGeometry(.0026,.0011,.027,2,.0005);
    add(brass,clip.rotateX(.055).translate(0,.00655,.0515).rotateY(angle).translate(x,y,z),object);
  }

  // Use the room shader with local incident light instead of the shadows
  // baked into the original intersecting pieces.
  return Array.from(parts.values(),({id,object,pieces})=>{
    const g=mergeGeometries(pieces),n=g.attributes.normal;
    const light=new T.BufferAttribute(new Float32Array(n.count*3),3);
    for(let i=0;i<n.count;i++){
      const up=Math.max(0,n.getY(i)),facing=Math.max(0,.6*n.getY(i)+.8*n.getZ(i));
      const daylight=T.MathUtils.smoothstep(-g.attributes.position.getX(i),2.31,2.403);
      light.setXYZ(i,.22+.17*up,(.22+.74*daylight)*facing,.13+.11*up);
    }
    g.setAttribute('incident',light);
    g.setAttribute('lightuv',new T.BufferAttribute(new Float32Array(n.count*2),2));
    let mat=mats[id];
    if(id===berry){
      // The original burgundy fabric color in a lacquer finish.
      const {vertexShader,fragmentShader,side,uniforms}=mats[graphite];
      mat=new T.ShaderMaterial({vertexShader,fragmentShader,side,
        uniforms:{...uniforms,base:mats[berry].uniforms.base}});
    }
    const item=new T.Mesh(g,mat);
    item.name=id===spring?'Family | Notepad':'Family | Pens';
    item.userData.group=7;
    item.userData.stationery=object;
    item.userData.brass=id===brass;
    return item;
  });
}
