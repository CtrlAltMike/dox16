import {slider} from './companionway.js';
import * as T from 'three';
import {tinuviel,tinuvielMaps} from './tinuviel.js';
import {lightField} from './yacht-probes.js';
import {tinuvielIndex} from './lake-traffic.mjs';
import {patrolBoat,patrolGraphics} from './harbor-patrol.js';
import {bowWater} from './bow-water.js';
import {winch,coiledLine,fender} from './deck-hardware.js';

// Material IDs travel in the spare UV channel on unprinted surfaces.
// Each hull, rig and crew shares a draw. The pilothouse glazing draws last.
const glass=0x2325472,steel=0x3a1b0b2,gelcoat=c=>0x4000000+c,teak=0x5914f28,
  ivory=0xf8f4df,white=0xfcfdff,rubber=0x0e161e,navy=0x12263f,canvas=0x1b374d,
  brass=0xd9a14f,rope=0xe6dbbc,orange=0xff5311,red=0xcb2426,green=0x198851,
  sides=[-1,1],pi=Math.PI;
const curve=(b,fn,n,r,c)=>{
 let p=fn(0);
 for(let i=1;i<=n;i++){
   const q=fn(i/n);
   b.rod(p,q,r,c,r,5);p=q;
 }
};
function hoop(b,x,y,z,r,tube,c,axis='x'){
 const point=t=>axis==='x'?[x,y+r*Math.cos(t),z+r*Math.sin(t)]:[x+r*Math.sin(t),y+r*Math.cos(t),z];
 for(let i=0;i<24;i++)b.rod(point(i*pi/12),point((i+1)*pi/12),tube,
   c===orange&&i%6===0?white:c,tube,6);
}

// Lay out the topsides between a hollow entry and a transom. Each boat
// has a different sheer, flare, overhang and waterline beam.
function hull(b,id){
 const motor=id===0,classic=id===2;
 const L=[5.8,5.65,6.45][id],paint=gelcoat([0x083b42,0x102c58,0xefe6ca][id]);
 const rim=classic?teak:ivory,cap=motor||classic?teak:steel;
 const sheer=u=>(motor?1.02:.87)+(motor?.64:.44)*u**4+(classic?.41:.16)*(1-u)**4;
 const beam=u=>[1.94,1.82,1.76][id]*([.87,.63,.29][id]+[.15,.39,.72][id]*Math.sin(pi*u))*
   (1-u**[5.15,4.5,4.2][id]);
 const station=(u,y,s)=>{
   const h=sheer(u),v=Math.max(0,y/h),k=1-v;
   const bow=(classic?1.23:motor?.69:.32)*u**4;
   const stern=(classic?1.85:motor?.05:.58)*(1-u)**4;
   return [L*(2*u-1)+k*(stern-bow),y,s*beam(u)*(1-(motor?.22:.33)*k*k+.035*Math.sin(pi*v))];
 };
 const edge=(u,s,h=0,inset=0)=>[L*(2*u-1),sheer(u)+h,s*(beam(u)-inset)];
 const bands=[[-.47,.064,0x52322c],[.064,.124,classic?navy:white],[.124,.17,paint],
   [.17,h=>h-.20,paint,7],[h=>h-.20,h=>h-.164,classic?navy:brass],
   [h=>h-.164,h=>h-.09,paint],[h=>h-.09,h=>h-.05,motor?rubber:rim],
   [h=>h-.05,h=>h,rim]];
 for(const [low,high,c,rows=1] of bands){
   const at=(u,v)=>{
     const h=sheer(u);
     return T.MathUtils.lerp(typeof low==='function'?low(h):low,typeof high==='function'?high(h):high,v);
   };
   for(const s of sides)b.skin((u,v)=>station(u,at(u,v),s),44,rows,c);
   b.skin((u,v)=>station(0,at(0,v),2*u-1),1,rows,c);
 }
 b.skin((u,v)=>edge(u,2*v-1),44,1,classic||motor?teak:ivory);
 for(const s of sides){
   curve(b,u=>edge(u,s,.027),36,.039,cap);
   // Rails, lifelines and fairleads.
   const rail=motor?.75:.63,begin=motor?.57:0;
   for(const h of [rail*.48,rail])curve(b,t=>edge(begin+(1-begin)*t,s,h),28,
     h===rail&&motor?.023:.011,h===rail&&motor?steel:0x536774);
   const count=motor?6:9;
   for(let j=0;j<=count;j++){
     const u=begin+(1-begin)*j/count;
     b.rod(edge(u,s),edge(u,s,rail+.012),.019,steel);
     if(j%3===0){
       const [x,y,z]=edge(Math.min(.96,u+.03),s,.06,.15);
       b.box(x,y,z,.16,.077,.054,steel);
       b.rod([x-.15,y+.06,z],[x+.15,y+.06,z],.023,steel);
     }
   }
   for(const u of motor?[.57,.67,.76]:classic?[.34,.44,.54,.64]:[.42,.62,.74]){
     const [x,y,z]=station(u,sheer(u)-.44,s);
     const angle=Math.atan2(s*(beam(u+.005)-beam(u-.005)),L*.02);
     const port=(dx,dy,dz)=>[x+dx*Math.cos(angle),y+dy,z+dx*Math.sin(angle)+s*dz];
     const a=classic?.116:motor?.162:.246;
     for(const [size,d,col] of [[1.2,.016,classic?brass:steel],[1,.029,rubber],[.86,.036,glass]]){
       b.skin((t,v)=>port(a*size*v*Math.sin(t*2*pi),.088*size*v*Math.cos(t*2*pi),d),18,1,col);
     }
   }
   if(motor)b.skin((u,v)=>{
     const a=.032+.134*(s<0?1-u:u);
     const p=station(a,.55+.30*v,s);
     p[2]+=.005*s;
     return p;
   },12,5,paint,(u,v)=>[4+u,v]);
 }
 b.rod(edge(0,-1,.035),edge(0,1,.035),.04,cap);
 const y=sheer(1);
 b.box(L-.22,y+.053,0,.84,.094,.153,steel);
 b.rod([L+.19,y+.08,0],[L+.32,y-.28,0],.03,steel);
 for(const s of sides)b.rod([L+.32,y-.28,0],[L+.23,y-.13,s*.19],.062,steel,.01);
 b.rod([L-.88,y-.16,0],[L-.88,y+.058,0],.105,steel);
 b.box(L-1.63,y-.21,0,.73,.13,.72,rubber);
 b.box(L-1.63,y-.135,0,.66,.052,.67,glass);
 b.waterline=station;
 return {L,sheer,beam,edge};
}

