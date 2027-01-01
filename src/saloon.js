import {companion,companionSteps} from './companionway.js';
import {cabinCanvas} from './tinuviel.js';
import {fitCabin} from './cabin-detail.js';
import {sleepingCabins} from './staterooms.js';
import {cushion,moulding,pillow} from './yacht-upholstery.js';
import {outlet} from './cabin-electrics.js';
import {marineBatch} from './lake-models.js';
import {teak,light,trim,steel,brushed,milk,navy,linen,glow,black,sides,post,counter,rectangle,bulkhead,extinguisher} from './cabin-joinery.js';

const {PI,sin,cos}=Math;
// The teak and holly planks run all the way through both open doorways.
function sole(b){
 b.box(.08,-.144,0,10.02,.08,3.76,trim);
 for(let i=-14;i<=14;i++){
   const z=.114*i;
   b.box(.08,-.094,z,10.02,.025,.109,i%3?0x58e5734:0x59b603b);
   b.box(.08,-.095,z+.057,10.02,.025,.005,0xf6dca2);
 }
 for(const [x,z,w,d] of [[.29,.285,1.22,.46],[1.38,.285,.91,.46],[-1.34,.17,.67,.8],[2.84,.171,1.19,.456]]){
   for(const s of sides){
     b.box(x,-.081,z+s*d/2,w,.002,.004,trim);
     b.box(x+s*w/2,-.081,z,.004,.002,d,trim);
     post(b,x+s*(w/2-.079),-.081,z,.002,.017,0x261910);
   }
 }
}

