import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function lit(g,sky,lamp){
  const pos=g.attributes.position,light=[];
  for(let i=0;i<pos.count;i++){
    light.push(sky*(1+.16*g.attributes.normal.getY(i)),0,lamp);
    g.attributes.uv.setXY(i,700*(pos.getX(i)+pos.getZ(i)),-490*pos.getY(i));
  }
  g.setAttribute('incident',new T.Float32BufferAttribute(light,3));
  g.setAttribute('lightuv',new T.BufferAttribute(new Float32Array(2*pos.count),2));
  return g;
}

function tube(points,r){
  return new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),points.length*8,r,16);
}

function rod(a,b,r){
  const axis=new T.Vector3(...b).sub(new T.Vector3(...a));
  const turn=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize());
  return new T.CylinderGeometry(r,r,axis.length(),24).applyQuaternion(turn)
    .translate(...a.map((v,i)=>(v+b[i])/2));
}

function stairRails(add,box){
  // Place the shoe on the carpeted landing, behind the lip of the well.
  // The deeper post at the head of the flight takes both rail ends.
  const head=-4.657,far=-2.741,z=-6.553,base=2.7735,top=3.766;
  const span=far-head,mid=(head+far)/2;
  const oak=[box(mid,top,z,span,.056,.069,.012)];
  const white=[box(mid,base+.016,z,span,.033,.058,.003)];
  for(const [x,center,w,d] of [[head,-6.51,.107,.17],[far,z,.085,.085]]){
    white.push(box(x,(base+3.815)/2,center,w,3.815-base,d,.005));
    oak.push(box(x,3.831,center,w+.018,.04,d+.018,.008));
  }
  const pitch=span/15;
  for(let i=1;i<15;i++)white.push(box(head+pitch*i,3.271,z,.027,.942,.032,.002));
  add(3,'Upper floor | Landing rail and caps',30,oak,.345,.272);
  add(3,'Upper floor | Landing posts and spindles',4,white,.304,.24);
  const slopes=[],brackets=[];
  function bracket(x,y,wall,rail,r=.026){
    const sign=Math.sign(rail-wall);
    const foot=y-.089,neck=wall+sign*.012;
    brackets.push(rod([x,foot,wall-sign*.001],[x,foot,neck],r),
      rod([x,foot,neck],[x,foot,rail],.009),
      new T.SphereGeometry(.009,16,10).translate(x,foot,rail),
      rod([x,foot,rail],[x,y,rail],.009));
  }
  // The lower flight runs along plaster. On the upper flight the plaster
  // stops at the ceiling, so the middle support lands on a spindle.
  const low=x=>1.043+(x+4.606)*1.176,high=x=>2.417-(x+3.472)*1.132;
  slopes.push(rod([-4.606,low(-4.606),-4.568],[-3.45,low(-3.45),-4.568],.025));
  for(const x of [-4.465,-3.606])bracket(x,low(x),-4.5018,-4.568);
  const upper=[-3.472,-3.76,-4.05,-4.29,-4.36,-4.46,-4.55,-4.635];
  const offset=[0,0,0,0,.009,.049,.088,.098];
  slopes.push(tube(upper.map((x,i)=>[x,high(x),-6.373-offset[i]]),.025),
    new T.SphereGeometry(.025,24,12).translate(upper[0],high(upper[0]),-6.373));
  bracket(-3.558,high(-3.558),-6.4405,-6.373);
  const post=head+pitch*5;
  bracket(post,high(post),z+.016,-6.373,.013);
  add(3,'Stairs | Sloping rails',30,slopes,.345,.272);
  add(3,'Stairs | Rail supports',89,brackets,.31,.252);
}

function roundOverlook(add){
  // Both leaves of this partition overlook the living room. Keep the
  // existing walls and their lighting and close the four square corners.
  const x=-2.1179,y=3.707,office=-4.51883,living=-4.30574;
  const wall=new T.Shape();
  wall.moveTo(-.425,-.447).lineTo(.425,-.447).lineTo(.425,.447).lineTo(-.425,.447).closePath();
  const opening=new T.Path();
  opening.absarc(0,0,.402,0,Math.PI*2,true);
  wall.holes.push(opening);
  function surround(group,z,end){
    const plaster=new T.ExtrudeGeometry(wall,{depth:end-z,bevelEnabled:false,curveSegments:64});
    add(group,'Office bedroom | Round opening',2,[plaster.translate(x,y,z)],.31,.235);
  }
  surround(3,office,-4.39);
  surround(2,-4.39,living);
  // A continuous pine lining and painted, eased casing on each face.
  // The opening is clear all the way through, with no glass or sky plane.
  const ring=profile=>new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),128)
    .rotateX(Math.PI/2).translate(x,y,0);
  const casing=(face,s)=>{
    const profile=[[.402,-.002],[.403,.013],[.405,.017],[.41,.019],
      [.441,.019],[.445,.017],[.447,.013],[.447,-.002]].map(([r,d])=>[r,face+s*d]);
    return ring(s>0?profile.reverse():profile);
  };
  add(3,'Office bedroom | Circular casing',4,[casing(office,-1)],.356,.287);
  add(2,'Living | Circular casing',4,[casing(living,1)],.356,.287);
  add(3,'Office bedroom | Pine reveal',37,[ring([
    [.404,office-.012],[.396,office-.012],[.391,office-.01],[.388,office-.005],
    [.388,living+.005],[.391,living+.01],[.396,living+.012],[.404,living+.012]
  ].reverse())],.323,.247);
}

