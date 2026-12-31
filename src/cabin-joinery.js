import {Shape,Path,ShapeGeometry,ExtrudeGeometry} from 'three';
import {moulding} from './yacht-upholstery.js';

// Fittings shared by the galley, the forward vanity and both heads.
// The high byte selects a finish in cabin.glsl.
export const teak=0x5a46137,light=0x5b46c3c,trim=0x570361d,steel=0x2cbd0d2,
 brushed=0x11ced4d7,brass=0x6d19d54,milk=0xf1eadb,stone=0x9f7efdd,black=0x131b22,navy=0xa314967,
 linen=0x3faf5e9,glow=0x4fff4df,sides=[-1,1];
const {PI,sin,cos}=Math;
export function post(b,x,y,z,h,r,c=steel,top=r,n=16){
 b.rod([x,y,z],[x,y+h,z],r,c,top,n);
}

// Follow a closed outline with a common fillet on either side of each vertex.
function contour(path,points,r){
 const corner=(i,dir)=>{
   const [x,z,rad=r]=points[i],[a,d]=points[(i+dir+points.length)%points.length];
   const k=Math.min(.49,rad/Math.hypot(a-x,d-z));
   return [x+(a-x)*k,z+(d-z)*k];
 };
 path.moveTo(...corner(0,-1));
 points.forEach(([x,z],i)=>{
   if(i)path.lineTo(...corner(i,-1));
   path.quadraticCurveTo(x,z,...corner(i,1));
 });
 path.closePath();
 return path;
}
export function rectangle(x,z,w,d){
 return sides.flatMap(s=>sides.map(t=>[x+s*w/2,z+s*t*d/2]));
}
function slab(b,panel,y,thick,c){
 const bevel=Math.min(.008,thick*.4);
 b.solid(new ExtrudeGeometry(panel,{depth:thick-2*bevel,curveSegments:12,bevelSegments:3,
   bevelSize:bevel,bevelThickness:bevel}).rotateX(PI/2).translate(0,y-bevel,0),c);
}
// A hollow extrusion lets the cupboard walls, worktop and raised wooden
// edge follow the same bends without filling the space under the sinks.
export function surround(b,outer,inner,y,h,c){
 const panel=contour(new Shape(),outer,.045);
 panel.holes.push(contour(new Path(),inner,.045));
 slab(b,panel,y,h,c);
}

function bowl(b,hole,x,y,z){
 // Use the same vertices as the cutting tool, including at the corners.
 // The rolled lip clears the slab's 8 mm bevel before descending.
 const rim=hole.getPoints(12);
 const profile=[[1.075,-.001],[1.07,.002],[1.055,.004],[1.01,.005],[.967,.005],
   [.938,.004],[.911,.001],[.894,-.005],[.888,-.012],[.861,-.098],
   [.849,-.108],[.827,-.118],[.791,-.127],[.74,-.133],[.68,-.136],[.62,-.137],[.58,-.137]];
 b.skin((u,v)=>{
   const t=u*(rim.length-1),i=Math.min(rim.length-2,Math.floor(t));
   const k=v*(profile.length-1),j=Math.min(profile.length-2,Math.floor(k));
   const [a,h]=profile[j],[e,l]=profile[j+1],f=a+(k-j)*(e-a);
   const pt=rim[i].clone().lerp(rim[i+1],t-i);
   return [x+f*(pt.x-x),y+h+(k-j)*(l-h),z+f*(pt.y-z)];
 },rim.length-1,profile.length-1,brushed);
 // A level floor has one normal across the whole pressing. A triangle fan
 // pinched down to the drain splits the reflection into wedges.
 const [scale,depth]=profile.at(-1);
 const floor=new Shape(rim.map(pt=>pt.clone().sub({x,y:z}).multiplyScalar(scale)));
 b.solid(new ShapeGeometry(floor).rotateX(PI/2).translate(x,y+depth,z),brushed);
 const base=y+depth;
 post(b,x,base-.001,z,.004,.036,steel,.033,32);
 post(b,x,base+.003,z,.001,.026,black,.026,32);
 post(b,x,base+.004,z,.002,.007,steel);
 for(let j=0;j<4;j++){
   const dx=.027*cos(j*PI/4),dz=.027*sin(j*PI/4);
   b.rod([x-dx,base+.004,z-dz],[x+dx,base+.004,z+dz],.0019,steel);
 }
}

