import {companion,companionSteps} from './companionway.js';
import {binnacle,deckDetails,hatch,seats} from './hunter-detail.js';
import {moulding} from './yacht-upholstery.js';
import {transom,railGear,pushpit} from './hunter-stern.js';
import * as T from 'three';
import {coiledLine,winch} from './deck-hardware.js';

// Hunter 41 manual, pp. 36B–38 and 50B. Metres, X points to the bow,
// Y up from DWL, positive Z to starboard. LOA includes the bow roller.
export const hunter={loa:12.29,lwl:10.82,beam:4.04,air:19.15,I:15.715,J:3.962,P:15.455,E:5.95};
const white=0xfafbf6,deck=0xe3e5df,metal=0x3bac8d3,alloy=0xb3bec8,port=0x21a3548,
  blue=0xb172741,shade=0xb263956,black=0x0b0f15,line=0x545e67,rope=0xdede7d7,
  ends=[-1,1],pi=Math.PI, mix=T.MathUtils.lerp, smooth=T.MathUtils.smoothstep;
const lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
function wire(b,points,r,c=metal){
 for(let i=1;i<points.length;i++)b.rod(points[i-1],points[i],r,c,r,6);
}
function rail(b,path,r,c=metal,n=16){
 b.tube(path,n,r,c,r>.014?12:8);
}
function paintMap(w,h,paint){
 const surface=document.createElement('canvas');
 surface.width=w;surface.height=h;paint(surface.getContext('2d'));
 const map=new T.CanvasTexture(surface);map.anisotropy=8;
 return {value:map};
}

// Hand-drawn uncial lettering. Keep it reading left to right on both
// quarters, with the three silver scrolls always aft of the name.
function insignia(g){
 g.fillStyle='#eff4f9';
 const path=d=>g.fill(new Path2D(d));
 path('M0 9 Q6 2 14 2 Q46 6 79 1 Q69 11 49 12 L29 11 Q13 43 33 67 Q51 88 81 70 Q53 101 22 78 Q-1 55 19 11 Z');
 function i(x){
   g.save();g.translate(x,0);
   path('M2 16 L9 8 L16 15 L9 23 Z M0 32 L11 26 Q10 60 16 68 L6 70 Q3 63 4 37 Z');
   g.restore();
 }
 i(39);
 path('M58 31 L70 26 L70 34 Q95 13 97 43 L98 58 Q99 66 104 66 L95 71 Q89 69 89 57 L88 41 Q86 23 70 40 L72 66 L64 70 L62 35 Z');
 path('M104 31 L115 26 L116 53 Q116 72 134 58 L132 34 L128 31 L142 26 L144 61 L149 67 L138 71 L135 64 Q109 81 107 55 L106 35 Z');
 path('M148 30 L160 26 L177 61 Q193 31 176 28 Q194 20 190 40 Q188 51 175 71 L170 70 L153 35 Z');
 i(193);
 path('M248 62 Q237 77 221 68 C196 52 224 10 244 32 Q249 36 249 45 L220 48 Q224 69 248 62 M220 43 L239 40 Q226 21 220 43');
 path('M251 6 L265 0 L265 56 Q266 70 277 65 Q259 80 257 61 L255 11 Z');
}
function artwork(g){
 // Upper strip is 4 m of topsides, 512 texels per metre.
 g.save();g.beginPath();g.rect(0,0,2048,640);g.clip();
 g.strokeStyle='#d0dce6';g.lineWidth=22;g.lineCap='round';
 // Stop the upper curl short of the lower pair and turn both lower
 // tails under the boot stripe. Leave a full coil's gap between strokes.
 for(const [x,y,offset,end] of [[1241,276,.47,455],[1016,624,1.93,500],[1466,624,1.93,500]]){
   g.beginPath();
   for(let j=0;j<=end;j++){
     const r=9+212*j/500,a=offset-j*.0506;
     g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));
   }
   g.stroke();
 }
 g.restore();
 g.save();g.translate(32,227);g.scale(2.91,2.91);insignia(g);g.restore();
 g.fillStyle='#1b304b';g.textAlign='center';g.font='bold 93px Arial';
 g.fillText('SEATTLE, WA',430,771);
 g.font='italic bold 77px Arial';g.fillText('LIFESLING',425,921);
 g.fillStyle='#a32626';g.beginPath();g.moveTo(100,922);g.lineTo(161,856);g.lineTo(154,922);g.fill();
 // The black pennant flown from the spreader in the sailing photo.
 g.save();g.translate(1508,829);g.scale(1.44,1.12);
 g.strokeStyle=g.fillStyle='#f9f6db';g.lineWidth=17;
 for(const s of ends){
   g.beginPath();g.moveTo(-124,92*s);g.lineTo(124,-92*s);g.stroke();
   for(const e of ends)for(const t of ends){
     g.beginPath();g.arc(121*e+6*t,-s*89*e+9*t,11,0,2*pi);g.fill();
   }
 }
 g.beginPath();g.ellipse(0,-22,79,75,0,0,2*pi);g.fill();g.fillRect(-48,20,96,52);
 g.fillStyle='#12131a';
 for(const s of ends){
   g.beginPath();g.ellipse(34*s,-18,20,24,s*.31,0,2*pi);g.fill();
   for(let j=1;j<=2;j++)g.fillRect(s*15*j,39,5,32);
 }
 g.fill(new Path2D('M0 -7 L-11 24 L11 24 Z'));g.restore();
}
function panels(g){
 // Two independent 1K x 2K cuts. Lay seams out in sail coordinates,
 // including the radial corner reinforcements, edging and blue insignia.
 for(const jib of [false,true]){
   g.save();if(jib)g.translate(1024,0);
   g.beginPath();g.rect(0,0,1024,2048);g.clip();
   const stitch=(x,y,u,v,w=1.9,c='#4c607a63')=>{
     g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
   };
   for(let i=0;i<=15;i++){
     const y=i*140;
     const end=jib?y*.67+585:y-145;
     // Raised double seams with a soft shadow along the folded edge.
     stitch(0,y,1024,end,6,'#6d7e891d');
     stitch(0,y,1024,end,1.8,'#54647a75');
     stitch(0,y+4,1024,end+4,2,'#ffffffbf');
   }
   const luff=jib?1020:4;
   stitch(luff,0,luff,2048,8,'#5a6b8180');
   stitch(luff,0,1024-luff,2048,11,'#76879a48');
   stitch(luff,0,1024-luff,2048,3,'#fffef1');
   stitch(0,2036,1024,2036,5,'#7484904d');
   for(const [x,y] of [[1024,2048],[0,2048],[jib?1024:0,0]]){
     for(let i=0;i<10;i++)stitch(x,y,x+(x?-1:1)*(40+i*29),y+(y?-1:1)*(430-i*45),2,'#47586833');
     for(let i=1;i<=4;i++){
       g.fillStyle='#93a8ba18';g.strokeStyle='#43556746';g.lineWidth=2;
       g.beginPath();g.ellipse(x,y,i*53,i*69,0,0,2*pi);g.fill();g.stroke();
     }
   }
   if(!jib){
     stitch(16,0,16,2048,13,'#97a9b96e');
     for(const j of [1,2,3,4])stitch(j*200,2048,j*200-22,0,2,'#7790a960');
     g.fillStyle='#145495';g.beginPath();g.ellipse(116,476,34,27,0,0,2*pi);g.fill();
     g.fillStyle='white';g.fill(new Path2D('M98 491 L119 456 L115 487 Z M120 488 L123 470 L136 484 Z'));
     g.fillStyle='#264767';g.font='italic bold 39px Georgia';g.textAlign='center';g.fillText('H 41',117,550);
   }
   g.restore();
 }
}
export function tinuvielMaps(){
 const nameplate=paintMap(2048,1024,artwork);
 // Filter the silver strokes with their coverage only once at a distance.
 nameplate.value.premultiplyAlpha=true;
 return {nameplate,sailcloth:paintMap(2048,2048,panels)};
}

