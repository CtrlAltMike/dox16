import * as T from 'three';
import {coiledLine,winch} from './deck-hardware.js';

// Hunter 41 manual, pp. 36B–38 and 50B. Metres, X points to the bow,
// Y up from DWL, positive Z to starboard. LOA includes the bow roller.
export const hunter={loa:12.29,lwl:10.82,beam:4.04,air:19.15,I:15.715,J:3.962,P:15.455,E:5.95};
const white=0xfafbf6,deck=0xe3e5df,metal=0x3bac8d3,alloy=0xb3bec8,port=0x21a3548,
  blue=0x141e33,shade=0x202e49,black=0x0b0f15,line=0x545e67,rope=0xede7d7,oak=0x5945527,
  ends=[-1,1],pi=Math.PI, mix=T.MathUtils.lerp, smooth=T.MathUtils.smoothstep;
const lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
function wire(b,points,r,c=metal){
 for(let i=1;i<points.length;i++)b.rod(points[i-1],points[i],r,c,r,6);
}
function rail(b,path,r,c=metal,n=16){
 wire(b,Array.from({length:n+1},(_,i)=>path(i/n)),r,c);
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
 g.fillStyle=g.strokeStyle='#d2dbe1';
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
 g.strokeStyle='#c1cddb';g.lineWidth=20;g.lineCap='round';
 for(const [x,y,offset] of [[1241,276,.47],[1016,624,1.93],[1466,624,3.91]]){
   g.beginPath();
   for(let j=0;j<=500;j++){
     const r=9+212*j/500,a=offset-j*.0506;
     g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));
   }
   g.stroke();
 }
 g.restore();
 g.save();g.translate(41,236);g.scale(2.81,2.81);insignia(g);g.restore();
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
     stitch(0,y,1024,end);stitch(0,y+4,1024,end+4,2,'#ffffffbf');
   }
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
     g.fillStyle='#0e57a4';g.beginPath();g.ellipse(116,476,33,26,0,0,2*pi);g.fill();
     g.fillStyle='white';g.fill(new Path2D('M98 491 L119 456 L115 487 Z M120 488 L123 470 L136 484 Z'));
     g.fillStyle='#264767';g.font='italic bold 39px Georgia';g.textAlign='center';g.fillText('H 41',117,550);
   }
   g.restore();
 }
}
export function tinuvielMaps(){
 return {nameplate:paintMap(2048,1024,artwork),sailcloth:paintMap(2048,2048,panels)};
}