function ensign(b,x,y,z){
 b.rod([x,y,z],[x-.25,y+1.53,z],.021,teak);
 b.ball(x-.25,y+1.54,z,.037,.04,.037,brass);
 const wave=(u,v)=>[x-.24-.98*u+.083*v,y+1.48-.51*v-.11*u+.036*u*Math.cos(u*10+v),
   z+.12*Math.sin(9*u+v*.9)*u];
 b.skin(wave,18,10,white,(u,v)=>[-6-v,u]);
}
function helm(b,x,y,z){
 b.rod(p(.53,-.78,0),p(.53,.23,0),.083,ivory);
 hoop(b,x+.5,y+.31,z,.46,.017,steel);
 for(let i=0;i<8;i++)b.rod(p(.5,.31,0),p(.5,.31+.46*Math.cos(i*pi/4),.46*Math.sin(i*pi/4)),.01,steel);
 function p(dx,dy,dz){return [x+dx,y+dy,z+dz]}
 skipper(b,x,y,z);
}
// A seated helmsman looking along the course, hands on the rim.
function skipper(b,x,y,z,footrest=0){
 const skin=0xc88c64,denim=0x263547,jacket=0x8d251b,hat=0xf6e6b9;
 const p=(dx,dy,dz)=>[x+dx,y+dy,z+dz];
 const limb=(a,d,r,c,top)=>b.rod(p(...a),p(...d),r,c,top);
 b.ball(...p(0,0,0),.18,.135,.20,denim);
 b.ball(...p(.042,.31,0),.152,.335,.221,jacket);
 for(const s of sides){
   limb([0,.026,.11*s],[.39,-.1,.175*s],.106,denim,.092);
   limb([.39,-.1,.175*s],[.31,-.49+footrest,.18*s],.092,denim,.065);
   b.ball(...p(.36,-.52+footrest,.18*s),.14,.066,.066,ivory);
   limb([.05,.49,s*.181],[.244,.266,s*.27],.08,jacket,.063);
   limb([.244,.266,s*.27],[.48,.415,s*.433],.062,jacket,.046);
   b.ball(...p(.5,.415,s*.44),.049,.064,.048,skin);
   limb([.11,.17,s*.111],[.093,.56,s*.115],.087,orange,.071);
   limb([.097,.552,s*.119],[-.066,.473,s*.115],.065,navy,.055);
   limb([.098,.473,.158*s],[.11,.432,.165*s],.061,0xe7e2bb);
   limb([.181,.284,s*.121],[.181,.289,s*.012],.018,rubber);
   limb([.28,.236,s*.294],[.311,.266,s*.312],.068,navy);
 }
 b.box(...p(.201,.287,0),.026,.064,.051,steel);
 limb([.065,.52,0],[.089,.68,0],.072,skin);
 b.ball(...p(.10,.729,0),.105,.142,.098,skin);
 b.ball(...p(.05,.752,0),.095,.115,.102,0x4b311e);
 b.ball(...p(.20,.72,0),.022,.027,.022,skin);
 b.ball(...p(.163,.757,0),.048,.024,.101,rubber);
 b.ball(...p(.10,.829,0),.12,.068,.106,hat);
 b.ball(...p(.214,.805,0),.103,.012,.099,hat);
}