// Cubic station interpolation, measured off the deck hardware plan.
const stations=[
 [-6.145,1.143],[-6.02,1.314],[-5.86,1.48],[-5.61,1.602],[-5.21,1.69],[-4.35,1.812],
 [-3,1.94],[-1.65,1.997],[-.42,1.968],[.86,1.808],[2.05,1.55],
 [3.41,1.086],[4.68,.557],[5.32,.218],[5.645,0]
];
function beam(x){
 let i=0;
 while(i<stations.length-2&&x>stations[i+1][0])i++;
 const a=stations[Math.max(i-1,0)],b=stations[i],c=stations[i+1],d=stations[Math.min(i+2,stations.length-1)];
 const h=c[0]-b[0],t=T.MathUtils.clamp((x-b[0])/h,0,1);
 return mix(b[1],c[1],t*t*(3-2*t))+h*t*(1-t)*
    ((1-t)*(c[1]-a[1])/(c[0]-a[0])-t*(d[1]-b[1])/(d[0]-b[0]));
}
const sheer=x=>1.40+.222*((x+2.7)/8.345)**2;
const edge=(x,s,h=0,inset=0)=>[x,sheer(x)+h,s*(beam(x)-inset)];
const sideAt=(x,y,s)=>{
 const k=1-y/sheer(x);
 const stern=smooth(-x,4.84,6.15);
 const entry=.38*Math.pow(Math.max(0,x/5.645),4);
 const half=beam(x)*(1-(.123+.115*stern)*k*k+.035*k);
 return [x-k*entry,y,s*half];
};
function shell(b){
 // The reverse transom sweeps in toward the swim steps. The blue side
 // panel follows its curve down into the pale boot stripe.
 const stern=y=>{
   // The waterline ends 590 mm forward of the lip. Keep the lower
   // portion nearly straight and round off only at the sheer.
   if(y<.12)return -5.555-.518*smooth(y,0,.12);
   const t=(y-.12)/1.294;
   return -6.073+.608*t+.183*t**3+.328*t**10;
 };
 const section=(u,y,s)=>sideAt(mix(stern(y),5.645,u),y,s);
 b.waterline=section;
 for(const s of ends){
   const bands=[[-.52,.094,0x11222e],[.094,.204,0xeaf4f7],[.204,1.30,0x070f21],
     [1.30,1.345,0xfafaf7],[1.345,1.377,metal],[1.377,1.4,deck]];
   for(const [lo,hi,col] of bands){
     const point=(u,v)=>{
       const height=y=>y>=1.3?y+sheer(mix(stern(y),5.645,u))-1.4:y;
       const y=mix(height(lo),height(hi),v);
       return section(u,y,s);
     };
     const print=col===0x070f21?(u,v)=>{
       const [x,y]=point(u,v);
       return [4+T.MathUtils.clamp((-x-.99)/4,0,.995),1-(1.38-y)/2];
     }:undefined;
     b.skin(point,96,print?19:3,col,print);
   }
   rail(b,t=>edge(mix(-4.96,5.608,t),s,-.038,-.003),.023,metal,51);
   // Leave the stairwell clear through the otherwise solid main deck.
   for(const [a,d,steps,cut] of [[-4.96,-2.61,22,0],[-2.61,-1.62,9,.395],[-1.62,5.645,66,0]]){
     b.skin((u,v)=>{
       const x=mix(a,d,u);
       return [x,sheer(x),s*mix(cut,beam(x),v)];
     },steps,5,0xce0dfd6);
   }
   // Recessed ports flank the upper spiral on the starboard quarter.
   if(s>0)for(const x of [-4.25,-2.59]){
     for(const [scale,h,c] of [[1.14,.009,metal],[1,.021,black],[.82,.028,port]]){
       b.skin((u,v)=>{
         const angle=u*2*pi;
         const p=sideAt(x+scale*v*(.159*Math.sign(Math.cos(angle))+.102*Math.cos(angle)),.91+scale*v*.1*Math.sin(angle),s);
         p[2]+=h;return p;
       },26,1,c);
     }
   }
 }
 transom(b,section);
}

