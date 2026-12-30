import * as T from 'three';
import common from './boat.glsl';
import surface from './shingles.glsl';

// Keep the original overlapping strips and cut hip. Add the raised face
// layer of an architectural shingle, with a dark course visible in each slot.
export function shingles(g,env){
 const p=[],n=[],tab=[],idx=[];
 let seed=1178;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const {position,normal}=g.attributes;
 for(let i=0;i<position.count;i++){
   p.push(position.getX(i),position.getY(i),position.getZ(i));
   n.push(normal.getX(i),normal.getY(i),normal.getZ(i));
   tab.push(0,0,0,0);
 }
 for(const i of g.index.array)idx.push(i);
 const a=new T.Vector3(),b=new T.Vector3();
 function facet(face,tone,edge){
   const at=p.length/3;
   const points=face.map(v=>new T.Vector3(...v));
   const normal=a.subVectors(points[1],points[0]).cross(b.subVectors(points[2],points[0])).normalize();
   for(const [x,y,z,u,v] of face){
     p.push(x,y,z);n.push(normal.x,normal.y,normal.z);
     tab.push(u,v,tone,edge);
   }
   for(let i=2;i<face.length;i++)idx.push(at,at+i-1,at+i);
 }
 function laminate(face,tone,thick){
   facet(face,tone,1);
   const foot=([x,y,z,u,v])=>[x,y-thick-.001,z,u,v];
   for(let k=0;k<face.length;k++){
     const l=face[k],r=face[(k+1)%face.length];
     if(l[4]>.132&&r[4]>.132)continue;
     facet([l,foot(l),foot(r),r],tone,.48);
   }
 }
 // East end is clipped by the diagonal flashing. Work in horizontal
 // metres, matching the rise and exposure of the original pitched roof.
 const course=.134112,rise=.05588,west=-5.874,east=.09748;
 for(let j=0;j<34;j++){
   const y=2.60085+j*rise,z=.10969-j*course;
   const limit=v=>Math.min(east,.098-.683*(course*j+v-1.995));
   let x=west-.18*random();
   while(x<limit(0)){
     const lo=Math.max(west,x);
     const width=.122+random()*.211;
     x+=width;
     const hi=x;
     x+=random()<.67?.007+.015*random():.055+.077*random();
     const start=-.002+random()*.008;
     if(hi-lo<.02||limit(start)-lo<.009)continue;
     const tone=.84+random()*.30;
     const thick=.004+.0031*random();
     const end=Math.min(course+.007,1.995+(.098-lo)/.683-course*j);
     const point=(u,v,d)=>[u,y+v*.363+d,z-v,u-lo,v-start];
     // The lower edge is slightly uneven. Side and end faces give the
     // lamination real thickness when seen along the rake from the deck.
     const face=[point(lo,start,thick),point(Math.min(hi,limit(start)),start+.0015*(random()-.5),thick)];
     const crossing=1.995+(.098-hi)/.683-course*j;
     if(hi<east&&crossing>start+.002&&crossing<end-.002)face.push(point(hi,crossing,thick));
     face.push(point(Math.min(hi,limit(end)),end,thick));
     if(limit(end)>lo+.0001)face.push(point(lo,end,thick));
     laminate(face,tone,thick);
   }
 }
 // Turn the course around the hip. The steeper pitch has a shorter
 // horizontal exposure and meets the same diagonal metal flashing.
 const span=1.74375,hipCourse=span/14;
 for(let i=0;i<14;i++){
   const low=hipCourse*i,high=low+hipCourse;
   const limit=x=>-1.88650-2.56354*x/span;
   let a=-4.45004;
   while(a<limit(low)-.009){
     const b=Math.min(limit(low),a+.125+random()*.209);
     const thick=.005+.003*random();
     const point=(v,z)=>[east-v,3.4339+.612*v+thick-.005*(v-low)/hipCourse,z,z-a,v-low];
     const top=Math.min(high,span*(-1.88650-a)/2.56354);
     const face=[point(low,a),point(low,b)];
     const corner=span*(-1.88650-b)/2.56354;
     if(corner>low+.001&&corner<top-.001)face.push(point(corner,b));
     if(limit(top)>a+.0001)face.push(point(top,Math.min(b,limit(top))));
     face.push(point(top,a));
     laminate(face,.84+.3*random(),thick+.009);
     a=b+(random()<.76?.014:.078);
   }
 }
 // A folded zinc apron follows the slope below the chimney and slips
 // under the course uphill of it. The boot hides the centre of the apron.
 const apron=(a,v)=>{
   const x=-5.16636+a,z=-1.143+v;
   return [x,2.6116+(.10969-z)*rise/course-.018*Math.max(0,-v-.077)/.139,z,a,v];
 };
 const corners=[apron(-.221,.289),apron(.221,.289),apron(.221,-.226),apron(-.221,-.226)];
 facet(corners,-1,1);
 for(let i=0;i<3;i++){
   const l=corners[(i+3)%4],r=corners[i];
   const hem=([x,y,z,u,v])=>[x,y-.014,z,u,v];
   facet([l,hem(l),hem(r),r],-1,.61);
 }
 for(const s of [-1,1]){
   for(const v of [.218,.072]){
     const face=[];
     for(let j=0;j<8;j++){
       const angle=2*Math.PI*j/8;
       const q=apron(.197*s+.008*Math.cos(angle),v+.008*Math.sin(angle));
       q[1]+=.002;face.push(q);
     }
     facet(face,-2,1);
   }
 }
 const out=new T.BufferGeometry();
 for(const [key,values,size] of [['position',p,3],['normal',n,3],['tab',tab,4]])
   out.setAttribute(key,new T.Float32BufferAttribute(values,size));
 out.setIndex(idx);
 // A packed, mipmapped mix of dark aggregate, mineral flecks and angular
 // variation. Filtering along the pitch prevents shimmer at grazing angles.
 const data=new Uint8Array(512*512*4);
 for(let i=0;i<data.length;i+=4){
    const mineral=random();
    data[i]=mineral<.09?15:random()*179+59;
    data[i+1]=random()*255;
    data[i+2]=random()*255;
    data[i+3]=255;
 }
 const grit=new T.DataTexture(data,512,512);
 grit.wrapS=grit.wrapT=T.RepeatWrapping;grit.magFilter=T.LinearFilter;
 grit.generateMipmaps=true;grit.minFilter=T.LinearMipmapLinearFilter;
 grit.anisotropy=8;grit.needsUpdate=true;
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...env,grit:{value:grit}},
   vertexShader:`attribute vec4 tab;
    varying vec3 wp,slope; varying vec4 cutFace;
    void main(){
       wp=position;slope=normal;cutFace=tab;
       gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,fragmentShader:common+surface});
 return {geometry:out,material};
}