// Rounded corners on the coachroof and cabin coamings. Rings go up from
// the deck. The slight change of beam makes each window reflect the sky.
function house(b,rings,colors){
 b.loft(rings.map(([aft,bow,h,w,r])=>{
   const a=[];
   for(let i=0;i<4;i++)for(let j=0;j<=4;j++){
     const t=(i+j/4)*pi/2;
     a.push([(i===0||i===3?bow-r:aft+r)+r*Math.cos(t),h,(i<2?w-r:r-w)+r*Math.sin(t)]);
   }
   return a;
 }),[colors]);
}
function trawler(b,windows){
 const {edge}=hull(b,0);
 const porcelain=gelcoat(ivory);
 // Aft cockpit with a lowered transom, boarding gate and slatted platform.
 for(let i=0;i<5;i++)b.box(-5.85-.13*i,.33,0,.119,.073,2.99,teak);
 for(const s of sides){
   b.rod([-6.42,.29,s*1.15],[-5.72,.04,s*1.15],.037,steel);
   b.rod([-6.42,-.13,s*.21],[-6.42,.37,s*.21],.027,steel);
   b.rod([-6.42,.37,s*.21],[-5.84,1.17,s*.21],.027,steel);
   b.box(-4.27,1.22,1.44*s,2.57,.35,.39,porcelain);
   b.box(-4.19,1.43,1.44*s,2.45,.12,.41,canvas);
   b.rod([-5.6,1.17,1.57*s],[-5.6,1.71,1.57*s],.024,steel);
   b.rod([-5.6,1.71,1.57*s],[-2.45,1.71,1.63*s],.022,teak);
   b.rod([-5.6,1.71,1.57*s],[-5.6,1.71,.44*s],.022,teak);
   b.rod([-5.6,1.71,.44*s],[-5.6,1.18,.44*s],.023,steel);
   coiledLine(b,-5.062,1.718,1.607*s,.93,rope);
   for(const x of [-5.082,-4.277,-3.42]){
     b.rod([x,1.157,1.604*s],[x,1.718,1.604*s],.019,steel);
     b.box(x,1.474,1.443*s,.017,.045,.396,navy);
   }
 }
 for(let j=0;j<4;j++)b.box(-6.41,-.06+j*.145,0,.089,.02,.43,steel);
 ensign(b,-5.62,1.3,-1.34);
 // Trunk cabin, vent strip, brow and inset aft door.
 house(b,[[-2.87,3.38,1.065,1.39,.77],[-2.82,3.29,1.55,1.25,.69]],porcelain);
 house(b,[[-2.87,3.34,1.53,1.28,.67],[-2.87,3.34,1.61,1.28,.67]],teak);
 house(b,[[-2.91,1.94,1.46,1.48,.18],[-2.91,1.87,2.05,1.48,.16]],porcelain);
 house(b,[[-2.92,1.89,2.02,1.49,.17],[-2.92,1.89,2.09,1.49,.17]],teak);
 house(windows,[[-2.89,1.86,2.07,1.45,.14],[-2.82,1.50,3.13,1.36,.14]],glass);
 // The wheel, chart plotter and skipper are visible through both the
 // forward panes and the sliding door as the boat passes the deck.
 helm(b,.51,1.97,.55);
 b.box(.31,2.15,.55,.093,.58,.53,navy);
 b.box(1.39,2.03,.44,.56,.32,1.53,teak);
 b.box(1.39,2.2,.44,.59,.068,1.56,navy);
 b.box(1.29,2.39,.55,.119,.29,.43,rubber);
 b.box(1.222,2.39,.55,.022,.25,.38,0x6898a7);
 b.ball(1.42,2.27,-.04,.115,.102,.115,rubber);
 b.rod([1.03,2.04,.99],[.94,2.37,.99],.019,steel);
 b.ball(.94,2.37,.99,.043,.043,.043,red);
 for(const s of sides){
   b.box(-1.89,2.115,s*.89,1.49,.21,.38,canvas);
   b.rod([-2.82,2.08,s*1.29],[-2.77,3.14,s*1.22],.081,teak);
   b.rod([-.49,3.01,.98*s],[-2.71,3.01,.98*s],.021,teak);
   b.rod([.16,2.08,1.464*s],[.16,3.1,1.38*s],.022,steel);
 }
 b.box(-2.935,2.10,0,.096,2.02,1.18,teak);
 b.box(-2.99,2.47,0,.025,1.03,.99,glass);
 b.box(-3.01,1.95,-.44,.04,.044,.19,brass);
 for(const s of sides){
   // Split side lights, sliding helm door and vents below the gunwale.
   for(const [x,rake,w] of [[-2.76,.068,.25],[-1.32,.03,.13],[-.15,0,.16],[.16,0,.082],[1.12,-.04,.135],[1.72,-.35,.28]]){
     b.quad([x-w/2,2.07,1.46*s],[x+w/2,2.07,1.46*s],[x+rake+w/2,3.14,1.37*s],[x+rake-w/2,3.14,1.37*s],ivory);
     b.rod([x-w/2,2.08,1.46*s],[x+rake-w/2,3.12,1.37*s],.022,rubber);
     b.rod([x+w/2,2.08,1.46*s],[x+rake+w/2,3.12,1.37*s],.022,rubber);
   }
   b.box(.58,1.55,1.499*s,1.06,1.07,.038,teak);
   b.box(.58,1.55,1.524*s,.958,.945,.03,porcelain);
   b.box(.27,1.91,1.56*s,.088,.115,.04,rubber);
   b.box(.33,1.92,1.593*s,.19,.032,.052,steel);
   b.rod([-.18,1.74,1.57*s],[-.18,2.27,1.57*s],.02,steel);
   for(let j=0;j<5;j++)b.box(-2.16,1.66+.051*j,1.49*s,.69,.022,.03,rubber);
   b.rod([1.845,2.04,.466*s],[1.495,3.14,.445*s],.055,ivory);
   b.rod([1.78,2.33,.73*s],[1.58,2.97,1.08*s],.021,rubber);
   b.rod([1.82,2.23,1.02*s],[1.62,2.84,.45*s],.016,rubber);
   b.rod([1.7,2.07,s*1.34],[1.46,3.15,s*1.27],.108,ivory);
   b.rod([1.32,2.93,1.38*s],[1.46,2.90,1.82*s],.018,steel);
   b.box(1.46,2.81,1.82*s,.057,.26,.17,steel);
   for(const u of [.368,.452]){
     const [x,y,z]=edge(u,s,.16,.37);
     fender(b,x-.16,.697,s*2.073,.83,[x,y,z]);
   }
 }
 // Crown, drip line and supported canvas shade over the stern.
 house(b,[[-3.11,2.08,3.074,1.71,.31],[-3.11,2.08,3.195,1.71,.31]],navy);
 house(b,[[-3.12,2.09,3.17,1.72,.32],[-3.03,1.93,3.28,1.67,.30],[-2.92,1.73,3.34,1.42,.26]],porcelain);
 b.skin((u,v)=>[-5.51+u*2.52,2.79+.32*u+.11*Math.sin(pi*v)-.034*Math.sin(3*pi*u),3.16*(v-.5)],12,9,canvas);
 for(const s of sides){
   b.rod([-5.47,1.13,1.56*s],[-5.47,2.79,1.56*s],.03,steel);
   b.rod([-5.47,1.89,1.56*s],[-4.28,2.94,1.565*s],.023,steel);
   b.rod([-5.51,2.79,1.58*s],[-2.94,3.09,1.58*s],.057,canvas);
   b.box(1.27,3.357,s*1.35,.41,.15,.167,navy);
   b.box(1.29,3.372,s*1.43,.28,.11,.06,s>0?green:red);
   b.rod([-2.56,3.52,s*1.45],[.81,3.52,s*1.45],.023,teak);
   for(let j=0;j<=4;j++)b.rod([-2.56+j*.84,3.31,s*1.45],[-2.56+j*.84,3.52,s*1.45],.019,steel);
   b.rod([-.88,3.33,1.04*s],[-1.23,5.08+1.1*s,1.1*s],.017,steel,.009);
   b.rod([.83,3.44,.45*s],[1.49,3.44,.45*s],.036,steel,.102);
   b.box(.91,3.39,s*.45,.12,.19,.075,steel);
 }
 hoop(b,-4.71,1.95,-1.627,.286,.062,orange,'z');
 b.rod([-4.96,1.72,-1.59],[-4.59,2.21,-1.59],.02,rope);
 // Raked mast, radar pedestal, scanner, cables and anchor light.
 b.rod([-.47,3.33,0],[-.86,5.17,0],.104,white,.047);
 b.rod([-1.65,3.33,0],[-.86,5.1,0],.029,steel);
 b.box(-.68,4.42,0,.14,.086,2.01,teak);
 b.box(-.36,4.14,0,.91,.077,.56,steel);
 b.rod([-.06,4.16,0],[-.06,4.45,0],.352,white,.375,22);
 b.ball(-.06,4.44,0,.376,.1,.376,white);
 b.rod([-.06,4.26,0],[-.06,4.295,0],.372,navy,.372,22);
 b.ball(-.86,5.22,0,.076,.12,.076,ivory);
 for(const s of sides)b.rod([-.78,4.46,s*.98],[-.86,5.14,0],.012,steel);
}