function deckhouse(b){
 const coaming=(x,v,s,h=0)=>{
   const taper=smooth(x,-.72,4.27);
   const z=1.493-.985*taper+.055*Math.cos(x+.3);
   return [x,sheer(x)-.02+(.544-.269*taper)*v,
      s*(z+(.116-.066*taper)*Math.sin(v*pi)-(.306-.163*taper)*v+h)];
 };
 const roof=(x,t)=>{
   const [,,z]=coaming(x,1,1);
   return [x,coaming(x,1,1)[1]+.057*(1-t*t),t*z];
 };
 b.skin((u,v)=>roof(mix(-1.94,4.35,u),2*v-1),36,12,0xce4e4dc);
 b.skin((u,v)=>coaming(4.35,v,2*u-1),1,12,deck);
 b.skin((u,v)=>lerp(coaming(4.35,1,2*u-1),roof(4.35,2*u-1),v),12,1,deck);
 for(const s of ends){
   // Split the roof and aft face around the two joined openings.
   const at=(x,u)=>s*mix(.345/roof(x,1)[2],1,u);
   b.skin((u,v)=>{
     const x=mix(-2.61,-1.94,u);
     return roof(x,at(x,v));
   },5,6,0xce4e4dc);
   b.skin((u,v)=>lerp([-2.61,coaming(-2.61,v,s)[1],s*.345],coaming(-2.61,v,s),u),1,12,deck);
   b.skin((u,v)=>lerp(coaming(-2.61,1,at(-2.61,u)),roof(-2.61,at(-2.61,u)),v),6,1,deck);
 }
 for(const s of ends){
   b.skin((u,v)=>coaming(mix(-2.61,4.35,u),v,s),40,12,white);
   // Four smoke-acrylic opening lights, with a silver surround, inset
   // gasket and a slight rake forward. Large fixed lights above the saloon.
   for(const [center,w] of [[-1.56,.63],[-.54,.63],[.55,.87],[1.49,.65]]){
     for(const [r,h,c] of [[1.12,.013,alloy],[1,.028,black],[.869,.034,port]]){
       b.skin((u,v)=>{
         const t=u*pi*2,dx=Math.cos(t),dy=Math.sin(t);
         const a=.54+.283*r*v*Math.sign(dy)*Math.pow(Math.abs(dy),.34);
         const x=center+w*.5*r*v*Math.sign(dx)*Math.pow(Math.abs(dx),.31)+.125*(a-.5);
         return coaming(x,a,s,h);
       },32,5,c);
     }
   }
   for(const [w,col,lift] of [[1,black,.012],[.921,port,.021]]){
     b.skin((u,v)=>{
       const p=roof(1.41+.426*(u-.5)*w,s*(.481+(v-.5)*.823*w));
       p[1]+=lift;return p;
     },3,9,col);
   }
   rail(b,t=>{const p=roof(-1.8+t*3.61,s*.962);p[1]+=.04;return p},.017);
   // Turning blocks at the mast base bring the bundled halyards aft to
   // individual clutch levers just inside the dodger.
   for(let i=0;i<4;i++){
     const z=(.476+.056*i)*s;
     const col=[0xd4d9ce,0x893830,0x25365c,rope][i];
     const lead=[1.174+.067*i,2.064,z];
     b.rod([1.616,2.309,.125*s],lead,.009,col);
     b.rod(lead,[-2.57,2.064,z],.009,col);
     // Round the edge of the coachroof before feeding into the line bag.
     b.tube(t=>[-2.57-.164*Math.sin(t*pi/2),2.064-.532*(1-Math.cos(t*pi/2)),
       z+s*.018*t*t],24,.009,col,9);
     b.rod([lead[0],1.929,z],[lead[0],2.088,z],.03,metal,.03,16);
     moulding(b,-2.03,2.042,z,.217,.085,.049,.009,black);
     b.rod([-2.113,2.081,z],[-1.924,2.107,z],.014,alloy);
   }
   moulding(b,-2.71,1.53,s*.576,.106,.172,.285,.021,blue);
   moulding(b,-2.712,1.607,s*.576,.111,.024,.289,.01,shade);
   for(const t of [.148,.197])rail(b,u=>coaming(mix(-2.43,2.98,u),t,s,.008),t>.16?.008:.012,blue);
   // Small blue builder's badge interrupting the twin cove lines.
   for(const [r,h,c] of [[.087,.022,metal],[.071,.039,0x113369]]){
     b.skin((u,v)=>coaming(-2.224+r*v*Math.cos(u*2*pi),.234+r*1.69*v*Math.sin(u*2*pi),s,h),20,2,c);
   }
   b.tri(coaming(-2.256,.191,s,.044),coaming(-2.202,.303,s,.044),coaming(-2.208,.187,s,.044),white);
   b.rod([-1.29,1.471,1.613*s],[1.05,1.507,1.655*s],.026,metal);
   b.box(-.605,1.504,1.627*s,.193,.047,.081,line);
   b.rod([-.671,1.563,1.661*s],[-.671,1.563,1.708*s],.056,black,.056,12);
   for(const z of [1.653,1.716])b.rod([-.671,1.563,z*s],[-.671,1.563,(z+.012)*s],.042,metal);
   for(let i=0;i<13;i++){
     const t=i/12;
     const x=mix(-1.29,1.05,t),z=s*(1.613+.042*t);
     b.rod([x,sheer(x)-.004,z],[x,1.462+.036*t,z],.02,alloy,.019,12);
     b.rod([mix(-1.29,1.05,t),1.487+.036*t,s*(1.613+.042*t)],
           [mix(-1.29,1.05,t),1.503+.036*t,s*(1.613+.042*t)],.012,black);
   }
 }
 deckDetails(b,edge,roof);
 // The top treads and dark well are visible from the cockpit through the slider.
 b.box(-2.61,1.421,0,.075,.085,.69,deck);
 b.box(-2.607,.946,0,.064,1.02,.815,0x5552d19);
 for(const s of ends)b.box(-2.103,.99,.403*s,1.02,1.167,.04,0x5623822);
 b.box(-1.633,.936,0,.047,1.055,.783,0x39241c);
 b.box(-2.105,.435,0,1.06,.037,.814,0x1b1411);
 companionSteps(b,false);
 for(const [x,w] of [[.32,.547],[2.5,.61],[3.86,.352]]){
   const y=roof(x,0)[1]+.026;
   moulding(b,x,y-.067,0,w+.033,.086,w+.033,.022,white);
   hatch(b,x,y,w);
 }
}

