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
function slab(b,panel,y,thick,c,bevel=Math.min(.008,thick*.4)){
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

// The vanity bowls roll out over the counter. The galley walls curve
// down from a common stainless sheet under the stone.
const rolled=[[1.075,-.001],[1.07,.002],[1.055,.004],[1.01,.005],[.967,.005],
   [.938,.004],[.911,.001],[.894,-.005],[.888,-.012],[.861,-.098],
   [.849,-.108],[.827,-.118],[.791,-.127],[.74,-.133],[.68,-.136],[.62,-.137],[.58,-.137]];
const pressed=[[1,0],[.982,-.0006],[.97,-.002],[.961,-.005],[.956,-.011],
   [.924,-.114],[.914,-.126],[.895,-.135],[.868,-.142],[.829,-.148],
   [.779,-.152],[.727,-.154],[.672,-.155],[.62,-.155]];
function bowl(b,hole,x,y,z,profile=rolled,finish=brushed){
 // Use the same vertices as the cutting tool, including at the corners.
 const rim=hole.getPoints(12);
 b.skin((u,v)=>{
   const t=u*(rim.length-1),i=Math.min(rim.length-2,Math.floor(t));
   const k=v*(profile.length-1),j=Math.min(profile.length-2,Math.floor(k));
   const [a,h]=profile[j],[e,l]=profile[j+1],f=a+(k-j)*(e-a);
   const pt=rim[i].clone().lerp(rim[i+1],t-i);
   return [x+f*(pt.x-x),y+h+(k-j)*(l-h),z+f*(pt.y-z)];
 },rim.length-1,profile.length-1,finish);
 // A level floor has one normal across the whole pressing. A triangle fan
 // pinched down to the drain splits the reflection into wedges.
 const [scale,depth]=profile.at(-1);
 const floor=new Shape(rim.map(pt=>pt.clone().sub({x,y:z}).multiplyScalar(scale)));
 b.solid(new ShapeGeometry(floor).rotateX(PI/2).translate(x,y+depth,z),finish);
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
   bowl(b,hole,x,y,z,rolled,0x2c2c9ca);
 }
 slab(b,panel,y,thick,c);
}

// The double sink is set across the clipped corner. Work in the sink's
// frame, with positive u toward the small bowl and v toward the faucet.
export function galleyCounter(b,points,y){
 const a=.595,c=cos(a),s=sin(a),thick=.026;
 const at=(u,v)=>[-.945+s*u+c*v,-.974+c*u-s*v];
 const cut=(path,u,w,d,r)=>contour(path,rectangle(u,0,w,d).map(([x,z])=>at(x,z)),r);
 const top=contour(new Shape(),points,.045);
 top.holes.push(cut(new Path(),0,.62,.312,.039));
 // Removable worktop panel by the aisle. Cut through the stone so
 // the finger hole and the narrow reveal have real depth.
 const lip=(path,w,d)=>contour(path,rectangle(-.691,-.251,w,d),.036);
 top.holes.push(lip(new Path(),.413,.443));
 slab(b,top,y,thick,stone);
 const cover=lip(new Shape(),.39,.42);
 const pull=new Path();
 pull.absarc(-.691,-.12,.017,0,2*PI,false);
 cover.holes.push(pull);
 slab(b,cover,y,thick,stone,.002);
 b.box(-.691,y-thick-.022,-.251,.425,.017,.451,black);

 // The lip hides the flange. Eight millimetres of sheet remain between
 // the two radiused pressings, so the divider stays below the worktop.
 const sheet=cut(new Shape(),0,.664,.356,.049);
 const stainless=0x2aeb7bd;
 for(const [u,w] of [[-.134,.36],[.184,.26]]){
   const hole=cut(new Path(),u,w,.32,.038),[x,z]=at(u,0);
   sheet.holes.push(hole);
   bowl(b,hole,x,y-thick,z,pressed,stainless);
 }
 b.solid(new ShapeGeometry(sheet,12).rotateX(PI/2).translate(0,y-thick,0),stainless);
 const [x,z]=at(.018,.231);
 galleyMixer(b,x,y,z,a-.54);
}