// One cloth atlas. The right half is cut into radial headsail panels.
// Texture coordinates are measured along the boom, so the tapered head
// of the sail never stretches the numbers or the stitching.
function cloth(){
 const c=document.createElement('canvas');c.width=c.height=2048;
 const g=c.getContext('2d');
 g.scale(1,2);
 for(const jib of [false,true]){
   g.save();
   if(jib)g.translate(1024,0);
   g.beginPath();g.rect(0,0,1024,1024);g.clip();
   const wash=g.createLinearGradient(0,0,1024,0);
   wash.addColorStop(0,'#17335333');wash.addColorStop(.27,'#ffffff24');
   wash.addColorStop(.73,'#ffffff00');wash.addColorStop(1,'#72603926');
   g.fillStyle=wash;g.fillRect(0,0,1024,1024);
   g.strokeStyle='#36261161';
   for(let i=0;i<16;i++){
     const y=73*i;
     g.lineWidth=1.6;
     g.beginPath();g.moveTo(1024,y);g.lineTo(0,jib?y*.66+340:y+58);g.stroke();
     g.strokeStyle='#ffffff7a';g.beginPath();g.moveTo(1024,y+2);g.lineTo(0,jib?y*.66+342:y+60);g.stroke();
     g.strokeStyle='#36261161';
   }
   for(let j=0;j<4;j++){
     g.beginPath();g.arc(1024,1024,46+j*47,pi,pi*1.5);g.stroke();
     g.beginPath();g.arc(0,jib?902:1024,46+j*47,pi*1.5,pi*2);g.stroke();
   }
   for(const y of [361,695]){
     g.fillStyle='#253a4dac';g.fillRect(0,y,1024,4);
   }
   if(!jib){
     g.textAlign='center';g.fillStyle='#153559';
     g.save();g.translate(810,421);g.scale(1,.41);
     g.font='bold 88px Arial';g.fillText('USA',0,0);
     g.font='bold 89px Arial';g.fillText('1642',0,107);g.restore();
     g.beginPath();g.moveTo(780,258);g.lineTo(887,175);g.lineTo(893,248);g.closePath();g.fill();
     g.fillStyle='#cb4236';g.beginPath();g.moveTo(777,265);g.lineTo(962,247);g.lineTo(925,264);g.closePath();g.fill();
     for(const y of [808,912])for(let i=1;i<8;i++){
       g.fillStyle='#5a4a3b88';g.beginPath();g.arc(i*121,y-i*4,4,0,2*pi);g.fill();
     }
   }
   g.restore();
 }
 const map=new T.CanvasTexture(c);map.anisotropy=4;
 return map;
}