function deckGear(b){
 for(const s of ends){
   // Double lifelines and polished pushpit seats.
   const stations=[-3.94,-2.23,-.54,1.26,2.97,4.46];
   for(let i=0;i<stations.length;i++){
     const x=stations[i];
     b.rod(edge(x,s,.011,.088),edge(x,s,.651,.129),.016,metal,.013);
     moulding(b,...edge(x,s,.016,.09),.147,.042,.076,.008,alloy);
     if(i)for(const h of [.324,.64]){
       const a=stations[i-1],sag=i===1?.048:.023;
       rail(b,t=>edge(mix(a,x,t),s,h-sag*Math.sin(pi*t),.12),.009,i===1?line:alloy,7);
       if(i===1){
         b.rod(edge(a,s,h,.12),edge(a+.142,s,h-.011,.12),.02,metal);
         b.rod(edge(x-.119,s,h-.011,.12),edge(x,s,h,.12),.019,metal);
       }
     }
   }
   // Pulpit and stanchions share endpoints at both heights. The toe
   // bends out around the furling drum and lands on the anchor fitting.
   const pulpit=(t,h)=>lerp(edge(4.46,s,h,h>.5?.129:.108),[5.76,1.621+h,.134*s],t);
   for(const h of [.324,.647]){
     const tip=pulpit(1,h);
     b.rod(pulpit(0,h),tip,.019,metal,.019,14);
     b.ball(...tip,.02,.02,.02,metal);
     b.ball(...pulpit(0,h),.023,.023,.023,metal);
   }
   for(const [x,t] of [[4.59,.233],[5.43,1]]){
     const root=x>5?[x,1.638,.076*s]:edge(x,s,0,.077);
     b.rod(root,pulpit(t,.324),.019,metal,.019,14);
     b.rod(pulpit(t,.324),pulpit(t,.647),.019,metal,.019,14);
     b.rod(root,[x,root[1]+.024,root[2]],.038,metal,.035,16);
   }
   b.rod([5.76,2.268,0],[5.76,2.268,s*.134],.019,metal,.019,14);
   b.rod([5.76,2.268,s*.134],[5.737,2.132,.134*s],.015,metal);
   b.rod([5.737,2.132,.134*s],[5.611,2.132,.134*s],.015,metal);
   for(const x of [-4.72,-.35,4.89]){
     const [a,y,z]=edge(x,s,.043,.17);
     moulding(b,a,y-.036,z,.186,.03,.077,.009,metal);
     for(const d of ends)b.rod([a+d*.053,y-.027,z],[a+d*.061,y+.037,z],.02,metal);
     b.rod([a-.152,y+.037,z],[a+.152,y+.037,z],.022,metal,.022,14);
   }
   moulding(b,5.61,2.132,.134*s,.127,.084,.058,.016,s<0?0xcf171c:0x16a262);
   // Feed the furler line through small fairleads at the stanchion bases.
   if(s>0){
     const feed=[[5.51,1.79,.08],...stations.slice().reverse().map(x=>edge(x,s,.092,.141))];
     wire(b,feed,.009,0x364e6a);
     for(const x of stations)b.rod(edge(x,s,.093,.153),edge(x,s,.093,.061),.024,black);
   }
   for(const x of stations){
     for(const h of [.319,.635])b.rod(edge(x,s,h-.015,.114),edge(x,s,h+.024,.114),.025,metal);
   }
 }
 // Recessed anchor roller, shank, flukes and chain back to the windlass.
 b.box(5.67,1.649,0,.95,.064,.185,metal);
 b.rod([6.048,1.679,-.096],[6.048,1.679,.096],.065,black);
 b.rod([5.615,1.732,0],[6.145,1.648,0],.039,metal);
 b.rod([6.14,1.667,0],[6.145,1.37,0],.034,metal);
 for(const s of ends){
   b.box(5.87,1.688,.098*s,.522,.112,.019,metal);
   b.tri([6.145,1.34,0],[5.81,1.479,0],[6.001,1.482,.241*s],metal);
   b.rod([6.145,1.37,0],[5.93,1.462,.223*s],.05,metal,.018);
 }
 b.rod([4.793,1.565,0],[4.793,1.765,0],.117,alloy,.111,28);
 b.rod([4.793,1.765,0],[4.793,1.802,0],.071,metal,.071,24);
 b.rod([4.79,1.735,0],[5.99,1.691,0],.019,line);
 for(let i=0;i<15;i++)b.box(4.917+.045*i,1.738-.0016*i,0,.031,.038,.054,metal);
}

