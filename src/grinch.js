import * as T from 'three';
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import plush from './plush.glsl';

const {cos,sin,PI,exp,abs,sqrt}=Math;
const {lerp,smoothstep}=T.MathUtils;
const V=T.Vector3, inch=.0254;
const bell=x=>exp(-x*x);
const cushion=new V(-4.65,.493,-1.575);
const forward=PI/2+.31;

export function grinchView(){
  const eye=new V(-3.86,.91,-1.89);
  const aim=cushion.clone().add(new V(.036,.15,-.01));
  const rotation=new T.Matrix4().lookAt(eye,aim,new V(0,1,0));
  return [eye.toArray(),new T.Quaternion().setFromRotationMatrix(rotation).toArray(),.659];
}

const vertex= `
  attribute float shade;
  varying float shadeV;
  varying vec3 normalV,pointV,local;
  varying vec2 stitch;
  void main(){
      local=position;stitch=uv;shadeV=shade;
      normalV=normalMatrix*normal;
      vec4 p=modelViewMatrix*vec4(position,1.);
      pointV=p.xyz;
      gl_Position=projectionMatrix*p;
  }`;

// Sections measured along the stuffed piece, in inches.
// Each row is [height, half-width, half-depth, side offset, front offset].
function pattern(sections,shape,columns=36){
  const outline=new T.CatmullRomCurve3(sections.map(([y,w,d])=>new V(w,y,d)));
  const seam=new T.CatmullRomCurve3(sections.map(([y,,,x=0,z=0])=>new V(x,y,z)),false,'catmullrom');
  const positions=[],idx=[],rows=4*(sections.length-1);
  for(let i=0;i<=rows;i++){
    const r=outline.getPoint(i/rows),p=seam.getPoint(i/rows);
    for(let j=0;j<columns;j++){
      const theta=j*2*PI/columns;
      const v=new V(p.x+r.x*sin(theta),r.y,p.z+r.z*cos(theta));
      if(shape)shape(v,theta);
      positions.push(...v);
      if(i===rows)continue;
      const a=i*columns+j,b=i*columns+(j+1)%columns;
      idx.push(a,b,a+columns,b,b+columns,a+columns);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setIndex(idx);g.computeVertexNormals();
  return g;
}

function joint(parent,x=0,y=0,z=0){
  const j=new T.Group();
  j.position.set(x,y,z);parent.add(j);
  return j;
}
function add(parent,g,mat,x=0,y=0,z=0){
  const m=new T.Mesh(g,mat);
  m.position.set(x,y,z);parent.add(m);
  return m;
}
function oval(parent,material,center,size){
  const m=add(parent,new T.SphereGeometry(1,36,24),material,...center);
  m.scale.set(...size);
  return m;
}
function thread(group,material,points,radius,closed=false){
  const path=new T.CatmullRomCurve3(points.map(p=>new V(...p)),closed);
  return add(group,new T.TubeGeometry(path,points.length*5,radius,8,closed),material);
}

// Grow the pile in the piece's own space so it folds with the fabric.
// Broad, slightly bent locks on the crown, cheeks and toes are separate
// from the short, downward brushed nap on the rest of the toy.
function furMaker(fiber){
  let seed=125;
  function rand(){
    seed=(1664525*seed+1013904223)>>>0;
    return seed/4294967296;
  }
  const base=new V(),n=new V(),tip=new V(),side=new V(),noise=new V();
  function strands(parent,count,segments,prepare){
    const vertices=segments*2+1;
    const pos=new T.BufferAttribute(new Float32Array(count*vertices*3),3);
    const norm=new T.BufferAttribute(new Int8Array(pos.array.length),3,true);
    const uv=new T.BufferAttribute(new Float32Array(count*vertices*2),2);
    const index=segments>1?[]:null;
    const next=new V(),v=new V();
    for(let i=0;i<count;i++){
      const brightness=prepare();
      const bend=rand()-.5;
      for(let s=0;s<=segments;s++){
        const f=s/segments,first=i*vertices+2*s;
        next.lerpVectors(base,tip,f);
        if(segments>1){
          next.x+=sin(PI*f)*(.22*bend+.036*sin(10*f+i));
          next.z+=sin(PI*f)*.16*sin(5*f+2*i);
        }
        for(let j=0;j<(s<segments?2:1);j++){
          const k=first+j;
          v.copy(next).addScaledVector(side,(j?1:-1)*(1-f));
          pos.setXYZ(k,v.x,v.y,v.z);
          norm.setXYZ(k,n.x,n.y,n.z);
          uv.setXY(k,brightness,f);
        }
        if(index&&s>0)index.push(first-2,first-1,first);
        if(index&&s>0&&s<segments)index.push(first,first-1,first+1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',pos);g.setAttribute('normal',norm);g.setAttribute('uv',uv);
    if(index)g.setIndex(index);
    const hairs=add(parent,g,fiber);
    hairs.raycast=()=>{};
    hairs.userData.pile=true;
  }
  function coat(core,count,length,trim,shade=()=>1){
    const g=core.geometry,points=g.attributes.position;
    const ao=Float32Array.from({length:points.count},(_,i)=>shade(base.fromBufferAttribute(points,i)));
    g.setAttribute('shade',new T.BufferAttribute(ao,1));
    const surface=new MeshSurfaceSampler(core).setRandomGenerator(rand).build();
    strands(core,count,1,()=>{
      surface.sample(base,n);
      const wave=sin(9*base.x+8*base.z+2*sin(5*base.y)),fold=cos(15*base.x-7*base.y+13*base.z);
      const h=length*(.66+.52*rand()+.15*wave)*(trim?trim(base):1);
      noise.set(rand()-.5,rand()-.5,rand()-.5);
      tip.set(.35*wave,-1.45+.23*fold,.36*fold).add(n).addScaledVector(noise,.31).setLength(h);
      side.crossVectors(noise,tip).setLength(.016+.017*rand());
      tip.add(base);
      return (.91+.21*rand()+.082*fold+.055*wave)*shade(base);
    });
  }
  function tuft(parent,at,dir,r,count){
    strands(parent,count,5,()=>{
      const a=rand()*2*PI,b=r*sqrt(rand());
      base.set(...at);base.x+=cos(a)*b;base.z+=sin(a)*b;base.y+=r*(rand()-.5);
      tip.set(...dir).multiplyScalar(.25+rand()*.94).add(base);
      tip.x+=r*1.5*(rand()-.5);tip.z+=r*1.5*(rand()-.5);
      n.set(.6*cos(a),.39,.7*sin(a)+.52).normalize();
      side.set(rand()-.5,rand()-.5,rand()-.5).setLength(.007+.01*rand());
      return .74+.43*rand();
    });
  }
  return {coat,tuft};
}

// The small luggage lock has a silver lip, a printed graphite face and
// three decorative tumblers. The markings are deliberately generic.
function pendant(group,{metal,ink,make}){
  const path=[[-.49,.66],[.49,.66],[.49,.44],[.62,.36],[.62,-.36],[.49,-.44],
              [.49,-.66],[-.49,-.66],[-.49,-.44],[-.62,-.36],[-.62,.36],[-.49,.44]];
  const outline=new T.Shape(path.map(p=>new T.Vector2(...p)));
  const shell=new T.ExtrudeGeometry(outline,{depth:.26,bevelThickness:.05,bevelSize:.043,bevelSegments:4});
  add(group,shell,metal,0,0,-.16);
  const c=document.createElement('canvas');
  c.width=448;c.height=480;
  const pen=c.getContext('2d');
  pen.fillStyle='#393e47';pen.fillRect(0,0,448,480);
  pen.fillStyle='#fff';pen.font='bold 86px Georgia';pen.fillText('REI',22,237);
  pen.beginPath();pen.moveTo(139,309);pen.lineTo(214,367);pen.lineTo(139,425);pen.lineTo(64,367);
  pen.closePath();pen.fillStyle='#ed3417';pen.fill();pen.strokeStyle='#ffdab5';pen.lineWidth=7;pen.stroke();
  pen.fillStyle='#ffd26d';pen.fillRect(113,345,52,44);
  pen.fillStyle='white';pen.fillRect(326,94,8,278);
  for(const y of [122,234,346]){
    pen.fillStyle='#15151c';pen.fillRect(253,y-39,152,78);
    const shine=pen.createLinearGradient(256,0,402,0);
    ['#5c5955','#e8e5df','#ede6d8','#65615e'].forEach((color,i)=>shine.addColorStop(i/3,color));
    pen.fillStyle=shine;pen.fillRect(259,y-30,139,60);
    pen.fillStyle='#262425';pen.font='bold 56px monospace';pen.fillText('9 0 1',246,y+18);
  }
  const face=new T.ShapeGeometry(outline),uv=face.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)/1.24,.5+uv.getY(i)/1.32);
  add(group,face,make(0xffffff,5,new T.CanvasTexture(c)),0,0,.152);
  thread(group,metal,[[-.33,-.61,0],[-.33,-.96,0]],.062);
  for(const s of [-1,1]){
    thread(group,metal,[[s*.32,.64,0],[s*.36,.86,-.023]],.059);
  }
  thread(group,ink,[[-.36,.83,-.02],[-.89,1.22,-.4],[-1.22,1.39,-1.6],
    [-.73,1.4,-2.68],[.47,1.37,-2.75],[1.21,1.3,-1.72],[.95,1.14,-.57],[.36,.83,-.02]],.045);
}

function face(group,{fur,felt,ink,eye},{coat,tuft}){
  const head=pattern([
    [0,0,0],[.22,.92,.9],[.53,1.45,1.33],[1.16,1.98,1.76],
    [1.85,2.14,1.87],[2.43,2.04,1.75],[3.06,1.73,1.53],
    [3.76,1.18,1.12],[4.27,.63,.58],[4.47,.22,.27],[4.51,0,0]
  ],(v,a)=>{
    const x=abs(v.x),y=v.y,front=Math.max(0,cos(a));
    // A separate muzzle panel is sewn into the face. A recessed line
    // runs up each cheek, then turns inwards to meet the crown.
    const seam=bell(15*(abs(a-PI)-2.29+.079*(y-2)));
    v.z+=front*(.26*bell(1.45*(y-1.78))-.115*bell(3.2*(y-2.68))*bell(2*(x-.83))
             +.158*bell(4*(y-3.06-.18*bell(3*(x-.97))))-.17*seam
             +.11*bell(3.6*(y-1.94))*bell(2*(x-.95)));
    v.x*=1-.058*seam;
  },80);
  const core=add(group,head,fur);
  coat(core,21600,.155,p=>p.z>1.24?.35:.89,p=>.76+.24*smoothstep(p.y,0,1.13)
    -.235*bell(3.6*(p.y-2.72))*bell(1.6*(abs(p.x)-.78))*smoothstep(p.z,.6,1.05));
  tuft(group,[-.04,4.29,0],[-.21,1.085,.09],.268,565);
  tuft(group,[.04,4.13,-.01],[.53,.894,-.2],.28,159);

  // Fit the embroidery directly to the curved muzzle.
  const ray=new T.Raycaster();
  function surface(x,y,h){
    ray.set(new V(x,y,3),new V(0,0,-1));
    return [x,y,ray.intersectObject(core,false)[0].point.z+h];
  }
  const smile=[];
  for(let i=-16;i<=16;i++){
    const u=i/16;
    smile.push(surface(1.28*u,1.30+.23*u*u+.045*u,.043));
  }
  smile.unshift(surface(-1.30,1.59,.042),surface(-1.325,1.54,.041));
  smile.push(surface(1.345,1.645,.042),surface(1.31,1.72,.039));
  thread(group,ink,smile,.036);
  oval(group,felt,surface(0,2.285,.034),[.318,.213,.24]).rotation.z=-.07;
  for(const s of [-1,1]){
    tuft(group,[s*1.87,1.85,-.15],[s*.42,-1.09,-.44],.245,125);
    const orbit=joint(group,...surface(s*.735,2.71,.054));
    orbit.rotation.order='YXZ';
    orbit.rotation.set(-.191,s*.405,-s*.093);
    orbit.scale.x=-s;
    oval(orbit,ink,[0,0,0],[.572,.381,.156]);
    oval(orbit,eye,[0,-.006,.032],[.546,.34,.185]);
    for(const d of [1,-1])thread(orbit,ink,[[-.45,.015,.03],[-.56,.025*d,.032],[-.66,d*.105,.027]],.035);
    const ridge=[];
    for(let i=0;i<=12;i++){
      const t=i/12;
      ridge.push(surface(s*(.18+1.06*t),3+.243*sin(t*PI)+.08*t,.009));
    }
    thread(group,fur,ridge,.101);
  }
}

function hand(group,felt,side){
  const palm=pattern([[-1.61,0,0],[-1.47,.59,.18],[-1.18,.79,.24],[-.67,.765,.284],
    [-.12,.605,.29],[.2,.51,.253],[.32,0,0]]);
  const parts=[palm];
  // Cut felt fingers with broad, joined roots and softly tapered ends.
  for(const [x,z,angle,len,width] of [
    [-.56,.07,-.79,1.25,.231],[-.51,0,-.236,1.54,.214],[-.148,0,-.043,1.69,.218],
    [.22,0,.118,1.53,.21],[.555,-.033,.315,1.24,.189]]){
    const finger=pattern([[-len,0,0],[-len+.106,width*.69,.105],[-len*.7,width*.9,.154],
      [-len*.34,width*1.03,.177],[0,width,.165],[.29,0,0]],p=>p.z+=.104*p.y*p.y,16);
    parts.push(finger.rotateZ(angle*side).translate(x*side,angle<-.6?-.75:-1.17,z));
  }
  add(group,mergeGeometries(parts),felt);
}

function limbs(root,back,side,materials,pile){
  const {fur,felt,twine}=materials,{coat,tuft}=pile,s=side;
  // Keep the wrist and ankle seams narrow so they act as cloth hinges.
  const arm=joint(back,s*1.618,5.14,0);
  coat(add(arm,pattern([
    [-5.13,0,0,s*.15],[-5,.52,.52,s*.15],[-4.64,.625,.644,s*.16],
    [-3.51,.67,.67,s*.23],[-2.51,.655,.627,s*.256,-.09],
    [-2.24,.641,.65,s*.254,-.09],[-1.37,.694,.699,s*.12],
    [-.38,.756,.733],[.22,.59,.626],[.56,0,0]
  ]),fur),8100,.178,null,p=>.85+.15*smoothstep(p.x*s,-.48,.39));
  const wrist=joint(arm,s*.15,-4.94,0);
  hand(wrist,felt,s);
  const hip=joint(root,s*1.175,.978,.45);
  coat(add(hip,pattern([
    [-5.15,0,0],[-5.036,.592,.56],[-4.62,.771,.744],[-3.45,.789,.81],
    [-2.15,.799,.82,0,.067],[-.97,.87,.866],[-.16,.927,.94],[.41,.817,.806],[.82,0,0]
  ]),fur),10100,.192,null,p=>.63+.37*smoothstep(-p.y,.036,1.84)-.14*bell(3*(p.y+5)));
  const ankle=joint(hip,0,-4.93,0);
  coat(add(ankle,pattern([
    [-3.27,0,0],[-3.08,.29,.26],[-2.45,.546,.44],[-1.44,.727,.592],
    [-.802,.803,.61],[-.28,.73,.565],[.108,.501,.545],[.35,0,0]
  ]),fur),4800,.164,null,p=>.72+.28*smoothstep(-p.y,.031,.8));
  tuft(ankle,[0,-3.02,.025],[s*.09,-1.04,.095],.228,315);
  if(s<0){
    const loop=Array.from({length:24},(_,i)=>[.668*sin(i*PI/12),-.095,.622*cos(i*PI/12)]);
    thread(ankle,twine,loop,.026,true);
    thread(ankle,twine,[[-.644,-.095,0],[-.842,-.015,.094],[-.9,-.166,.114],[-1.06,-.272,.092]],.024);
  }
  return k=>{
    // Legs unbend under their own weight, with one foot trailing slightly.
    const hanging=smoothstep(k,.11+s*.045,.93)+.047*sin(PI*k*2.7)*sin(PI*k);
    hip.rotation.set(lerp(-1.482,-.04,hanging),s*lerp(.25,.07,k),s*lerp(.013,.045,k),'YXZ');
    ankle.rotation.set(lerp(-.86+.085*s,-.204,k),0,s*lerp(.31,.26,k));
    arm.rotation.set(lerp(s===1?-.39:-.32,-.117,k),0,s*lerp(.365,.541+s*.042,k),'ZXY');
    wrist.rotation.set(lerp(s===1?.32:-.111,-.08,k),s*lerp(.23,.39,k),s*.12);
  };
}

function contactShadow(){
  const g=new T.PlaneGeometry(.41,.48);
  const mat=new T.ShaderMaterial({
    vertexShader:`varying vec2 p;
      void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;
      void main(){
        vec2 q=vec2(abs(p.x),p.y);
        float hips=exp(-16.*dot(q-vec2(0.,.215),q-vec2(0.,.215)));
        vec2 leg=(q-vec2(.163-.32*q.y,-.073))*vec2(12.,5.);
        gl_FragColor=vec4(.02,.009,.016,.65*max(hips,exp(-dot(leg,leg))));
      }`,transparent:true,depthWrite:false
  });
  const shadow=new T.Mesh(g,mat);
  shadow.rotation.set(-PI/2,forward,0,'YXZ');
  shadow.position.copy(cushion).addScaledVector(new V(sin(forward),0,cos(forward)),.109);
  shadow.position.y+=.002;
  return shadow;
}

export function grinch(isNight,lift){
  function make(hex,finish,printMap=null){
    const tint=new T.Color(hex).convertLinearToSRGB();
    return new T.ShaderMaterial({vertexShader:vertex,fragmentShader:plush,
      side:finish===1?T.DoubleSide:T.FrontSide,
      uniforms:{isNight,lift,tint:{value:tint},finish:{value:finish},printMap:{value:printMap}}});
  }
  const materials={make,fur:make(0xbcd33f,0),felt:make(0xcac957,2),eye:make(0xffd400,3),
    ink:make(0x1b1916,2),metal:make(0xe5ded1,4),twine:make(0xd9bc8b,2)};
  const pile=furMaker(make(0xc9e447,1));
  const figure=new T.Group();
  figure.name='Family | Grinch doll';
  figure.position.copy(cushion);figure.position.y+=2.54*inch;
  figure.rotation.y=forward;
  figure.scale.setScalar(inch);
  const root=joint(figure,0,-2.54,0),back=joint(root,0,.98,0);
  const torso=pattern([
    [-.995,0,0],[-.935,1.336,1.12],[-.59,2.042,1.634],[.129,2.55,2.028],
    [1.36,2.805,2.31,0,.114],[2.67,2.688,2.29,0,.135],[3.76,2.33,1.95],
    [4.97,1.841,1.527],[5.514,1.58,1.304],[5.973,1.197,1.056],
    [6.605,1.023,1.085],[6.91,0,0]
  ],(p,a)=>{
    const tuck=.089*bell(18*sin(a))+.145*bell(6*(p.y+.28-.24*cos(a*2)));
    p.z-=cos(a)*tuck;p.x-=sin(a)*tuck;
  },64);
  pile.coat(add(back,torso,materials.fur),32100,.208,p=>p.y>5.54?1.95:1,
    p=>.99-.29*smoothstep(p.y,4.47,6.59)-.26*bell(1.33*(p.y+.69))
      -.13*bell(p.y-4.53)*smoothstep(abs(p.x),.9,1.91));
  const head=joint(back,0,6.369,.09);
  face(head,materials,pile);
  const tag=joint(back,.035,5.507,1.567);
  tag.rotation.set(-.413,.019,-.158);
  pendant(tag,materials);
  oval(back,make(0xcd2024,2),[.545,4.831,1.47],[.275,.53,.117]).rotation.set(-.3,0,.52);
  const legs=[-1,1].map(s=>limbs(root,back,s,materials,pile));
  function pose(k){
    back.rotation.set(lerp(-.232,0,k),0,lerp(.049,0,k));
    head.rotation.set(lerp(-.048,.058,k),lerp(.101,.018,k),lerp(-.133,-.058,k));
    for(const bend of legs)bend(k);
  }
  pose(0);
  return {figure,contact:contactShadow(),pose};
}