function sailboat(b,id){
 const classic=id===2,{edge,L}=hull(b,id);
 const spars=classic?teak:steel,cover=classic?0x763624:navy;
 const trim=classic?brass:steel,wall=classic?teak:gelcoat(white);
 const mastX=classic?1.62:.94,top=classic?14.25:16.22;
 const helmX=classic?-3.1:-4.03;
 // Coachroof with long smoked lights or brass-rimmed opening ports.
 house(b,[[-2.53,3.35,.86,1.34,.44],[-2.44,3.06,1.25,1.27,.51],
   [-2.34,2.7,1.58,1.06,.51]],wall);
 for(const s of sides){
   if(classic){
     for(let i=0;i<6;i++){
       b.ball(-1.75+i*.69,1.33,s*1.204,.213,.118,.062,brass);
       b.ball(-1.75+i*.69,1.33,s*1.219,.164,.088,.064,glass);
     }
   }else{
     for(const [a,d] of [[-2,-.68],[-.586,.67],[.76,2.41]]){
       b.quad([a,1.21,s*1.292],[d,1.21,s*1.292],[d-.236,1.476,s*1.14],[a+.05,1.476,s*1.14],rubber);
       b.quad([a+.071,1.244,s*1.286],[d-.098,1.244,s*1.286],[d-.241,1.452,s*1.16],[a+.11,1.452,s*1.16],glass);
     }
   }
   b.rod([-1.91,1.64,s*.94],[1.87,1.64,s*.94],.028,teak);
   for(const x of [-1.78,-.8,.2,1.14,1.81])b.box(x,1.59,s*.94,.074,.108,.053,teak);
   b.box(-3.41,1.028,s*.995,2.03,.286,.48,wall);
   b.box(-3.43,1.188,s*.995,1.98,.076,.45,canvas);
   for(const x of [-3.27,-2.73])winch(b,x,1.221,s*1.14,.805,classic?rope:navy);
   coiledLine(b,-3.27,1.339,1.264*s,.67,rope);
   b.rod([-4.44,1.184,1.233*s],[-2.42,1.184,1.233*s],.014,ivory);
   for(const x of [-1.38,-.21,.74,1.65]){
     b.box(x,1.633,.94*s,.123,.024,.067,steel);
     b.rod([x,1.531,.94*s],[x,1.677,.94*s],.016,brass);
   }
   b.rod(edge(.017,s,.62),edge(.173,s,.62),.022,steel);
   b.rod([-3.25,1.34,s*1.14],[1.29,1.66,s*1.01],.012,rope);
 }
 b.rod(edge(.017,-1,.62),edge(.017,1,.62),.026,steel);
 b.box(1.92,1.602,0,.71,.08,.83,rubber);
 b.box(1.92,1.65,0,.651,.046,.774,glass);
 // Curved sprayhood over the companionway.
 const hood=(u,v)=>[-2.75+1.36*u,1.49+(.14+.46*Math.sin(pi*v))*(1-u**3),2.1*(v-.5)];
 b.skin(hood,9,12,cover);
 for(const s of sides)b.skin((u,v)=>[-2.74+u*1.32,1.23+v*(.40-.14*u**3),s*1.05],8,2,cover);
 for(const u of [0,.67])curve(b,t=>hood(u,t),12,.021,rope);
 b.box(helmX,1.09,0,.5,.41,.91,teak);
 helm(b,helmX,1.345,0);
 hoop(b,-L+.57,1.36,classic?-.65:1.044,.242,.052,orange,'z');
 ensign(b,-L+.065,1.13,classic?-.31:.52);
 if(classic){
   b.rod([L-1.3,1.18,0],[L+1.51,1.71,0],.14,teak,.067);
   b.rod([L-.52,.54,0],[L+1.51,1.71,0],.018,rubber);
 }
 // Spars rake slightly aft. Camber and twist change from foot to head,
 // and the leech bows out at each batten. The genoa is set on the stay.
 function rig(x,h,width,mizzen){
   const mast=y=>[x-.019*(y-1.57),y,0],foot=mizzen?2.32:2.69;
   b.rod(mast(.91),mast(h+.28),mizzen?.073:.104,spars,.048);
   b.rod(mast(h+.23),mast(h+.89),.011,rubber);
   b.rod(mast(h+.32),[x-.77,h+.39,0],.02,red);
   for(const s of sides){
     const chain=edge(mizzen?.19:classic?.57:.51,s);
     let last=chain;
     for(const f of mizzen?[.54]:[.42,.732]){
       const y=h*f,spreader=mast(y),end=[spreader[0]-.226,y+.092,s*(1-f)*2.1];
       b.rod(spreader,end,.041,spars,.025);
       b.rod(last,end,.013,rubber);last=end;
     }
     b.rod(last,mast(h-.18),.011,rubber);
     b.rod(chain,mast(h*.43),.012,steel);
     if(!classic||mizzen)b.rod(edge(.015,s),mast(h+.1),.011,rubber);
   }
   const dir=classic?1:-1;
   function main(u,v){
     const y=foot+(h-foot)*v,w=width*(1-v)*(.989+.31*v);
     const twist=.20+.23*v;
     return [mast(y)[0]-.101-w*u*Math.cos(twist),y+.19*u*(1-v),
       dir*w*(u*Math.sin(twist)+.115*Math.sin(pi*u))];
   }
   b.skin(main,18,32,classic?0xba522e:0xfffdf3,(u,v)=>
     [classic?2.503+.496*u*(1-v):2+.496*(1-u*(1-v)),v]);
   for(const u of [0,1])curve(b,t=>main(u,t),22,.024,cover);
   for(const v of [.222,.439,.649,.826]){
     curve(b,t=>main(1-t*.535,v-.018*t),7,.017,classic?0xe4915a:0xdfded5);
     const [x,y,z]=main(1,v);b.rod([x,y,z],[x-.28,y-.044,z+.064],.016,red);
   }
   const clew=main(1,0);clew[1]-=.11;
   b.rod(mast(foot-.086),clew,.095,classic?teak:navy,.091);
   b.rod(mast(foot-.83),main(.38,0),.025,steel);
   for(const s of sides)b.rod(clew,[clew[0]+.48,1.12,s*.645],.018,rope);
   if(mizzen)return;
   const head=h-(classic?.61:1.26),tack=classic?[L+1.48,1.71,0]:[L-.32,1.46,0];
   b.rod(tack,mast(head+.15),.021,steel);
   function jib(u,v){
     const span=(classic?5.77:4.13)*(1-v);
     return [T.MathUtils.lerp(tack[0],mast(head)[0],v)-span*u,
       T.MathUtils.lerp(tack[1],head,v)+u*1.03*(1-v),
       dir*span*(.372*u+.132*Math.sin(u*pi))];
   }
   b.skin(jib,20,28,classic?0xe7b47d:0xe2ebef,(u,v)=>[2.503+.496*(1-u)*(1-v),v]);
   const band=classic?.015:.026;
   for(const s of sides)for(const v of [0,1])b.skin((u,t)=>{
     const p=v?jib(1-band*t,u):jib(u,band*t);p[2]+=s*.018;return p;
   },25,2,cover);
   curve(b,t=>jib(1,t),20,.024,cover);
   b.rod(jib(1,0),[-3.27,1.35,dir*1.14],.019,rope);
 }
 rig(mastX,top,classic?4.31:4.9,false);
 if(classic)rig(-4.37,9.83,2.47,true);
}

