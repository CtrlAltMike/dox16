import {moulding} from './yacht-upholstery.js';
import {black,milk,brushed,steel,sides} from './cabin-joinery.js';

const rocker=0xfffcf2,recess=0xbcb8aa,ivory=0xe9e1cc;

// Mount on a flat face of the joinery. u runs to the viewer's right,
// v runs up and d is the distance out from the wood or liner.
function panel(b,x,y,z,nx,nz){
 const point=(u,v,d)=>[x+nz*u+nx*d,y+v,z-nx*u+nz*d];
 const rect=(u,v,d,w,h,t,c,r=0)=>{
   const at=point(u,v,d);
   if(r)moulding(b,...at,nx?t:w,h,nx?w:t,r,c);
   else b.box(...at,nx?t:w,h,nx?w:t,c);
 };
 const disc=(u,v,d,t,r,c)=>b.rod(point(u,v,d),point(u,v,d+t),r,c,r,16);
 return {rect,disc};
}

export function lightSwitch(b,x,y,z,nx,count=1){
 const {rect}=panel(b,x,y,z,nx,0);
 if(count===2){
   rect(0,0,.005,.099,.122,.012,milk,.005);
   for(const u of [-.019,.019]){
     rect(u,0,.012,.033,.055,.006,recess,.003);
     rect(u,.002,.016,.028,.045,.008,rocker,.002);
   }
 }else{
   rect(0,0,.002,.046,.086,.012,milk,.005);
   rect(0,0,.01,.029,.055,.009,recess,.004);
   rect(0,.007,.015,.025,.034,.005,rocker);
 }
}

// Ivory duplex face with dark blade slots and ground holes. The galley
// unit has the two extra test and reset buttons between the sockets.
export function outlet(b,x,y,z,nx,nz,gfci=false){
 const {rect,disc}=panel(b,x,y,z,nx,nz);
 rect(0,0,.004,.076,.118,.01,ivory,.004);
 rect(0,0,.009,.038,.078,.003,0x938c7b);
 rect(0,0,.011,.035,.075,.003,milk);
 for(const s of sides){
   disc(0,.048*s,.008,.002,.0026,steel);
   const h=s*(gfci?.024:.019);
   rect(-.0064,h+.004,.0127,.0027,.009,.001,black);
   rect(.0064,h+.004,.0127,.0027,.007,.001,black);
   disc(0,h-.008,.012,.0014,.0029,black);
   if(gfci)rect(0,s*.005,.014,.015,.007,.004,s>0?recess:0xd6cdbb);
 }
}

export function vanityControls(b,x,y,z){
 const {rect,disc}=panel(b,x,y,z,1,0);
 // Pale splash cover and push button just beneath the counter lip.
 rect(0,0,.004,.106,.08,.011,milk,.005);
 rect(0,0,.011,.088,.062,.005,ivory,.002);
 rect(0,.029,.016,.089,.007,.007,rocker);
 rect(0,-.027,.016,.038,.009,.007,rocker);
 disc(-.096,0,0,.008,.033,ivory);
 disc(-.096,0,.007,.006,.024,recess);
 disc(-.096,0,.012,.006,.021,milk);
 rect(.087,0,.003,.033,.04,.008,black,.003);
 // Dark control lower on the moulded corner, bordered in satin metal.
 rect(.096,-.148,-.002,.065,.07,.012,brushed,.004);
 rect(.096,-.148,.005,.056,.058,.007,black,.003);
 for(const v of [-.161,-.135])rect(.096,v,.009,.038,.004,.002,0x888c89);
}

export function galleyControls(b){
 const {rect}=panel(b,-.696,.644,-.004,0,1);
 rect(0,0,.004,.091,.106,.011,milk,.004);
 rect(0,0,.012,.041,.066,.008,recess,.003);
 rect(0,.002,.016,.035,.059,.008,rocker,.003);
 rect(.126,0,.006,.142,.102,.016,black,.006);
 rect(.126,.013,.015,.104,.035,.005,0x354345);
 for(let i=-2;i<=2;i++)rect(.126+i*.021,-.023,.016,.015,.009,.005,0x939992);
}

export function berthControls(b){
 // Both ends of the aft bulkhead are visible from the berth. The fan
 // control has a dark surround, unlike the ivory panel over the vent.
 const fan=panel(b,-4.7955,1.03,1.118,1,0);
 fan.rect(0,0,.006,.087,.114,.014,black,.005);
 fan.rect(.029,0,.015,.009,.091,.007,steel);
 for(const s of sides){
   fan.rect(-.009,s*.021,.014,.029,.026,.005,ivory);
   fan.rect(-.007,s*.021,.018,.018,.015,.005,0x363634);
 }
 const {rect,disc}=panel(b,-4.7955,1.004,-1.019,1,0);
 rect(0,0,.005,.111,.179,.013,milk,.005);
 for(const u of [-.024,.024]){
   disc(u,-.044,.01,.006,.021,black);
   disc(u,-.044,.016,.004,.016,steel);
   disc(u,-.044,.02,.004,.011,0x423a34);
   rect(u,.014,.013,.036,.029,.007,black);
   rect(u,.015,.017,.023,.016,.006,0x484139);
   disc(u,.058,.011,.003,.005,black);
   disc(u,.058,.014,.007,.0035,steel);
 }
 rect(0,.058,.013,.032,.016,.005,black);
}