// Top height includes the eased lip. Cut out each sink before pressing it.
export function counter(b,points,y,thick,c=stone,basins=[],r=.045){
 const panel=contour(new Shape(),points,r);
 for(const [x,z,w,d,angle=0,oval=false] of basins){
   const at=([u,v])=>[x+u*cos(angle)-v*sin(angle),z+v*cos(angle)+u*sin(angle)];
   const hole=new Path();
   if(oval)hole.absellipse(x,z,w/2,d/2,0,2*PI,false,angle);
   else contour(hole,rectangle(0,0,w,d).map(at),.054);
   panel.holes.push(hole);
   bowl(b,hole,x,y,z);
 }
 slab(b,panel,y,thick,c);
}

export function tap(b,x,y,z,dx,dz,height=.066,lift=0){
 const pos=(t,h)=>[x+t*dx,y+h,z+t*dz];
 post(b,x,y,z,.009,.037,steel,.036,24);
 post(b,x,y+.009,z,.045,.029,steel,.026,24);
 if(lift)post(b,x,y+.054,z,lift,.016,steel,.016,24);
 b.tube(t=>pos(.5-.5*cos(t*PI),.054+lift+height*sin(t*PI)),32,.015,steel,16);
 post(b,x+dx,y+.022+lift,z+dz,.036,.019,steel,.018,24);
 post(b,x+dx,y+.019+lift,z+dz,.004,.016,brushed);
 b.rod(pos(0,.039),lift?pos(-.46,.083):[x-.064,y+.074,z-.005],.009,steel,.013,16);
}

// Arched teak door casing with a raised, curved sill. Keep the opening
// unobstructed so the passage can be seen from either end of the boat.
export function bulkhead(b,x,z,width,span,top=1.87,starboard=span,sill=.034){
 for(const s of sides){
   const edge=z+s*width/2,w=(s>0?starboard:span)-s*edge;
   b.box(x,.95,edge+s*w/2,.061,2.14,w,teak);
   moulding(b,x,top/2-.062,edge+s*.021,.099,top-.005,.061,.022,trim);
   for(const h of [.25,.96,1.55])post(b,x-.049,h,edge+.015*s,.064,.009);
 }
 for(const high of [true,false]){
   const edge=u=>(high?top:sill)-(high?.096:.069)*(2*u-1)**2;
   const at=(u,y,dx)=>[x+dx,y,z+width*(u-.5)];
   for(const s of sides)b.skin((u,v)=>at(u,edge(u)*(1-v)+v*(high?2.02:-.137),s*.031),28,1,teak);
   b.skin((u,v)=>at(u,edge(u),.062*(v-.5)),28,1,high?teak:steel);
   for(const s of sides)b.tube(t=>at(t,edge(t)+(high?.013:-.009),s*.035),28,high?.019:.009,high?trim:steel,8);
 }
}
export function extinguisher(b,x,y,z){
 post(b,x,y,z,.291,.05,0x8f4efe5);
 post(b,x,y+.29,z,.039,.05,0x8f4efe5,.018);
 post(b,x,y+.325,z,.047,.019,black);
 post(b,x,y+.074,z,.137,.051,0xad2b20);
 for(const h of [.05,.222])post(b,x,y+h,z,.014,.052,black);
 b.box(x+.027,y+.37,z,.11,.013,.026,black);
 b.tube(t=>[x-.064*sin(t*PI*.58),y+.347-.2*t*t,z],10,.008,black);
}