// Cubic station interpolation, measured off the deck hardware plan.
const stations=[
 [-6.145,1.02],[-5.96,1.31],[-5.61,1.57],[-5.21,1.68],[-4.35,1.812],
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
 const stern=y=>-5.555-.59*smooth(y,0,.16)+1.18*smooth(y,.16,1.43);
 const section=(u,y,s)=>sideAt(mix(stern(y),5.645,u),y,s);
 b.waterline=section;
 for(const s of ends){
   const bands=[[-.52,.094,0x11222e],[.094,.182,0xeaf4f7],[.182,1.30,0x070f21],
     [1.30,1.345,0xfafaf7],[1.345,1.377,metal],[1.377,1.399,deck]];
   for(const [lo,hi,col] of bands){
     const top=y=>y>=1.3;
     const point=(u,v)=>{
       const h=sheer(mix(stern(hi),5.645,u))-1.4;
       const y=mix(lo+(top(lo)?h:0),hi+(top(hi)?h:0),v);
       return section(u,y,s);
     };
     const print=col===0x070f21?(u,v)=>{
       const [x,y]=point(u,v);
       return [4+T.MathUtils.clamp((-x-.99)/4,0,.995),1-(1.38-y)/2];
     }:undefined;
     b.skin(point,96,print?19:3,col,print);
   }
   rail(b,t=>edge(mix(-4.96,5.608,t),s,-.038,-.003),.023,metal,51);
   // Shape the outer moulding of the scoop and the inset transom.
   b.skin((u,v)=>{
     const y=.16+1.24*v;
     const p=section(0,y,s);
     return [p[0]-.39*Math.sin(u*pi*.72)*smooth(v,0,.27),y,p[2]*(1-.25*u)];
   },10,26,white);
   b.skin((u,v)=>{
     const y=.16+1.24*v;
     const [x,,z]=section(0,y,s);
     return [x-.30*smooth(v,0,.27),y,mix(z*.75,s*.42,u)];
   },6,26,white);
   const q=(u,v)=>edge(mix(-4.966,5.645,u),s*v);
   b.skin(q,86,4,white);
   // Separate raised transom cheeks with the swim steps between.
   b.skin((u,v)=>[-5.26+.31*u,1.40+.006*u,s*(.42+v*mix(1.25,1.30,u))],2,3,white);
   const start=section(0,.16,s);
   b.quad(start,[start[0],.16,s*.42],[-5.55,.16,s*.42],[-5.55,.16,s*1.12],deck);
   b.skin((u,v)=>{
     const y=.16+1.24*v;
     return [stern(y)-.30*smooth(v,0,.27)+1.24*u,y,s*.418];
   },2,26,white);
 }
 b.skin((u,v)=>section(0,-.36+.52*v,u*2-1),6,13,0x152231);
 for(let j=0;j<4;j++){
   const x=-5.982+j*.25,y=.256+.296*j;
   b.box(x,y-.056,0,.391,.117,.855,white);
   b.box(x,y+.007,0,.293,.015,.766,0xa9b0ae);
   b.box(x+.12,y+.136,0,.09,.295,.83,deck);
 }
 for(const s of ends){
   wire(b,[[-6.12,.18,.49*s],[-6.03,.40,.49*s],[-5.48,.92,.49*s],[-5.35,1.16,.49*s]],.023);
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
 // Lettering follows the slope of the starboard transom panel.
 b.skin((u,v)=>{
   const y=.675+.189*v;
   const p=section(0,y,1);
   return [p[0]-.315,y,mix(.436,1.16,u)];
 },1,10,white,(u,v)=>[5.049+.322*u,.224+.126*v]);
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
 b.skin((u,v)=>roof(mix(-2.61,4.35,u),2*v-1),40,12,white);
 b.skin((u,v)=>coaming(4.35,v,2*u-1),1,8,deck);
 b.skin((u,v)=>coaming(-2.61,v,2*u-1),1,8,deck);
 for(const s of ends){
   b.skin((u,v)=>coaming(mix(-2.61,4.35,u),v,s),53,12,white);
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
     const z=(.38+.055*i)*s;
     const col=[0xd4d9ce,0x893830,0x25365c,rope][i];
     const lead=[1.174+.065*i,2.062,z];
     b.rod([1.616,2.309,.125*s],lead,.009,col);
     b.rod(lead,[-2.66,2.064,z],.009,col);
     b.rod([lead[0],2.013,z],[lead[0],2.089,z],.033,metal);
     b.box(-2.03,2.055,z,.217,.06,.047,black);
     b.rod([-2.113,2.081,z],[-1.924,2.107,z],.014,alloy);
   }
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
     b.rod([mix(-1.29,1.05,t),1.487+.036*t,s*(1.613+.042*t)],
           [mix(-1.29,1.05,t),1.503+.036*t,s*(1.613+.042*t)],.012,black);
   }
 }
 b.box(-1.52,2.024,0,1.29,.06,.86,deck);
 b.box(-1.18,2.06,0,.91,.047,.671,port);
 b.box(-2.631,1.767,0,.071,.606,.787,blue);
 b.box(-2.671,1.75,0,.036,.55,.664,oak);
 for(const [x,w] of [[.32,.547],[2.5,.61],[3.86,.352]]){
   const y=roof(x,0)[1]+.026;
   b.box(x,y,0,w,.078,w,alloy);
   b.box(x,y+.044,0,w-.069,.031,w-.069,port);
   for(const s of ends)b.box(x+w*.48,y+.059,w*.338*s,.042,.025,.082,metal);
 }
}