// Keep the line of sight through the dodger clear of the instrument pod.
// Positive Z is the starboard side of the console.
function pedestal(b){
 const x=-3.92,y=2.125;
 const p=(a,r,h=0)=>[x+h,y+r*Math.cos(a),r*Math.sin(a)];
 const shaft=(h,r,c,d)=>b.rod([x+h,y,0],[x+h+d,y,0],r,c,r,28);
 // Brushed ivory leather over the steel hoop. The fine whipping sits
 // just proud of the cover at each spoke, with a tactile centre mark.
 const grip=.019,leather=0xefbe8cd;
 b.tube(t=>p(t*2*pi,.45),192,grip,leather,20);
 const binding=(a,c)=>b.tube(t=>p(a,.45+grip*Math.cos(2*pi*t),grip*Math.sin(2*pi*t)),20,.0017,c,6);
 for(let i=0;i<8;i++){
   const a=i*pi/4;
   b.rod(p(a,.04),p(a,.45),.008,metal,.009,10);
   b.rod(p(a,.395),p(a,.45),.013,metal,.013,16);
   for(const s of ends)binding(a+s*.055,i?0xcabd9f:0xa98b5e);
 }
 for(let j=-6;j<=6;j++)binding(j*.0074,0xe3c593);
 shaft(-.041,.063,metal,.225);shaft(-.054,.055,black,.014);shaft(-.06,.035,metal,.01);
 b.rod([-3.76,1.423,0],[-3.76,2.26,0],.118,white,.107,24);
 b.rod([-3.76,1.426,0],[-3.76,1.475,0],.164,metal,.127,24);
 b.rod([-3.76,2.221,0],[-3.76,2.255,0],.111,black,.113,24);
 binnacle(b);
 b.rod([-3.764,2.047,-.194],[-3.764,2.047,-.38],.014,metal);
 b.rod([-3.764,2.047,-.38],[-3.703,2.29,-.392],.014,metal);
 b.ball(-3.703,2.29,-.392,.036,.04,.036,black);
}
// Each bow is a single tube from the port fitting, around both shoulders
// and down to starboard. The cloth and its fastenings use the same crown.
function biminiBow(b,{top,foot,r,aft,forward}){
 // Allow for the doubled fabric at the welt over each tube.
 const tube=v=>{
   const [x,y,z]=top(v);
   return [x,y-r-.002,z];
 };
 const leg=s=>{
   const base=foot(s),a=tube(s*.78),corner=tube(s*.95);
   const knee=lerp(corner,base,.22/Math.hypot(...base.map((n,i)=>n-corner[i])));
   const path=[base,lerp(base,knee,.95)];
   for(let i=0;i<=8;i++){
     const t=i/8;
     path.push(lerp(lerp(knee,corner,t),lerp(corner,a,t),t));
   }
   b.rod(base,lerp(base,knee,.078),r+.006,metal,r+.006,12);
   return path;
 };
 const points=leg(-1);
 for(let i=-12;i<=12;i++)points.push(tube(i*.06));
 points.push(...leg(1).reverse());
 b.tube(t=>points[Math.round(t*(points.length-1))],points.length-1,r,metal,12);

 // Webbing wraps under the steel and returns to the canvas on both sides.
 for(const v of [-.72,-.36,.36,.72]){
   b.skin((u,w)=>{
     const [x,y,z]=tube(v+(w-.5)*.042),a=pi*(.5+u);
     return [x+(r+.003)*Math.sin(a),y+(r+.003)*Math.cos(a),z];
   },12,2,shade);
   for(const seam of [aft,forward])b.skin((u,w)=>{
     const t=v+(w-.5)*.042;
     const [x,y,z]=seam(r+.003,t);
     const [,baseY,baseZ]=tube(t);
     return [x,mix(baseY,y,u),mix(baseZ,z,u)];
   },1,2,shade);
 }
 // Raised welt directly over the bow.
 b.tube(t=>top(2*t-1),32,.005,shade,7);
}

