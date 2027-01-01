import {BoxGeometry} from 'three';
import {moulding} from './yacht-upholstery.js';

const sides=[-1,1],timber=0x5ac6539,edge=0x58a4828,black=0x171e22,ivory=0xe9e6db;
const travel=.592,closed=-2.664,rest=.5;

// Both sightlines meet the same stair treads. From above, only the
// upper run and its handrails are visible through the coachroof.
export function companionSteps(b,inside){
 const rail=inside?0x2cbd0d2:0x3cbd1d5;
 for(let i=inside?0:2;i<6;i++){
   const x=-1.816-i*.127,y=.063+i*.24;
   moulding(b,x,y,0,.236,.059,.662,.013,0x5b46c3c);
   b.box(x-.088,y-.117,0,.047,.221,.664,0x5a46137);
   for(let j=-2;j<=2;j++)b.box(x+.037*j,y+.03,0,.008,.002,.574,0x570361d);
 }
 for(const s of sides){
   b.rod([-1.744,.07,.332*s],[-2.504,1.51,.332*s],.056,0x5a46137,.056,10);
   b.rod([-1.761,.52,.343*s],[-2.553,1.925,.343*s],.021,rail);
   b.rod([-1.761,.52,.343*s],[-1.761,.06,.33*s],.019,rail);
 }
}

// The deck and cabin are separate models. Build both sides of the same
// joinery in hull coordinates. Tuck the cabin trim into the bulkhead and
// keep the exterior hinges clear of the aft vanity.
export function companion(b,inside){
 const steel=inside?0x2d1d4d6:0x3cbd1d5,smoke=inside?0x8344b58:0x21a3548;
 const x=-2.61;
 const screw=(x,y,z)=>b.rod([x,y,z],[x-.002,y,z],.004,steel,.003,8);
 // Raised sill and two independently framed teak doors. The blades lean
 // out at the bottom so water drains towards the cockpit.
 moulding(b,inside?x+.024:x,1.466,0,inside?.09:.139,.048,.747,.009,edge);
 b.box(inside?x+.018:x,1.492,0,inside?.069:.105,.005,.675,steel);
 for(const s of sides){
   const z=.165*s;
   moulding(b,inside?x+.033:x,1.742,.359*s,inside?.067:.133,.545,.058,.009,edge);
   for(const dz of [-.138,.138])
     moulding(b,x,1.743,z+dz,.047,.49,.049,.004,timber);
   for(const y of [1.523,1.963])
     moulding(b,x,y,z,.046,.05,.228,.004,timber);
   for(let i=0;i<11;i++){
     const slat=new BoxGeometry(.01,.043,.232).rotateZ(-.646);
     b.solid(slat.translate(x,1.565+.0356*i,z),i%3?0x59e5932:timber);
   }
   if(!inside)for(const y of [1.566,1.921]){
     b.rod([x-.071,y-.036,.331*s],[x-.071,y+.036,.331*s],.008,steel,.008,12);
     for(const [u,d] of [[.308,.028],[.347,.069]]){
       b.box(x-d,y,u*s,.01,.046,.034,steel);
       for(const dy of [-.013,.013])screw(x-d-.005,y+dy,u*s);
     }
     b.box(x-.046,y,.324*s,.046,.046,.011,steel);
   }
 }
 // Rebate on the passive leaf. Leave a narrow dark reveal at the joint.
 b.box(x-.027,1.743,.003,.009,.49,.027,edge);
 // A turn catch with a keeper at the meeting stiles, accessible on both faces.
 for(const s of sides){
   if(inside&&s<0)continue;
   const at=(d,z)=>[x+s*d,1.868,z];
   b.rod(at(.023,.028),at(.033,.028),.019,steel,.019,22);
   b.rod(at(.033,.028),at(.046,.028),.009,black);
   moulding(b,x+s*.047,1.868,-.004,.011,.016,.086,.004,steel);
   b.box(x+s*.031,1.868,-.029,.019,.027,.025,steel);
 }
 // The runners sit on raised coamings. The slider goes forward into a
 // sea hood under the dodger, with the aft pull remaining outside the hood.
 for(const s of sides){
   const z=.371*s;
   moulding(b,-1.85,1.986,z,1.654,.1,.081,.011,ivory);
   b.box(-1.854,2.038,.35*s,1.626,.007,.033,black);
   b.box(-1.854,2.055,.38*s,1.626,.046,.027,steel);
   b.box(-1.854,2.075,.359*s,1.626,.009,.038,steel);
   for(let i=0;i<5;i++){
     const a=-2.635+i*.144;
     b.rod([a,2.078,.363*s],[a,2.081,.363*s],.005,black);
   }
   b.box(-2.661,2.057,.36*s,.021,.041,.045,black);
 }
 moulding(b,-1.482,2.089,0,.914,.036,.818,.012,ivory);
 b.box(-1.938,2.074,0,.016,.014,.683,black);
 b.box(-1.941,1.993,0,.046,.09,.67,ivory);
 const first=b.count,a=closed+rest*travel;
 moulding(b,a+.398,2.054,0,.796,.021,.718,.006,smoke);
 moulding(b,a+.036,2.034,0,.072,.087,.657,.009,edge);
 moulding(b,a+.037,2.079,0,.075,.028,.674,.008,timber);
 for(const s of sides){
   const y=s>0?2.123:1.983,handle=a+(s>0?.036:.097);
   for(const z of [-.125,.125]){
     b.rod([handle,2.05,z],[handle,y,z],.012,steel,.01,12);
     const seat=s>0?2.093:2.044;
     b.rod([handle,seat-.001*s,z],[handle,seat+.006*s,z],.021,steel,.017,18);
   }
   b.rod([handle,y,-.135],[handle,y,.135],.012,steel,.012,16);
 }
 return {first,end:b.count};
}

// Always translate the original vertices. This also moves the shadow caster,
// which shares the draw geometry, without accumulating drift on repeated taps.
export function slider(geometry,range){
 const p=geometry.attributes.position,{first,end}=range;
 const start=p.array.slice(first*3,end*3);
 let previous=rest;
 return value=>{
   if(previous===value)return false;
   previous=value;
   for(let i=first;i<end;i++)p.setX(i,start[(i-first)*3]+travel*(value-rest));
   p.addUpdateRange(3*first,start.length);
   p.needsUpdate=true;
   return true;
 };
}
export const hatchRest=rest;
export function onHatch(hit,range){
 return hit&&hit.faceIndex*3>=range.first&&hit.faceIndex*3<range.end;
}