// The pull-out head sits in an inclined chrome socket. The single curved
// lever above the barrel is separate from the spout.
function galleyMixer(b,x,y,z,angle){
 const pos=(reach,h)=>[x-reach*cos(angle),y+h,z+reach*sin(angle)];
 const collar=(h,H,r,R,c=steel)=>post(b,x,y+h,z,H-h,r,c,R,28);
 collar(0,.004,.035,.035,black);
 collar(.004,.013,.035,.028);
 collar(.013,.08,.028,.026);
 collar(.08,.083,.025,.025,black);
 collar(.083,.099,.026,.024);
 // A ring perpendicular to the bend keeps the polished highlight
 // continuous around the handle and the elbow of the spray head.
 const ring=(u,d,h,r,slope)=>{
   const side=r*sin(2*PI*u),rise=r*cos(2*PI*u);
   const p=pos(d-rise*sin(slope),h+rise*cos(slope));
   return [p[0]+side*sin(angle),p[1],p[2]+side*cos(angle)];
 };
 b.skin((u,v)=>{
   const t=v*PI/2;
   return ring(u,.09*(1-cos(t)),.099+.065*sin(t),.009+.015*(1-v)**2,PI/2-t);
 },24,16,steel);
 b.ball(...pos(.09,.164),.01,.009,.009,steel);

 const slope=Math.atan(.596),start=.097,bend=.18,radius=.032;
 const height=d=>.037+.596*d;
 const seat=(d,D,r,R,c)=>b.rod(pos(d,height(d)),pos(D,height(D)),r,c,R,28);
 seat(.012,.093,.021,.018,steel);
 seat(.093,start,.017,.017,black);
 const face=-1.19,dx=bend+radius*sin(slope),dy=height(bend)-radius*cos(slope);
 b.skin((u,v)=>{
   const t=2*v-1;
   if(t<0){
     const d=bend+(bend-start)*t;
     return ring(u,d,height(d),.022+.004*t,slope);
   }
   const a=slope+(face-slope)*t;
   return ring(u,dx-radius*sin(a),dy+radius*cos(a),.022+.002*t,a);
 },28,28,steel);
 b.ball(...pos(dx,dy+radius+.022),.012,.004,.009,black);
 const nozzle=d=>pos(dx-radius*sin(face)+d*cos(face),dy+radius*cos(face)+d*sin(face));
 b.rod(nozzle(0),nozzle(.003),.024,black,.023,28);
 b.rod(nozzle(.003),nozzle(.008),.023,steel,.022,28);
 b.rod(nozzle(.008),nozzle(.009),.018,brushed,.018,28);
}

// The two vanities have a short mixer with opposed, colour-coded knobs.
export function tap(b,x,y,z){
 moulding(b,x,y+.009,z,.153,.016,.047,.007,steel);
 post(b,x,y+.015,z,.036,.026,steel,.022,22);
 for(const s of sides){
   const at=d=>[x+s*d,y+.041,z-.34*d];
   b.rod(at(.009),at(.061),.017,steel,.017,16);
   b.rod(at(.057),at(.079),.028,steel,.024,8);
   b.rod(at(.079),at(.081),.016,milk,.016,18);
   b.rod(at(.081),at(.083),.008,s>0?0xa3211b:0x234b84,.008,16);
 }
 b.tube(t=>[x,y+.043+.032*sin(PI*t),z-.067*(1-cos(PI*t))],28,.013,steel,16);
 post(b,x,y+.022,z-.134,.025,.015,steel,.015,20);
 post(b,x,y+.021,z-.134,.002,.011,brushed);
}

// Arched teak door casing with a raised, curved sill. Keep the opening
// unobstructed so the passage can be seen from either end of the boat.
export function bulkhead(b,x,z,width,span,top=1.87,starboard=span,sill=.034,stairs=false){
 for(const s of sides){
   const edge=z+s*width/2,w=(s>0?starboard:span)-s*edge;
   if(stairs&&s<0){
     b.box(x,.66,edge-w/2,.061,1.46,w,teak);
     b.box(x,1.424,0,.061,.068,.675,teak);
     b.box(x,1.705,-(span+.343)/2,.061,.63,span-.343,teak);
     b.box(x,1.705,(edge+.343)/2,.061,.63,edge-.343,teak);
   }else b.box(x,.95,edge+s*w/2,.061,2.14,w,teak);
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