function bimini(b,panes,screen){
 const cloth=panes?blue:0x3273b54,hem=panes?shade:0x3364759;
 const hinge=(s,t)=>{
   b.rod(pushpit(s,t-.047),pushpit(s,t+.047),.047,metal,.047,12);
   const [x,y,z]=pushpit(s,t);
   b.rod([x,y,z],[x,y+.064,z],.018,alloy);
   b.rod([x,y+.064,z-.024],[x,y+.064,z+.024],.011,metal,.011,12);
   return [x,y+.064,z];
 };
 const socket=(x,y,z,r)=>{
   b.rod([x,y,z],[x,y+.016,z],r+.029,metal,r+.024,16);
   return [x,y+.012,z];
 };
 // Aft to forward: stern hoop, closely paired folding bows, the swept
 // traveller arch on the side decks and the upright at the dodger.
 const bow=(x,y,half,drop,r,foot)=>({top:v=>[x,y-drop*v*v,half*v],r,foot});
 const arch=bow(-3.61,3.037,1.419,.154,.034,
   s=>socket(-4.29,sheer(-4.29),s*1.555,.034));
 const stern=bow(-5.199,3.057,1.44,.235,.014,s=>hinge(s,.532));
 const rear=bow(-4.473,3.053,1.451,.184,.016,s=>hinge(s,.398));
 const front=bow(-4.261,3.05,1.45,.177,.016,s=>hinge(s,.264));
 const upright=bow(-3.157,2.951,1.336,.135,.019,s=>socket(-3.253,1.865,s*1.304,.019));

 // Tension the cover between the bows. The perimeter and both rows of
 // stitching follow the actual fabric, even on the slope to the dodger.
 function span(from,to,sag,skylight=false){
   const panel=(u,v)=>{
     const p=lerp(from.top(v),to.top(v),u);
     p[1]-=sag*Math.sin(pi*u);
     return p;
   };
   const length=to.top(0)[0]-from.top(0)[0];
   from.forward=(d,v)=>panel(d/length,v);
   to.aft=(d,v)=>panel(1-d/length,v);
   const n=Math.max(1,Math.ceil(length*15));
   if(skylight){
     // Clear sail-viewing panel between the paired bows and the arch.
     const insert=(u,v)=>panel(.12+.76*u,v-.5);
     panes?.skin(insert,n,16,port);
     for(const s of ends){
       b.skin((u,v)=>panel(u,s*(.5+.5*v)),n,8,cloth);
       b.skin((u,v)=>panel(s<0?.12*u:1-.12*u,v-.5),2,16,cloth);
       b.tube(t=>insert(t,s<0?0:1),n,.009,hem,6);
       b.tube(t=>insert(s<0?0:1,t),16,.009,hem,6);
     }
   }else b.skin((u,v)=>panel(u,2*v-1),n,32,cloth);
   if(!panes)return panel;
   for(const seam of [from.forward,to.aft])
     b.tube(t=>seam(.011,2*t-1),32,.0014,0x86909b,5);
   for(const s of ends){
     const hem=(u,t)=>{
       const [x,y,z]=panel(u,s);
       const scallop=Math.min(.058,.096*length)*Math.sin(pi*u);
       return [x,y-t*(.118-scallop),z];
     };
     b.skin(hem,n,2,blue);
     b.tube(t=>hem(t,0),n,.008,shade,7);
     b.tube(t=>hem(t,1),n,.006,shade,7);
     b.tube(t=>hem(t,.87),n,.0015,0x87909c);
     if(to.foot){
       const [x,y,z]=hem(1,.47);
       b.rod([x,y,z],[x,y,z+s*.006],.011,metal,.009,10);
     }
   }
   return panel;
 }
 const aft={top:v=>{
   const [x,y,z]=stern.top(v);
   return [x-.053,y-.006,z];
 }};
 span(aft,stern,0);
 span(stern,rear,.021);
 span(rear,front,.002);
 span(front,arch,.014,true);
 span(arch,upright,.013);
 const dodger=span(upright,{top:v=>screen(v,1)},.028);
 for(const frame of [stern,rear,front,arch,upright]){
   if(panes)biminiBow(b,frame);
   else b.tube(t=>{
     const p=frame.top(2*t-1);
     p[1]-=frame.r+.002;return p;
   },28,frame.r,0x2cbd0d2);
 }
 if(!panes)return;
 b.tube(t=>aft.top(2*t-1),32,.009,shade,8);
 // The track stays level above the curved arch on short bolted saddles.
 b.box(-3.61,3.075,0,.104,.046,2.31,metal);
 b.box(-3.61,3.102,0,.074,.012,2.29,line);
 for(const s of ends){
   for(const v of [.065,.414,.765]){
     const [x,y,z]=arch.top(v*s);
     b.rod([x,y-.003,z],[x,3.053,z],.031,metal,.031,12);
     b.rod([x,y,z],[x,y+.007,z],.043,black,.041,12);
   }
   b.box(-3.61,3.106,s*1.111,.109,.075,.115,black);
   b.rod([-3.61,3.128,1.111*s],[-3.61,3.128,0],.009,rope);
 }
 return dodger;
}

// Clear the sea hood where the dodger crosses the centre of the coachroof.
const dodgerScreen=(u,v)=>[-1.973+.089*u*u-.426*v,
 1.961+v*(.771-.06*u*u)+.235*(1-v)*(1-smooth(Math.abs(u),.36,.73)),u*(1.206-.194*v)];

// The actual canvas spans, skylight and bows form the view up the steps.
// The cabin pass only needs their undersides, not the traveller hardware.
export function cabinCanvas(b){
 bimini(b,null,dodgerScreen);
 for(const h of [0,1])b.tube(t=>dodgerScreen(2*t-1,h),32,.064,0x3273b54);
 for(const u of [-1,-.345,.345,1])b.tube(t=>dodgerScreen(u,t),4,.039,0x3273b54);
}

