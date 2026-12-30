import * as T from 'three';
import {kenmore} from './lake-traffic.mjs';

// Westlake landing float. Local east is -Z, the ramp runs west to shore.
export function terminal(batch,aircraft,level){
 const {box,quad,rod,ball,finish}=batch(),group=new T.Group();
 const rubber=0x243036,cedar=0xab8963,white=0xedece3,galvanized=0x849497,
   navy=0x132c41,amber=0xf3ad16;
 box(0,.13,0,3.46,.44,66,rubber);
 box(0,.38,0,3.5,.19,66,cedar);
 for(const side of [-1,1]){
   box(side*1.74,.3,0,.09,.19,66,white);
   for(let z=-32;z<33;z+=2){
     box(side*1.77,.27,z,.085,.29,.14,rubber);
     rod([side*1.49,.46,z],[side*1.49,.56,z],.038,galvanized);
     rod([side*1.49,.57,z-.15],[side*1.49,.57,z+.15],.038,galvanized);
   }
 }
 for(let z=-32;z<33;z+=.46)box(0,.477,z,3.25,.009,.032,0x624737);
 for(const z of [-32,-7,6,31]){
   const x=1.42;
   rod([x,-.18,z],[x,1.68,z],.16,rubber);
   rod([x,1.68,z],[x,1.99,z],.18,white,.02);
   box(.93,.76,z-.37,.35,.6,.29,white);
   box(.93,1.11,z-.37,.38,.1,.31,navy);
 }
 // Timber fender rail and the trussed gangway.
 for(let j=0;j<18;j++){
   const y=.5+j*.068;
   box(0,y,33.5+j,2.4,.15,1.02,galvanized);
   for(const s of [-1,1]){
     const x=s*1.16;
     rod([x,y,33+j],[x,y+1.07,33.51+j],.038,white);
     rod([x,y+1.07,33.51+j],[x,y+.068,34+j],.038,white);
   }
 }
 for(const s of [-1,1])rod([s*1.16,1.53,33],[s*1.16,2.76,51],.066,white);
 // Low dark roof, divided lights, yellow fascia and the dock sign.
 box(0,1.01,50,25,1.92,10,0x50483c);
 box(0,3.61,51.2,22,4.1,9.4,0xd7d3c2);
 for(const s of [-1,1]){
   for(let i=0;i<8;i++){
     const z=46.95+i*1.15;
     box(s*11.04,3.82,z,.09,2.52,1.06,0x375565);
     box(s*11.17,3.82,z-.54,.15,2.75,.055,navy);
   }
   quad([0,7.21,44],[0,7.21,57],[s*12.4,5.99,57],[s*12.4,5.99,44],navy);
 }
 for(let x=-10;x<=10;x+=2){
   box(x,3.74,46.39,1.88,2.66,.12,0x375565);
   box(x,3.74,46.24,.064,2.8,.1,white);
 }
 box(0,5.91,50.7,24.7,.43,13.37,navy);
 box(0,5.63,50.7,24.75,.14,13.45,amber);
 // Aim the fascia across the approach so it reads from Fairview.
 const sign=(u,h,depth=0)=>[-14.1+u*.41+depth*.912,h,42.2-u*.912+depth*.41];
 for(const u of [-4.8,4.8])rod(sign(u,.36,.19),sign(u,6.8,.19),.084,navy);
 quad(sign(6.25,4.81),sign(-6.25,4.81),sign(-6.25,6.8),sign(6.25,6.8),amber,true);
 // Windsock and boarding equipment.
 rod([1.39,.43,-6],[1.39,5.9,-6],.05,galvanized);
 for(let i=0;i<5;i++){
   const p=j=>[1.35-j*.32,5.7-j*j*.036,-6-j*.28];
   rod(p(i),p(i+1),.34-i*.043,i%2?white:0xf26619,.297-i*.043);
 }
 for(const z of [-28,-1,29]){
   box(.38,.84,z,1.01,.69,1.43,0xd2d5cb);
   box(.38,1.21,z,1.04,.09,1.48,navy);
   ball(.37,1.47,z,.32,.21,.4,0x69453d);
 }
 group.add(finish());
 // A second Beaver waiting at the same base. Reuse the airframe buffers
 // but keep a motionless propeller and independent opacity.
 const parked=new T.Group();
 for(const m of [aircraft.body,aircraft.prop]){
   const copy=m.clone();
   copy.material=m.material.clone();
   copy.material.uniforms={...m.material.uniforms,fade:{value:1}};
   copy.rotation.x=.72*(m===aircraft.prop);
   parked.add(copy);
 }
 parked.position.set(-3.38,0,15);
 parked.rotation.y=Math.PI/2;
 group.add(parked);
 group.position.set(kenmore.x,level,kenmore.z);
 return group;
}