// The boats keep their courses. Bake a light-space depth map once per
// boat for the rigging and roof shadows, including in the mirrored pass.
export function fleet(batch,renderer,skyMap,clock,ripples,finishes,queue){
 const sailcloth={value:cloth()};
 const panel=document.createElement('canvas');panel.width=512;panel.height=128;
 const g=panel.getContext('2d');
 g.textAlign='center';g.fillStyle='#e5bd77';
 g.font='bold 86px Georgia';g.fillText('FAIRVIEW',256,74,490);
 g.font='bold 35px Arial';g.fillText('S E A T T L E',256,119);
 const nameplate={value:new T.CanvasTexture(panel)};
 const graphics=patrolGraphics();
 function makeBoat(id,unit=0){
   const hunter=id===tinuvielIndex;
   const b=batch(),windows=id===0||hunter?batch():null;
   let rig;
   if(unit)patrolBoat(b,windows,unit,ensign);
   else if(hunter)rig=tinuviel(b,windows,ensign,skipper);
   else if(windows)trawler(b,windows);
   else sailboat(b,id);
   const m=b.finish();
   const size=hunter?6.69:id?10:unit?7.69:7,sign=id===1||unit===9?-1:1;
   // Keep the close-up deck resolution across the beam. A taller
   // frustum holds the masthead even when the sun is astern.
   const height=hunter?11.2:size,rows=hunter?1536:1024;
   const camera=new T.OrthographicCamera(-size,size,height,-height,.1,55);
   const center=new T.Vector3(0,hunter?8.2:id?7:unit?3.25:2,0);
   const depth=new T.DepthTexture(1024,rows);
   depth.compareFunction=T.LessEqualCompare;
   depth.minFilter=depth.magFilter=T.LinearFilter;
   const rt=new T.WebGLRenderTarget(1024,rows,{depthTexture:depth});
   const shadow=new T.Mesh(m.geometry,new T.MeshDepthMaterial({side:T.DoubleSide}));
   const sunView=new T.Matrix4();
   const incidence=new T.Vector3(),lastSun=new T.Vector3(),inverse=new T.Quaternion();
   function bake(){
     camera.position.copy(center).addScaledVector(incidence,26);
     camera.lookAt(center);camera.updateMatrixWorld();
     const previous=renderer.getRenderTarget();
     renderer.setRenderTarget(rt);renderer.render(shadow,camera);
     renderer.setRenderTarget(previous);
     sunView.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   }
   // Delay the first pass until the scene is ready. A restored context
   // needs fresh depth pixels even if the sail is still on the same tack.
   let tack=sign,dirty=true;
   m.prepareShadow=orientation=>{
     incidence.set(.26*tack,.63,.84*tack);
     if(orientation)incidence.set(.26,.63,.84).applyQuaternion(inverse.copy(orientation).invert());
     if(!dirty&&lastSun.distanceToSquared(incidence)<.00018)return;
     lastSun.copy(incidence);
     bake();
     dirty=false;
   };
   m.invalidateShadow=()=>{rt.dispose();dirty=true};
   if(hunter){
     m.geometry.userData.hatch=rig.hatch;
     const slide=slider(m.geometry,rig.hatch);
     m.slideHatch=value=>{if(slide(value))dirty=true};
     // Sheet the sails to leeward without swapping the hull lettering
     // or asymmetric cockpit fittings. Recast shadows once per tack.
     m.setTack=direction=>{
       if(direction===tack)return;
       tack=direction;
       for(const a of [m.geometry.attributes.position,m.geometry.attributes.normal]){
         for(let j=rig.start*3+2;j<rig.crew*3;j+=3)a.array[j]=-a.array[j];
         a.clearUpdateRanges();
         a.addUpdateRange(3*rig.start,3*(rig.crew-rig.start));
         a.needsUpdate=true;
       }
       dirty=true;
     };
     // The shadow caster uses the same geometry, so the sails and crew
     // disappear from the deck shadows as well as the reflected view.
     let canvas,unfurled=1;
     m.setOutfit=(aboard,spread)=>{
       const count=aboard?(spread?rig.crew:rig.cloth):Infinity;
       if(count===m.geometry.drawRange.count&&(!spread||spread===unfurled))return;
       if(spread&&spread!==unfurled){
         const p=m.geometry.attributes.position;
         canvas??=p.array.slice(3*rig.cloth,3*rig.crew);
         for(let i=rig.cloth;i<rig.crew;i++){
           const j=(i-rig.cloth)*3;
           const h=canvas[j+1],jib=i>=rig.foresail;
           const luff=jib?5.552-(h-1.688)*.268:1.60-.014*(h-1.45);
           p.setX(i,T.MathUtils.lerp(luff,canvas[j],spread));
           p.setZ(i,canvas[j+2]*spread);
         }
         p.addUpdateRange(3*rig.cloth,canvas.length);
         p.needsUpdate=true;
         unfurled=spread;
       }
       m.geometry.setDrawRange(0,count);
       dirty=true;
     };
   }
   m.material.defines=hunter?{VESSEL:1,HUNTER:1}:{VESSEL:1};
   if(hunter)Object.assign(m.material.uniforms,finishes,lightField('deck',queue));
   Object.assign(m.material.uniforms,hunter?tinuvielMaps():{sailcloth,nameplate:unit?graphics:nameplate},{skyMap,clock,boatDepth:{value:depth},
     sunView:{value:sunView},ripples});
   m.foam=bowWater(b.waterline,id===0,m.material.uniforms);
   m.add(m.foam);
   if(windows){
     const panes=windows.finish();
     panes.material.uniforms=m.material.uniforms;
     panes.material.defines={...m.material.defines,PANES:1};
     panes.material.depthWrite=false;panes.renderOrder=1;
     m.add(panes);
   }
   return m;
 }
 // Only the powerboat on duty needs geometry or a shadow map on startup.
 const launches=new Map();
 function motor(unit){
   if(!launches.has(unit))launches.set(unit,makeBoat(0,unit));
   return launches.get(unit);
 }
 const boats=[motor(2),makeBoat(1),makeBoat(2),makeBoat(tinuvielIndex)];
 function invalidateShadows(){
   for(const m of new Set([...boats,...launches.values()]))m.invalidateShadow();
 }
 return {boats,motor,invalidateShadows};
}