// Inward-sloping liner and tapered, radiused portlights. The middle of
// each frame is open to the animated surroundings and casts a real shadow.
function ports(b,s){
 const pos=(x,y,inset=0)=>[x,y,s*(1.57-(y-1.34)*.52-inset)];
 // Two opening ports over the galley and two long fixed panes to
 // each side of the saloon. The aft head has its own pair to starboard.
 const bays=[-2.61,-1.041,-.046,1.037,1.94];
 if(s>0)b.quad(pos(-1.19,1.34),pos(bays[2],1.34),pos(bays[2],1.875),pos(-1.19,1.875),milk);
 for(let i=s>0?2:0;i<4;i++){
   const l=bays[i],r=bays[i+1],x=[-1.56,-.54,.53,1.49][i],w=[.401,.401,.567,.496][i];
   const a=t=>2*PI*(t+.5/48);
   const edge=(t,f,d)=>{
     const u=cos(a(t)),v=sin(a(t)),h=.128-f;
     const dx=(w-.153)*Math.sign(u)+(.062-f)*u;
     const dy=.064*Math.sign(v)+(.064-f)*v;
     const cut=i===3?.173*(dx>0?1:0)*(dy+h)/(2*h):0;
     return pos(x+dx-cut,1.61+dy-.071*dx*(i===3?1:0),d);
   };
   b.skin((u,v)=>{
     // Meet the adjacent panels all the way into the corners.
     const q=cos(2*PI*u),h=sin(2*PI*u),m=Math.max(Math.abs(q),Math.abs(h));
     const p=pos(.5*(r+l+(r-l)*q/m),1.61+.265*h/m);
     return edge(u,-.01,0).map((k,i)=>k+v*(p[i]-k));
   },48,1,milk);
   for(const [f,g,d,e,c] of [[-.01,0,0,.01,steel],[0,.021,.01,.016,0x9b9c96],[.021,.032,.016,.01,black],[.032,.037,.01,-.046,steel]])
     b.skin((u,v)=>edge(u,f+(g-f)*v,d+(e-d)*v),48,1,c);
   if(i<2)for(const dx of [-.17,.17])for(const h of [1.51,1.71]){
     b.rod(pos(x+dx,h,.014),pos(x+dx,h,.04),.014,black);
     b.rod(pos(x+dx,h,.04),pos(x+dx,1.61+.05*Math.sign(h-1.61),.05),.009,black);
   }
   b.rod(pos(l,1.818,.051),pos(r,1.818,.051),.012,milk);
   if(i>1)for(const dx of [-.294,.294]){
     b.rod(pos(x+dx,1.438),pos(x+dx,1.438,.024),.008,milk);
     b.rod(pos(x+dx,1.438,.024),pos(x+dx+.024,1.445,.024),.006,milk);
   }
 }
}
function overhead(b){
 for(const s of sides){
   b.box(-.34,1.995,.804*s,4.56,.08,.842,milk);
   b.box(-.34,1.914,1.234*s,4.56,.142,.175,milk);
   const start=s>0?-1.19:-2.62,mid=(start+1.94)*.5;
   b.box(mid,.608,1.586*s,1.94-start,1.502,.08,teak);
   b.box(mid,1.344,1.487*s,1.94-start,.076,.199,milk);
   b.rod([start,1.377,1.38*s],[1.91,1.377,1.38*s],.036,light,.036,16);
   ports(b,s);
   for(let i=-2;i<=1;i++){
     const x=i*1.135;
     post(b,x,1.945,.57*s,.018,.065,steel);
     post(b,x,1.94,.57*s,.011,.051,glow);
     for(const z of [.772,.934])post(b,x,1.948,z*s,.01,.048,0xe4decd);
   }
 }
 for(const [l,r] of [[-1.94,-.989],[-.301,.534],[1.222,1.94]])b.box((l+r)/2,1.995,0,r-l,.08,.77,milk);
 for(const x of [-.645,.878]){
   for(const s of sides){
     moulding(b,x+.342*s,1.956,0,.055,.077,.762,.016,milk);
     moulding(b,x,1.956,.37*s,.716,.077,.055,.016,milk);
     b.rod([x+.099*s,1.916,.313],[x+.099*s,1.93,.36],.018,black);
     b.rod([x+.099*s,1.916,.313],[x+.099*s,1.916,.237],.011,black);
   }
 }
}
const lockerX=i=>-2.351+i*.446;
export const stemware=[.753,.857,.961,1.065];
export const cupboards=[lockerX(3),lockerX(4)],glassZ=-1.421;
function chinaLocker(b,x){
 // Recessed shelves with a full depth behind the four glazed lights.
 b.box(x,1.083,-1.53,.445,.302,.02,trim);
 for(const t of sides){
   b.box(x+t*.211,1.083,-1.467,.023,.302,.114,teak);
   moulding(b,x+t*.195,1.086,-1.399,.05,.285,.033,.006,teak);
   moulding(b,x,1.086+t*.126,-1.399,.34,.033,.033,.005,teak);
 }
 b.box(x,1.085,-1.472,.402,.012,.11,light);
 b.box(x,1.086,-1.403,.34,.016,.03,light);
 for(const y of [1.027,1.145])b.box(x,y,-1.403,.016,.102,.03,light);
 for(const t of sides)for(const high of [false,true]){
   const a=x+t*.089,y=high?1.091:.936,z=-1.474;
   const c=high?0x8599097:0x8f0efdf,h=high?.084:.105;
   post(b,a,y,z,h,.034,c,.043,24);
   post(b,a,y+h-.007,z,.008,.044,milk,.044,24);
   post(b,a,y+h+.001,z,.001,.039,high?0x356469:0xb2afa0,.039,24);
   b.tube(u=>[a+t*(.037+.025*sin(PI*u)),y+.54*h+.027*cos(PI*u),z],12,.0055,c,8);
 }
}
function shelf(b,s){
 // The shallow port lockers leave room to reach the back of the sink.
 const inset=s<0?.1:0,z=s*(1.424+inset/2),rail=s*(1.275+inset);
 const start=s>0?-1.24:-2.57,lower=s>0?-.04:start;
 moulding(b,(start+1.9)/2,1.26,z,1.9-start,.055,.29-inset,.018,teak);
 moulding(b,(1.9+lower)/2,.91,z,1.9-lower,.051,.29-inset,.014,light);
 for(const y of [.93,1.275])b.rod([y<1?lower:start,y,rail],[1.89,y,rail],.024,light,.024,16);
 for(let i=0;i<10;i++){
   const x=lockerX(i);
   if(i===7||i===8||(s===1&&i<9))continue;
   if(cupboards.includes(x)){
     chinaLocker(b,x);
     continue;
   }
   b.box(x,1.078,z,.445,.309,.23-inset,trim);
   // The socket beside the glass doors is on a fixed strip of teak.
   const stile=i===5?.108:0;
   if(stile){
     moulding(b,x-.167,1.079,-1.399,stile,.302,.033,.005,teak);
     outlet(b,x-.167,1.044,-1.3825,0,1,true);
   }
   const width=.44-stile,centre=x+stile/2;
   moulding(b,centre,1.079,(1.299+inset)*s,width,.302,.033,.013,teak);
   if(!i)continue; // microwave recess
   const handle=centre+(i%2&&i!==9?1:-1)*(width/2-.048);
   b.rod([handle,1.07,rail+.01*s],[handle,1.07,rail-.009*s],.012,steel,.015,16);
   b.ball(handle,1.07,rail-.01*s,.015,.015,.009,steel);
 }
 post(b,s<0?1.176:.967,.925,z,.325,.008);
 if(s>0){
   // Short return beside the navigation station, with the socket
   // facing the books and the dark controls facing the settee.
   moulding(b,.05,1.084,1.422,.184,.30,.257,.009,teak);
   outlet(b,.142,1.054,1.416,1,0);
   moulding(b,.076,1.023,1.291,.08,.066,.013,.004,black);
   for(const t of sides){
     b.box(.076+t*.017,1.03,1.283,.024,.012,.006,milk);
     b.box(.076+t*.017,1.011,1.282,.014,.012,.01,0x555b5d);
   }
   moulding(b,-.005,1.015,1.287,.051,.057,.018,.005,milk);
   // Cruising guides in the open bay above the starboard settee.
   const colors=[0x265b6d,0xede1c2,0x15253c,0xb94f38,0x3c7095,0xe0daca,0x29324a];
   for(let i=0;i<19;i++){
     const x=.594+i*.041+(i>8?.067:0),h=.188+.083*sin(i*7.3)**2;
     b.box(x,.935+h/2,1.42,.04,h,.171,colors[i%7]);
     for(const t of [.034,.046,h-.028])b.box(x,.935+t,1.333,.032,.005,.003,0xefd695);
   }
 }else{
   outlet(b,.63,1.045,-1.546,0,1);
   b.box(.909,1.228,-1.453,.442,.026,.165,trim);
   // Pairs of narrow lips support the clear stems by their feet.
   for(const x of stemware)for(const t of sides){
     const rail=x+.026*t;
     b.box(rail,1.202,-1.443,.022,.006,.127,brushed);
     post(b,rail,1.204,-1.499,.016,.004);
   }
 }
}
function readingLights(b,s){
 // The starboard speaker sits aft by the chart desk, clear of the TV.
 const z=1.195*s,wall=s>0?-1.166:1.898;
 moulding(b,wall+.085*s,1.294,z,.131,.162,.211,.033,black);
 moulding(b,wall+.154*s,1.294,z,.014,.14,.19,.007,0x3262a2d);
 b.box(wall+.163*s,1.27,z,.005,.009,.024,0xd3bc82);
 b.rod([wall,1.24,z],[wall+.099*s,1.198,z],.019,black);
 const x=1.459;
 post(b,x,1.269,z,.034,.032);
 b.rod([x,1.29,z],[x,1.35,1.443*s],.014,steel);
 b.rod([x,1.274,z],[x-.052,1.201,z-.065*s],.019,steel,.033,16);
 b.rod([x-.052,1.201,z-.065*s],[x-.053,1.199,z-.066*s],.026,milk,.026,16);
}
function dinette(b){
 const pad=(x,y,z,l,h,d,axis)=>cushion(b,x,y,z,l,h,d,navy,0x293b52,axis);
 // The port returns are long enough for the table to sit athwartships.
 b.box(.745,.071,-1.068,2.275,.303,.793,teak);
 for(const x of [-.107,1.602]){
   b.box(x,.071,-.32,.57,.303,.704,teak);
   pad(x,.311,-.31,.569,.18,.746);
   for(const t of sides)pad((x<0?-.311:1.801)+Math.sign(x)*t*.009,.628+t*.13,-.565,.158,.265,1.275,'x');
 }
 for(let i=0;i<3;i++){
   const x=-.001+i*.744;
   pad(x,.309,-1.056,.746,.178,.746);
   for(const t of sides)pad(x,.628+t*.13,-1.288-t*.009,.752,.265,.192,'z');
 }
 // The opposing settee has two broad cushions and upholstered arms.
 moulding(b,.921,.007,1.079,1.864,.176,.732,.028,teak);
 moulding(b,.921,.153,1.049,1.734,.196,.802,.051,navy);
 for(const x of [.498,1.35]){
   pad(x,.334,1.028,.856,.175,.741);
   pad(x,.624,1.31,.853,.51,.202,'z');
 }
 for(const x of [.003,1.84])pad(x,.366,1.031,.15,.65,.816,'x');
 for(const [x,z,angle,motif] of [[.336,1.114,-.12,4],[.737,1.097,.08,3],
   [1.526,1.1,.09,0],[1.13,1.064,-.1,1],
   [-.026,-1.048,.17,2],[1.531,-1.059,-.21,0]])
   pillow(b,x,.591,z,.376,angle,linen,0xb5ac91,motif);
 for(const z of [-.527,-.145]){
   post(b,.747,-.081,z,.049,.124,steel,.071,28);
   post(b,.747,-.034,z,.388,.051);
   post(b,.747,.354,z,.288,.043);
   for(const h of [.077,.319,.35,.615])post(b,.747,h,z,.022,.056);
   b.rod([.747,.32,z],[.665,.32,z],.012,steel);
   b.ball(.665,.32,z,.019,.019,.019,black);
   post(b,.747,.626,z,.029,.068,steel,.093,24);
 }
 counter(b,rectangle(.747,-.571,.88,1.238),.71,.067,trim,[],.131);
 counter(b,rectangle(.747,-.571,.861,1.218),.728,.032,0xdbc7640,[],.129);
 for(const z of [-.929,-.211])moulding(b,.747,.731,z,.592,.005,.394,.002,0xccfc3ab);
 b.box(.747,.7281,-.571,.861,.0007,.002,trim);
 // Coiled wicker centrepiece.
 post(b,.747,.728,-.572,.016,.082,trim,.096,32);
 for(let j=0;j<9;j++)b.tube(t=>{
   const a=t*2*PI,r=.087+.005*j+.0025*sin(24*a+PI*j);
   return [.747+r*cos(a),.74+j*.008,-.572+r*sin(a)];
 },76,.005,j%2?teak:0x5ab7b4c);
 post(b,-.334,-.081,.094,2.064,.027);
 for(const y of [-.081,1.924])post(b,-.334,y,.094,.032,.057);
}
function companionway(b){
 bulkhead(b,-2.585,.636,.518,1.72,1.818,.923,.034,true);
 cabinCanvas(b);
 companionSteps(b,true);
 moulding(b,-2.541,.855,-.701,.05,1.794,.533,.018,trim);
 moulding(b,-2.517,.855,-.701,.034,1.752,.5,.014,light);
 b.ball(-2.491,.838,-.524,.019,.019,.019,steel);
 moulding(b,-1.502,-.073,.182,.434,.017,.901,.008,0x3253f5a);
 extinguisher(b,-.473,-.0815,.106);
}
export function cabinGeometry(){
 const b=marineBatch();
 sole(b);overhead(b);
 bulkhead(b,1.929,.339,.56,1.65);
 companionway(b);
 for(const s of sides){shelf(b,s);readingLights(b,s);}
 dinette(b);fitCabin(b);sleepingCabins(b);
 const hatch=companion(b,true);
 const geometry=b.geometry();
 geometry.userData.hatch=hatch;
 return geometry;
}