function deckGear(b){
 for(const s of ends){
   // Double lifelines and polished pushpit seats.
   const stations=[-3.94,-2.23,-.54,1.26,2.97,4.46];
   for(let i=0;i<stations.length;i++){
     const x=stations[i];
     b.rod(edge(x,s,.011,.088),edge(x,s,.651,.129),.016,metal,.013);
     b.box(...edge(x,s,.023,.09),.147,.033,.076,alloy);
     if(i)for(const h of [.324,.64]){
       const a=stations[i-1],sag=i===1?.048:.023;
       rail(b,t=>edge(mix(a,x,t),s,h-sag*Math.sin(pi*t),.12),.009,i===1?line:alloy,7);
       if(i===1){
         b.rod(edge(a,s,h,.12),edge(a+.142,s,h-.011,.12),.02,metal);
         b.rod(edge(x-.119,s,h-.011,.12),edge(x,s,h,.12),.019,metal);
       }
     }
   }
   for(const h of [.322,.656]){
     rail(b,t=>edge(mix(4.46,5.72,t),s,h,.073*(1-t)),.019);
     wire(b,[edge(-3.94,s,h,.122),[-4.64,1.4+h,s*1.586],[-5.21,1.41+h,s*1.37],[-5.26,1.41+h,s*.51]],.018);
   }
   wire(b,[edge(4.50,s,.028,.09),edge(4.79,s,.64,.079),[5.607,2.268,.054*s],[5.78,2.252,.046*s],[5.43,1.61,.06*s]],.019);
   for(const z of [1.353,.51])b.rod([-5.06,1.408,z*s],[-5.26,2.07,z*s],.021,metal);
   b.rod([-4.61,1.41,1.58*s],[-4.64,2.066,1.59*s],.021,metal);
   b.box(-4.888,1.787,s*1.291,.515,.066,.531,oak);
   b.rod([-5.10,2.052,1.41*s],[-5.11,2.92,1.43*s],.014,alloy,.007);
   for(const x of [-4.72,-.35,4.89]){
     const [a,y,z]=edge(x,s,.043,.17);
     b.box(a,y,z,.167,.058,.065,metal);b.rod([a-.152,y+.037,z],[a+.152,y+.037,z],.022,metal);
   }
   b.box(5.61,2.132,.07*s,.127,.084,.058,s<0?0xcf171c:0x16a262);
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
 b.rod([4.793,1.596,0],[4.793,1.765,0],.117,alloy);
 b.rod([4.793,1.765,0],[4.793,1.802,0],.071,metal);
 b.rod([4.79,1.735,0],[5.99,1.691,0],.019,line);
 for(let i=0;i<15;i++)b.box(4.917+.045*i,1.738-.0016*i,0,.031,.038,.054,metal);
}

function cockpit(b,panes,helm,ensign){
 // Coamings and recessed cockpit under the bimini.
 b.box(-3.695,1.417,0,2.186,.041,1.55,0xa58667);
 for(const s of ends){
   b.box(-3.615,1.571,s*1.04,2.052,.306,.557,deck);
   b.box(-3.608,1.746,s*.924,1.997,.084,.407,blue);
   b.box(-3.618,1.684,s*1.298,2.037,.367,.157,white);
   for(const x of [-2.933,-3.677])winch(b,x,1.866,1.355*s,1,x< -3?0x263956:rope);
   coiledLine(b,-3.69,2.061,1.467*s,.91,0x25354a);
   b.tube(t=>[-2.942-t*.74,1.975-.151*Math.sin(t*pi),s*(1.42+.034*t)],12,.012,rope);
   // Cockpit drain channel, cushion welt, mainsheet traveller end blocks.
   b.rod([-4.603,1.869,1.371*s],[-2.614,1.869,1.371*s],.012,alloy);
   b.rod([-4.593,1.777,.726*s],[-2.62,1.777,.726*s],.013,shade);
   b.box(-3.606,3.091,s*1.111,.114,.106,.121,black);
   b.rod([-3.61,3.128,1.111*s],[-3.6,3.128,0],.011,rope);
   // The swept stainless arch carries the traveller. No aft stay.
   wire(b,[[-4.29,1.439,s*1.554],[-3.63,2.937,s*1.335],[-3.61,3.021,s*1.184],[-3.6,3.065,0]],.047);
   wire(b,[[-4.32,1.446,s*1.569],[-4.035,1.986,s*1.523],[-3.16,2.91,s*1.26],[-3.12,2.953,0]],.029);
   b.box(-4.308,1.5,s*1.569,.169,.19,.079,alloy);
   b.box(-3.617,3.065,s*.575,.112,.073,1.147,metal);
   b.rod([-5.128,1.498,s*1.471],[-4.49,2.909,s*1.396],.021,metal);
   b.rod([-3.73,2.867,s*1.35],[-4.836,2.049,s*1.453],.019,metal);
   b.rod([-5.084,2.053,s*1.423],[-5.174,2.784,s*1.414],.014,metal);
 }
 // Curved dark navy canvas with edge binding, framed clear side
 // curtains and a narrow opening between dodger and shade.
 const canopy=(u,v)=>[-5.285+u*2.492+.108*v*v,
   2.975-.199*v*v-.226*u**4+.045*Math.sin(3*pi*u),1.415*v*(1-.145*u**4)];
 b.skin((u,v)=>canopy(u,v*2-1),28,16,blue);
 for(const u of [0,.29,.65,1])rail(b,t=>canopy(u,2*t-1),.013,u===0?shade:line);
 for(const s of ends){
   b.skin((u,v)=>{
     const p=canopy(u,s);p[1]-=v*(.09+.057*Math.sin(3*pi*u));return p;
   },26,2,blue);
   rail(b,t=>canopy(t,s),.011,alloy,24);
   b.tube(t=>{
     const p=canopy(t,s);p[1]-=.09+.057*Math.sin(3*pi*t);return p;
   },28,.009,0x68788b);
   for(const u of [.09,.34,.62,.88]){
     const [x,y,z]=canopy(u,s);
     b.rod([x,y-.044,z],[x,y-.044,z+s*.009],.013,metal);
   }
   const cheek=(u,v)=>[-3.157+1.108*u-.382*u*v,1.888+.886*v-.113*u*v,
     s*(1.288-.206*v-.078*u)];
   panes.skin(cheek,9,9,port);
   for(const u of [0,1]){
     b.skin((t,v)=>cheek(u===1?1-.22*t:.109*t,v),3,9,blue);
     rail(b,t=>cheek(u,t),.022,shade);
   }
   for(const v of [0,1])b.skin((u,t)=>cheek(u,v===1?1-.137*t:.108*t),9,2,blue);
   b.rod([-3.07,1.924,s*1.244],[-2.494,2.67,s*1.034],.022,metal);
   b.rod([-2.432,2.654,s*1.006],[-2.118,1.928,s*1.195],.026,metal);
   b.rod([-3.41,1.889,s*1.237],[-3.145,2.707,s*1.087],.016,metal);
 }
 const screen=(u,v)=>[-1.973+.089*u*u-.426*v,1.961+v*(.771-.06*u*u),u*(1.206-.194*v)];
 panes.skin((u,v)=>screen(2*u-1,v),22,6,port);
 for(const u of [-1,-.345,.345,1])rail(b,t=>screen(u,t),.039,blue,4);
 for(const v of [0,1])rail(b,t=>screen(t*2-1,v),.066,blue);
 b.skin((u,v)=>lerp(screen(v*2-1,1),canopy(1,v*2-1),u),6,14,shade);
 b.box(-4.46,1.578,.018,.46,.32,.809,deck);
 b.box(-4.441,1.757,.018,.443,.073,.79,blue);
 helm(b,-4.42,1.832,-.086);
 b.box(-3.84,2.398,0,.175,.302,.438,white);
 b.box(-3.94,2.408,0,.037,.235,.371,black);
 b.box(-3.961,2.408,0,.01,.192,.327,0x506f7e);
 // Cooler strapped to its starboard rack, Lifesling and port barbecue.
 b.box(-5.413,1.769,.956,.485,.064,.811,oak);
 b.box(-5.398,1.987,.958,.419,.412,.697,0x164eba);
 b.box(-5.398,2.212,.958,.447,.076,.732,white);
 for(const z of [.696,1.218]){
   wire(b,[[-5.151,1.78,z],[-5.161,2.26,z],[-5.639,2.26,z],[-5.657,1.77,z]],.02,shade);
   b.box(-5.661,2.061,z,.024,.061,.06,metal);
 }
 b.box(-5.665,1.984,.954,.026,.07,.169,white);
 b.box(-5.679,1.984,.954,.009,.035,.125,blue);
 for(const s of ends){
   b.box(-5.624,2.173,.958+s*.222,.024,.079,.055,alloy);
   b.box(-5.40,2.014,.958+s*.363,.26,.034,.026,white);
 }
 b.box(-4.91,1.765,1.645,.37,.581,.142,ivoryBag);
 b.box(-4.91,2.036,1.649,.423,.082,.198,white);
 for(const x of [-5.024,-4.80])b.box(x,1.766,1.723,.013,.568,.01,0xc6bca7);
 b.skin((u,v)=>[-5.09+u*.36,1.885+.089*v,1.722],1,1,white,(u,v)=>[5.035+.34*u,.073+.096*v]);
 b.rod([-5.054,1.75,-1.292],[-5.17,2.02,-1.245],.037,metal);
 b.rod([-5.17,2.021,-1.245],[-5.17,2.213,-1.245],.313,metal);
 b.ball(-5.17,2.196,-1.245,.305,.095,.305,alloy);
 b.rod([-5.17,2.181,-1.245],[-5.17,2.202,-1.245],.316,black,.316,22);
 for(const dz of [-.091,.091])b.rod([-5.174,2.259,-1.245+dz],[-5.174,2.321,-1.245+dz],.013,metal);
 b.rod([-5.174,2.321,-1.34],[-5.174,2.321,-1.15],.02,oak);
 b.box(-5.283,1.764,-.708,.223,.345,.289,0xc82e21);
 ensign(b,-5.191,1.43,.413);
}
const ivoryBag=0xeee9d6;

function rig(b){
 const {air,E,P,J,I}=hunter,base=3.378;
 const mast=y=>[5.552-J-.014*(y-1.45)+.117*Math.sin(pi*(y-1.45)/(air-1.45)),y,0];
 const cable=(p,q,r=.008,col=line)=>b.rod(p,q,r,col,r,5);
 rail(b,t=>mast(1.927+(air-1.927)*t),.107,alloy,19);
 rail(b,t=>{
   const p=mast(2.002+(air-2.09)*t);p[0]-=.095;return p;
 },.026,line,19);
 b.rod(mast(air-.056),mast(air+.12),.062,white);
 b.rod(mast(air+.12),mast(air+.416),.013,metal,.006);
 b.rod(mast(air+.304),[1.06,air+.333,-.054],.021,redCloth);
 // Reverse diagonals and two sets of swept spreaders on the B&R rig.
 for(const s of ends){
   const low=[.69,7.128,1.526*s],high=[.826,12.103,1.144*s];
   const chain=edge(.493,s,.037,.069);
   for(const tip of [low,high]){
     b.rod(mast(tip[1]-.066),tip,.048,alloy,.023);
     b.ball(...tip,.041,.044,.05,white);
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
   const span=E*(1-v)+.109*v,angle=yaw+.178*v;
   const h=base+P*v;
   const belly=.117*Math.sin(pi*Math.pow(u,.838))*(.57+.43*Math.sin(pi*v));
   return [mast(h)[0]-.139-span*u*Math.cos(angle),h+(.412-.071*Math.sin(pi*u))*u*(1-v),
     -span*(Math.sin(angle)*u+belly)];
 }
 b.skin(main,36,48,0xfffcf4,(u,v)=>[2.002+.496*u*(1-v),.002+.996*v]);
 for(const u of [0,1])rail(b,v=>main(u,v),.018,alloy,24);
 rail(b,u=>main(u,0),.018,white,21);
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
 const head=mast(1.465+I),tack=[5.552,1.688,0];
 cable(tack,head,.021,line);
 b.rod(tack,lerp(tack,head,.026),.068,metal,.048);
 b.rod(tack,lerp(tack,head,.008),.113,blue);
 const jib=(u,v)=>{
   const [x,y]=lerp(lerp(tack,head,.014),lerp(tack,head,.984),v);
   const span=3.895*(1-v)+.026;
   return [x-span*u,y+.997*u*(1-v)-.053*Math.sin(u*pi)*(1-v),
     -span*((.24+.174*v)*u+.113*Math.sin(pi*Math.pow(u,.82)))];
 };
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
}
const redCloth=0xcd3c34;
export function tinuviel(b,panes,helm,ensign){
 shell(b);deckhouse(b);deckGear(b);cockpit(b,panes,helm,ensign);
 const rigStart=b.count;
 rig(b);return rigStart;
}