function cockpit(b,panes,ensign){
 // Running rigging outboard of the moulded well.
 for(const s of ends){
   for(const x of [-2.933,-3.677])winch(b,x,1.866,1.355*s,1,x< -3?0x263956:rope);
   coiledLine(b,-3.69,2.033,1.477*s,.91,0x25354a,s);
   b.rod([-3.69,2.046,1.434*s],[-3.69,2.044,1.517*s],.011,0x25354a);
   b.tube(t=>[-2.942-t*.74,1.975-.151*Math.sin(t*pi),s*(1.42+.034*t)],12,.012,rope);
   b.rod([-4.603,1.869,1.371*s],[-2.614,1.869,1.371*s],.012,alloy);
 }
 const screen=dodgerScreen;
 const dodger=bimini(b,panes,screen);
 for(const s of ends){
   // Tuck the side curtains behind the hem. The forward edge shares the
   // windscreen's covered bow, keeping the glazing clear between supports.
   const cheek=(u,v)=>{
     const bottom=lerp([-3.157,1.867,s*1.245],screen(s,0),u);
     const top=dodger(u,s);
     top[2]-=s*.012*(1-u);
     return lerp(bottom,top,v);
   };
   panes.skin(cheek,9,9,port);
   for(const u of [0,1]){
     b.skin((t,v)=>cheek(u===1?1-.22*t:.109*t,v),3,9,blue);
     rail(b,t=>cheek(u,t),.022,shade);
   }
   for(const v of [0,1])b.skin((u,t)=>cheek(u,v===1?1-.137*t:.108*t),9,2,blue);
 }
 panes.skin((u,v)=>screen(2*u-1,v),22,6,port);
 for(const u of [-1,-.345,.345,1])rail(b,t=>screen(u,t),.039,blue,4);
 for(const v of [0,1])rail(b,t=>screen(t*2-1,v),.066,blue);
 seats(b);
 pedestal(b);
 railGear(b,edge);
 ensign(b,-5.16,1.432,.425);
}