function deckJoinery(add,box){
  // The saddles follow the V of each hull at the two timber sleepers.
  const wood=[],rubber=[];
  for(const [z,low,high] of [[-5.6965,.0892,.4754],[-7.4403,.0803,.4699]]){
    for(const x of [-8.797,-8.063])wood.push(box(x,.192,z,.066,.31,.08));
    wood.push(box(-8.43,.379,z,.816,.079,.094));
    for(const [x,y,base,slope] of [[-8.428,low,.0412,.214],[-8.433,high,.4185,.244]]){
      const h=y-base-.017;
      wood.push(box(x,base+h/2-.001,z,.309,h+.002,.086));
      for(const side of [-1,1]){
        const angle=side*Math.atan(slope),offset=.08;
        rubber.push(box(0,0,0,.127,.034,.081,.006).rotateZ(angle)
          .translate(x+side*offset,y+offset*slope-.018,z));
      }
    }
  }
  add(1,'Deck | Kayak stands',31,wood,.49,.14);
  add(1,'Deck | Padded saddles',127,rubber,.42,.14);
  add(6,'West deck | Bench end rails',26,[-3.7798,-2.2036].map(x=>
    box(x,.1615,.3035,.041,.060,.172)),.39,.14);
}

export function houseDetails(mats){
  const parts=[];
  function add(group,name,id,shapes,sky,lamp){
    const g=mergeGeometries(shapes.map(s=>s.index?s.toNonIndexed():s));
    const mesh=new T.Mesh(lit(g,sky,lamp),mats[id]);
    mesh.userData.group=group;
    mesh.name=name;
    parts.push(mesh);
  }
  const box=(x,y,z,w,h,d,r=.004)=>new RoundedBoxGeometry(w,h,d,2,r).translate(x,y,z);
  deckJoinery(add,box);
  stairRails(add,box);
  roundOverlook(add);
  // Recess the ledgers behind the face of the wall-mounted pine bed.
  add(10,'Office bedroom | Bench ledgers',37,[
    box(-1.33,3.009,-4.548,2.514,.073,.064),
    ...[-2.565,-.095].map(x=>box(x,3.009,-4.952,.057,.073,.764))
  ],.209,.19);

  const eyes=[];
  for(const z of fenders){
    eyes.push(box(-8.839,-.008,z,.077,.012,.052),
      tube([[-8.86,-.006,z],[-8.859,.015,z],[-8.839,.025,z],[-8.819,.015,z],[-8.818,-.006,z]],.005));
  }
  add(1,'Deck | Fender eyes',29,eyes,.53,.14);
  return parts;
}

const fenders=[-.6857,-1.9416];
export function fenderBodies(){
  // The gap between the deck skirt and the outer rub rail is 121 mm.
  // Leave room on both sides, including when a wake rolls the float.
  const shape=[[-.477,0],[-.474,.016],[-.466,.031],[-.448,.046],
    [-.427,.051],[-.401,.052],[-.181,.052],[-.16,.05],[-.139,.043],
    [-.127,.035],[-.118,.021],[-.11,.016],[-.099,.015],[-.098,0]];
  const sides=fenders.map(z=>new T.LatheGeometry(shape.map(([y,r])=>new T.Vector2(r,y)),32)
    .scale(1,1,1.5).translate(-8.997,0,z));
  const g=lit(mergeGeometries(sides),.47,.108);
  const {normal,incident}=g.attributes;
  for(let i=0;i<normal.count;i++){
    const t=T.MathUtils.smoothstep(normal.getY(i),.1,1);
    incident.setXY(i,.33+.16*t,.44*t);
  }
  return g;
}

export function fenderLines(){
  // House end stays above the planks until the cords clear the edge.
  // The fender ends follow the same immersion as the original floats.
  const g=mergeGeometries(fenders.map(z=>tube([
    [-8.997,-.107,z],[-8.994,-.079,z],[-8.961,-.039,z],
    [-8.924,-.005,z],[-8.898,.006,z],[-8.855,.015,z],
    [-8.839,.013,z-.009],[-8.833,.022,z-.011],[-8.839,.035,z-.002],
    [-8.848,.031,z+.01],[-8.853,.017,z+.009],[-8.866,.011,z+.005]
  ],.006)));
  return lit(g,.465,.16);
}

// Keep the original tile faces and returns at their measured depths. The
// grout is drawn on continuous surfaces so it survives minification.
export function showerWalls(){
  const back=new T.BoxGeometry(.0121,2.058,1.5527,1,16,16).translate(-1.90425,3.8627,-8.20735);
  const sides=[-7.4367,-8.978].map(z=>
    new T.BoxGeometry(.7684,2.058,.0114,8,16,1).translate(-2.2945,3.8627,z));
  const g=mergeGeometries([back,...sides]);
  const p=g.attributes.position,light=[];
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const edge=Math.abs(g.attributes.normal.getX(i))>.5?.765-Math.abs(z+8.20735):-1.91-x;
    const shade=(.67+.33*T.MathUtils.smoothstep(edge,0,.23))*
      (.65+.35*T.MathUtils.smoothstep(y,2.83,3.12));
    light.push(shade*(.365+.034*(y-3.8)),0,shade*(.351+.19*(y-3.8)));
  }
  g.setAttribute('incident',new T.Float32BufferAttribute(light,3));
  g.setAttribute('lightuv',new T.BufferAttribute(new Float32Array(2*p.count),2));
  return g;
}