const mast=y=>[5.552-hunter.J-.014*(y-1.45)+.117*Math.sin(pi*(y-1.45)/(hunter.air-1.45)),y,0];
const head=mast(1.465+hunter.I),tack=[5.552,1.688,0];
export const forestay=t=>lerp(tack,head,t);
function rig(b){
 const {air,E,P}=hunter,base=3.378;
 const cable=(p,q,r=.008,col=line)=>b.rod(p,q,r,col,r,5);
 rail(b,t=>mast(1.927+(air-1.927)*t),.107,alloy,19);
 rail(b,t=>{
   const p=mast(2.002+(air-2.09)*t);p[0]-=.095;return p;
 },.026,line,19);
 b.rod(mast(air-.056),mast(air+.12),.062,white);
 b.rod(mast(air+.12),mast(air+.416),.013,metal,.006);
 // Masthead vane, wind indicator and the light on the mast's forward face.
 const vane=mast(air+.31);
 b.rod(vane,[vane[0]-.37,air+.326,0],.012,line);
 b.tri([vane[0]-.23,air+.315,0],[vane[0]-.376,air+.403,0],[vane[0]-.376,air+.30,0],redCloth);
 b.rod(mast(air+.025),mast(air+.09),.081,alloy);
 const [step]=mast(8.03);
 b.box(step+.124,8.03,0,.115,.217,.138,line);
 b.ball(step+.182,8.07,0,.049,.048,.061,white);
 b.rod([step+.147,7.953,0],[step+.153,7.922,0],.079,alloy,.059);
 // Reverse diagonals and two sets of swept spreaders on the B&R rig.
 for(const s of ends){
   const low=[.69,7.128,1.526*s],high=[.826,12.103,1.144*s];
   const chain=edge(.493,s,.037,.069);
   moulding(b,chain[0],chain[1]-.022,chain[2],.173,.047,.09,.013,metal);
   for(const tip of [low,high]){
     b.rod(mast(tip[1]-.066),tip,.048,alloy,.023);
     b.ball(...tip,.041,.044,.05,white);
     const root=mast(tip[1]-.066);
     b.rod(root,lerp(root,tip,.14),.081,metal,.061);
     b.rod(lerp(root,tip,.926),tip,.032,line);
   }
   wire(b,[chain,low,high,mast(17.437)],.011,line);
   for(const [a,d] of [[chain,mast(7.067)],[low,mast(12.036)],[low,mast(2.228)],[high,mast(7.28)]])
     cable(a,d,.009,line);
   for(const top of [low,mast(7.067)]){
     const at=t=>lerp(chain,top,t);
     b.rod(chain,at(.081),.017,metal);
     b.rod(at(.017),at(.061),.025,alloy);
     for(const t of [.011,.063])b.rod(at(t),at(t+.005),.032,metal);
   }
   b.rod(edge(.66,s,.056,.492),mast(4.032),.03,metal);
   for(const dx of [-.05,.041]){
     const foot=mast(2.03),cap=mast(air-.136);
     foot[0]+=dx;cap[0]+=dx;foot[2]=s*.137;cap[2]=s*.085;
     cable(foot,cap,.011,dx<0?rope:line);
   }
 }
 // A small Jolly Roger on the port signal halyard, outboard of the sail.
 const signal=[.74,12.093,-1.133];
 cable(signal,[.493,1.601,-1.855],.008,rope);
 b.skin((u,v)=>[.696-.992*u-.022*v,11.766-.745*v-.117*u+.046*Math.sin(7*u),
   -1.224-.23*u+.067*Math.cos(8*u+v)],23,8,black,(u,v)=>[-8-v,u]);

 // Full furling mainsail. Camber is forward of mid-chord. The foot
 // follows the sloping aluminium boom, with increasing twist aloft.
 const yaw=.185;
 function main(u,v){
   const span=E*(1-v)+.109*v+.115*Math.sin(pi*v),angle=yaw+.178*v;
   const h=base+P*v;
   const belly=.126*Math.sin(pi*Math.pow(u,.838))*(.57+.43*Math.sin(pi*v));
   return [mast(h)[0]-.139-span*u*Math.cos(angle),h+(.412-.071*Math.sin(pi*u))*u*(1-v),
     -span*(Math.sin(angle)*u+belly)];
 }
 b.rod(mast(base-.116),main(0,0),.067,metal);
 b.rod(mast(base-.232),mast(base-.014),.132,alloy);
 const clew=main(1,0);
 const boom=u=>[mix(mast(base)[0]-.028,clew[0]-.2,u),base-.123+.422*u,mix(0,clew[2]-.042,u)];
 b.loft([0,.97,1].map(u=>{
   const [x,y,z]=boom(u);
   return [[x,y-.107,z-.071],[x,y+.103,z-.082],[x,y+.103,z+.082],[x,y-.107,z+.071]];
 }),[alloy,white,alloy,0x9babb9]);
 b.box(...boom(1),.075,.194,.158,line);
 for(const s of ends){
   const p=t=>{const v=boom(t);v[1]+=.071;v[2]+=.084*s;return v};
   b.tube(p,8,.011,metal);
   for(const t of [.051,.32,.45,.81,.98])b.box(...p(t),.055,.058,.015,metal);
 }
 for(const y of [2.244,2.527,2.81]){
   const [x]=mast(y);
   b.rod([x,y,-.129],[x,y,.129],.079,line);
   b.rod([x,y,-.134],[x,y,.134],.061,metal);
 }
 b.rod(mast(2.139),boom(.32),.045,alloy);
 b.rod(mast(2.139),boom(.19),.069,white);
 // Traveller, tackle, outhaul and vang.
 b.box(-3.602,3.134,-.657,.133,.088,.307,line);
 for(let i=0;i<4;i++){
   const top=boom(.831+i*.023);
   const bottom=[-3.602,3.144,-.60-.036*i];
   cable(top,bottom,.013,i%2?rope:line);b.ball(...lerp(top,bottom,.295),.042,.067,.035,metal);
 }
 cable(boom(.96),mast(air-.184),.009,rope);
 cable(boom(1),main(.998,0),.022,line);
 // Furler, tack swivel, dark UV protection on leech and foot, sheets.

 cable(tack,head,.021,line);
 b.rod(lerp(tack,head,.976),lerp(tack,head,.987),.055,alloy);
 b.rod(lerp(tack,head,.986),head,.031,line);
 b.rod(tack,lerp(tack,head,.026),.055,metal,.043,18);
 b.rod(tack,lerp(tack,head,.009),.113,blue,.098,24);
 const jib=(u,v)=>{
   const [x,y]=lerp(lerp(tack,head,.014),lerp(tack,head,.984),v);
   const span=3.895*(1-v)+.026-.095*Math.sin(pi*v);
   return [x-span*u,y+.997*u*(1-v)-.053*Math.sin(u*pi)*(1-v),
     -span*((.24+.174*v)*u+.113*Math.sin(pi*Math.pow(u,.82)))];
 };
 // Keep all the canvas at the end of the batch. The boom, forestay
 // and furling drum remain on deck while tied up.
 const cloth=b.count;
 b.skin(main,36,48,0xfffcf4,(u,v)=>[2.002+.496*u*(1-v),.002+.996*v]);
 for(const u of [0,1])rail(b,v=>main(u,v),.018,alloy,24);
 rail(b,u=>main(u,0),.018,white,21);
 // Headboard, halyard shackle and the gooseneck pivot at the foot.
 b.rod(main(0,1),mast(air-.105),.013,rope);
 b.box(...main(.47,.993),.178,.116,.035,alloy);
 const foresail=b.count;
 // Split at the protective strips so that their edges are flush even
 // when viewed from the reverse side or in the water reflection.
 const split=v=>Math.max(.28,1-.043/(1.02-v));
 b.skin((u,v)=>{
   const k=mix(.017,1,v);
   return jib(u*split(k),k);
 },33,52,0xf7faf9,(u,v)=>[2.503+.491*(1-u*(1-v)),.002+.996*v]);
 b.skin((u,v)=>{
   const k=mix(.017,1,v);
   return jib(mix(split(k),1,u),k);
 },4,52,0x101b32);
 b.skin((u,v)=>jib(u,.017*v),35,3,0x101b32);
 rail(b,t=>jib(1,t),.023,blue,28);
 rail(b,t=>jib(0,t),.02,alloy,25);
 // Small yarn telltales just abaft the luff, on either face.
 for(const h of [.22,.49,.707])for(const s of ends){
   b.tube(t=>{
     const p=jib(.082+t*.259/(3.9*(1-h)),h);
     p[1]-=t*(.061+.016*Math.sin(8*t));p[2]+=.023*s;
     return p;
   },9,.009,s<0?0xc32324:0x216953);
 }
 b.ball(...jib(.973,.008),.057,.057,.039,metal);
 for(const s of ends)wire(b,[jib(1,0),[-.668,1.561,1.683*s],[-2.92,1.953,1.405*s]],.012,rope);
 return {cloth,foresail};
}
const redCloth=0xcd3c34;
export function tinuviel(b,panes,ensign,skipper){
 shell(b);deckhouse(b);deckGear(b);cockpit(b,panes,ensign);
 const hatch=companion(b,false);
 const ranges={hatch,start:b.count,...rig(b),crew:b.count};
 // Fit the removable helm seat only for the crewed pass. The walk-through
 // stays open between the quarter seats when exploring aboard.
 moulding(b,-4.527,1.674,0,.438,.065,.806,.029,white);
 moulding(b,-4.527,1.734,0,.436,.064,.807,.031,0xb938573);
 skipper(b,-4.42,1.832,0,.146);
 return ranges;
}
