// Seattle Police Harbor Patrol. X forward, Y up from the water, Z starboard.
// Patrol 2 is the 37'8" Jensen/Kvichak fire & rescue boat. Patrol 9 is the
// 45' RB-M C. The lines and fittings are reconstructed from fleet photographs.
import * as T from 'three';
import {coiledLine} from './deck-hardware.js';

const white=0xf9faf9,aluminum=0xb9c2c6,metal=0x3c3c9cd,deck=0x858d96,
  rubber=0x20232a,gasket=0x11151a,windowTint=0x2213c4c,navy=0x142236,
  blue=0x216dad,red=0xc22624,orange=0xff4b18,yellow=0xffbc3e,rope=0xe5dec7,
  sides=[-1,1],pi=Math.PI,mix=T.MathUtils.lerp;
const between=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
function pipe(b,points,r=.023,c=metal){
 for(let i=1;i<points.length;i++)b.rod(points[i-1],points[i],r,c,r,7);
}
function rail(b,path,r=.021,c=metal,n=18){
 pipe(b,Array.from({length:n+1},(_,j)=>path(j/n)),r,c);
}

// One sheet of lettering shared by both boats. The shields are drawn at
// decal scale, so no external photographs are needed in the offline tour.
const marks={
 police:[8,4,1290,273],city:[8,295,1110,210],rescue:[1150,305,685,159],
 service:[8,532,1990,186],nine:[8,770,794,192],two:[810,755,340,250],
 crest:[1210,751,240,260],stern:[1484,744,551,270],
 aft9:[8,1036,550,338],aft2:[580,1036,550,338],mast9:[1202,1040,230,246],
 patrol:[1452,1050,557,132],yard:[1480,1220,510,119]
};
export function patrolGraphics(){
 const c=document.createElement('canvas');c.width=2048;c.height=1536;
 const g=c.getContext('2d');
 function print(name,lines,color='#0e1220',weight=700){
   const [x,y,w,h]=marks[name];
   g.textAlign='center';g.fillStyle=color;
   g.font=weight+' 180px Arial, sans-serif';
   for(const [i,line] of lines.entries()){
     const m=g.measureText(line),height=h/lines.length;
     const width=(name.startsWith('aft')&&i===1)?.29:.966;
     g.save();g.translate(x+w*.5,y+height*(i+.91));
     g.scale(w*width/m.width,height*.82/m.actualBoundingBoxAscent);
     g.fillText(line,0,0);g.restore();
   }
 }
 print('police',['POLICE'],'#0e1220',500);print('city',['SEATTLE']);
 print('service',['SEATTLE POLICE'],'#fffef8',900);
 print('rescue',['RESCUE']);print('nine',['Patrol 9']);
 print('two',['2']);print('mast9',['9']);
 print('stern',['SEATTLE','POLICE']);print('aft2',['PATROL','2']);print('aft9',['PATROL','9']);
 print('patrol',['HARBOR PATROL']);print('yard',['KVICHAK'],'white');
 g.save();g.translate(1330,880);
 const shield=new Path2D('M-99 -92 L-55 -79 L0 -117 L54 -79 L99 -92 Q83 -45 101 6 Q104 72 0 115 Q-104 72 -101 6 Q-81 -45 -99 -92Z');
 g.fillStyle='#d7ae53';g.fill(shield);g.lineWidth=6;g.strokeStyle='#8d6329';g.stroke(shield);
 g.scale(.88,.88);g.fillStyle='#223c70';g.fill(shield);
 g.fillStyle='#ffde85';g.font='bold 38px Arial';g.fillText('POLICE',0,-35,168);
 g.beginPath();g.arc(0,20,49,0,pi*2);g.strokeStyle='#eccc82';g.lineWidth=10;g.stroke();
 g.fillStyle='#80aed4';g.fill();
 g.fillStyle='#eee7ce';g.fill(new Path2D('M-40 27 L-18 6 L-7 13 L11 -10 L44 28Z'));
 g.fillStyle='#1b4774';g.fillRect(-33,32,66,10);
 g.restore();
 const texture=new T.CanvasTexture(c);texture.anisotropy=8;
 return {value:texture};
}
function label(b,key,face,flip=false,steps=1){
 const [x,y,w,h]=marks[key];
 b.skin(face,steps,steps===1?1:5,white,(u,v)=>[4+(x+w*(flip?1-u:u))/2048,1-(y+h*(1-v))/1536]);
}
function sideMark(b,key,s,x,y,z,width,height){
 label(b,key,(u,v)=>[x+width*(u-.5),y+height*(v-.5),z*s],s<0);
}
function cleat(b,x,y,z){
 b.box(x,y+.012,z,.236,.029,.094,metal);
 for(const d of [-.068,.068])b.rod([x+d,y,z],[x+d,y+.09,z],.018,metal);
 b.rod([x-.176,y+.086,z],[x+.176,y+.086,z],.022,metal);
}

function hull(b,large){
 const stern=large?-6.08:-4.86,bow=large?6.83:5.74,end=large?-6.83:-5.74;
 const beam=large?2.008:1.923;
 const height=u=>large?.874+.853*u**4.7:1.177+.515*u**3.8;
 const at=x=>(x-stern)/(bow-stern);
 const width=u=>beam*(.941+.059*Math.sin(pi*Math.min(1,u*1.33)))*(1-u**(large?5.25:8.6));
 const station=(u,y,s)=>{
   const h=height(u),d=(h-y)/h;
   const chine=.23+.37*u**4;
   return [mix(stern,bow,u)-(large?1.34:.91)*d*u**4.5,y,
     s*width(u)*(1-(.044+.36*u**3)*d-.47*Math.max(0,chine-y))];
 };
 b.waterline=station;
 const rim=(u,s,dy=0,inset=0)=>[mix(stern,bow,u),height(u)+dy,s*(width(u)-inset)];
 const edge=(x,s,dy=0,inset=0)=>rim(at(x),s,dy,inset);
 const water=u=>.095+.37*u**5;
 const floor=large?.882:.575,step=large?stern:-1.34;
 const bands=[[u=>-.48,water,0x172128],[water,u=>water(u)+.083,large?white:blue],
   [u=>water(u)+.083,height,0x4f2f4f3]];
 for(const [lo,hi,c] of bands){
   for(const s of sides)b.skin((u,v)=>station(u,mix(lo(u),hi(u),v),s),70,9,c);
   b.skin((u,v)=>station(0,mix(lo(0),Math.min(hi(0),floor),v),2*u-1),1,8,c);
 }
 // Recess the open afterdeck between bulwarks on Patrol 2.
 b.skin((u,v)=>rim(mix(at(step),1,u),2*v-1,.004),56,1,deck);
 if(!large){
   b.skin((u,v)=>[mix(stern,step,u),floor,(2*v-1)*(width(at(mix(stern,step,u)))-.095)],18,1,aluminum);
   b.box(step, .875,0,.05,.612,3.81,white);
 }
 for(const s of sides){
   if(!large){
     b.skin((u,v)=>edge(mix(stern,step,u),s,0,.118*v),18,1,white);
     b.skin((u,v)=>edge(mix(stern,step,u),s,-.607*v,.118),18,1,aluminum);
     b.box(stern-.02,.869,s*1.187,.085,.609,1.183,white);
     rail(b,t=>edge(mix(stern,step,t),s,-.112,.158),.021,yellow);
     // The big hull lettering follows the changing flare right to the bow.
     label(b,'police',(u,v)=>{
       const p=station(at(-.69+3.43*u),.372+.704*v+.062*u**3,s);p[2]+=.011*s;return p;
     },s<0,32);
   }else{
     label(b,'nine',(u,v)=>{
       const p=station(at(-4.034+1.423*u),.58+.238*v,s);p[2]+=.012*s;return p;
     },s<0,12);
     b.box(-5.554,.712,1.925*s,.476,.134,.029,rubber);
     sideMark(b,'yard',s,-5.554,.712,1.942,.441,.093);
   }
   // Continuous D-section rubber fender, with a raised centre rubbing rib.
   const r=large?.195:.069;
   const profile=(u,v)=>{
     const dip=large?.51-.316*T.MathUtils.smoothstep(u,.38,.9):.037;
     const a=v*pi;
     const p=station(u,height(u)-dip+r*Math.cos(a),s);
     p[2]+=s*(r*Math.sin(a)+.012);return p;
   };
   b.skin(profile,80,14,rubber);
   b.skin((u,v)=>between(profile(0,u),station(0,profile(0,u)[1],s*.945),v),14,1,rubber);
   for(const v of [.22,.49,.82])rail(b,t=>profile(t,v),large?.012:.007,0x30333a,44);
   // Clamp strips and recessed stainless fasteners at the fender joints.
   for(let j=1;j<9;j++){
     const u=j/9;
     for(const v of [.145,.863]){
       const [x,y,z]=profile(u,v);
       b.rod([x,y,z],[x,y,z+s*.014],large?.024:.015,metal);
     }
   }
   for(let j=1;j<9;j++)rail(b,t=>profile(j/9,t),.009,gasket,8);
   if(large){
     b.skin((u,v)=>rim(u,s,.016,Math.min(.126,width(u))*v),66,1,white);
     // Flat boarding tread and low cutout amidships.
     b.box(-.877,.807,1.968*s,2.19,.126,.113,navy);
     b.box(-.877,.899,1.888*s,2.27,.053,.281,0xdd9d35);
     for(let i=0;i<35;i++)b.box(-1.933+i*.062,.929,s*1.891,.012,.008,.237,0x996436);
     rail(b,t=>rim(t,s,-.027),.016,white,44);
   }else{
     for(const x of [-4.366,-3.938,-1.662]){
       const [cx,y,z]=station(at(x),.596,s);
       b.ball(cx,y,z,.103,.046,.013,metal);
       b.ball(cx,y,z,.083,.03,.017,rubber);
     }
     rail(b,t=>station(mix(.024,.992,t),height(mix(.024,.992,t))-.172,s),.012,aluminum,46);
     b.rod(edge(-4.476,s,-.034,-.061),edge(-4.476,s,-.349,-.023),.014,rope);
   }
   for(const x of large?[-5.59,-2.46,1.03,4.92]:[-4.59,-1.75,1.06,4.45])cleat(b,...edge(x,s,.024,.091));
   // A pair of spray rails below the forward chine.
   rail(b,u=>{
     const t=mix(.61,.977,u),p=station(t,.19+.60*u*u,s);p[2]+=.021*s;return p;
   },.032,white,28);
 }
 // Low stern platform with flush inspection covers and twin waterjets.
 const low=large?.37:floor;
 b.box((end+stern)*.5,low-.068,0,stern-end,.132,3.537,deck);
 for(const s of sides){
   b.box((end+stern)*.5,low+.002,s*1.03,.364,.017,.573,aluminum);
   b.box((end+stern)*.5,low+.019,s*1.11,.067,.018,.037,rubber);
   b.rod([stern+.01,.127,.955*s],[end+.16,.062,.955*s],.246,rubber,.183,15);
   b.rod([end+.224,.068,.955*s],[end+.051,.048,.955*s],.193,metal,.158,16);
   b.rod([end+.052,.048,.955*s],[end+.042,.048,.955*s],.135,rubber,.135,16);
   b.rod([end,low+.019,s*1.704],[stern,low+.02,s*1.704],.036,metal);
   for(const dz of [-.237,.237]){
     const z=.955*s+dz;
     b.rod([stern-.026,low-.126,z],[end+.127,.111,z],.028,metal);
     b.rod([end+.237,.188,z],[end+.112,.096,z],.042,rubber);
   }
   for(let i=0;i<6;i++)b.box((end+stern)*.5,low+.013,s*(.31+.061*i),.421,.026,.025,rubber);
   const z=large?1.092:1.19;
   label(b,s>0?'stern':large?'aft9':'aft2',(u,v)=>[stern-.069,low+.051+v*(large?.396:.491),s*z+(u-.5)*.925]);
 }
 b.rod([end,low-.029,-1.76],[end,low-.029,1.76],.045,rubber);
 // White anchor plate around the stem.
 for(const s of sides){
   const endY=height(1);
   b.skin((u,v)=>{
     const p=station(1-.021*u,endY-.716*(1-v),s);
     p[0]+=.025;p[2]+=s*.036;return p;
   },4,3,white);
 }
 return {edge,stern,floor};
}

// Glaze the actual openings. Trim and seals follow the slope of the glass,
// including the reverse-raked windshield on the response boat.
function glazing(b,glass,face,front=false){
 function ring(u,round,inset){
   if(u===1)u=0;
   const angle=2*pi*u;
   const corner=Math.min(3,Math.floor(4*u));
   const r=round*.089;
   const x=(corner===0||corner===3)?1-r-inset:r+inset;
   const y=corner<2?1-r-inset:r+inset;
   return [x+r*Math.cos(angle),y+r*Math.sin(angle)];
 }
 const rectangle=u=>ring(u,0,0);
 const outer=u=>ring(u,1,.037),inner=u=>ring(u,.81,.071),seal=u=>ring(u,.72,.084);
 function surround(from,to,h,c){
   b.skin((u,v)=>face(...between(from(u),to(u),v),h),28,1,c);
 }
 surround(rectangle,outer,0,white);
 surround(outer,inner,.008,metal);
 surround(inner,seal,.011,gasket);
 glass.skin((u,v)=>face(...between([.5,.5],seal(u),v),.002),28,1,windowTint);
 if(front){
   const p=face(.535,.044,.037);
   b.rod(p,face(.322,.512,.061),.013,gasket);
   b.rod(face(.292,.317,.061),face(.354,.79,.061),.019,rubber);
   b.ball(...p,.042,.039,.039,metal);
 }else{
   // Opening panes with an upper rain channel and two latch dogs.
   b.rod(face(.078,.972,.033),face(.923,.972,.033),.019,metal);
   for(const u of [.19,.81]){
     b.rod(face(u,.069,.031),face(u+.067,.067,.054),.018,rubber);
     b.rod(face(u+.066,.067,.054),face(u+.064,.126,.047),.014,metal);
   }
 }
}
function officer(b,x,y,z){
 const p=(dx,dy,dz=0)=>[x+dx,y+dy,z+dz];
 const uniform=0x192537,skin=0xb78160;
 b.box(...p(-.173,-.182),.153,.748,.464,rubber);
 b.ball(...p(0,0),.19,.385,.232,uniform);
 b.rod(p(.031,.204),p(.051,.376),.079,skin);
 b.ball(...p(.057,.437),.108,.138,.106,skin);
 b.ball(...p(.025,.511),.129,.075,.124,navy);
 b.ball(...p(.16,.49),.118,.013,.104,navy);
 b.ball(...p(.136,.44),.057,.024,.101,gasket);
 for(const s of sides){
   b.rod(p(0,.166,.176*s),p(.199,-.071,.268*s),.084,uniform,.066);
   b.rod(p(.199,-.071,.268*s),p(.436,.016,.163*s),.062,uniform,.047);
   b.ball(...p(.438,.02,.166*s),.055,.058,.059,skin);
   b.rod(p(.109,.205,.146*s),p(.133,-.25,.11*s),.052,0x29394c);
   b.box(...p(.162,.157,.126*s),.023,.044,.087,0xf8be67);
   b.box(...p(.029,.151,.215*s),.103,.081,.037,0x254971);
   b.box(...p(.031,.156,.236*s),.063,.04,.008,0xd8b16d);
   b.rod(p(.114,.045,.153*s),p(.126,.045,-.016*s),.016,rubber);
 }
 b.box(...p(.13,.16,-.143),.096,.156,.083,gasket);
 b.rod(p(.131,.219,-.155),p(.113,.388,-.142),.009,rubber);
}
function wheelhouse(b,glass,large){
 const aft=large?-2.056:-1.304,fore=large?2.43:2.091;
 const toe=large?3.667:3.812,half=large?1.536:1.417;
 const floor=large?.87:1.19,sill=large?2.052:2.097,top=large?3.508:3.624;
 const foot=large?2.052:2.091,cap=large?2.816:1.563;
 const roofA=aft-(large?.244:.019);
 const low=(u,v,s)=>[mix(aft,mix(toe,toe-(large?.481:.123),v),u),mix(floor,sill,v),s*half];
 for(const s of sides){
   b.skin((u,v)=>low(u,v,s),2,1,white);
   const stripeY=large?1.565:1.687;
   const stripe=(a,d,y,h)=>b.box((a+d)*.5,y,s*(half+.012),d-a,h,.025,blue);
   if(large){
     stripe(aft+.028,1.945,stripeY,.404);
     sideMark(b,'service',s,-.357,stripeY,half+.028,3.31,.362);
     stripe(2.473,3.191,stripeY,.404);
     b.tri([3.19,stripeY-.201,s*(half+.025)],[3.407,stripeY-.201,s*(half+.025)],
       [3.19,stripeY+.201,s*(half+.025)],blue);
     for(const x of [1.586,2.912]){
       b.box(x,stripeY,s*(half+.039),.387,.211,.031,metal);
       b.box(x,stripeY,s*(half+.06),.314,.136,.018,gasket);
     }
     sideMark(b,'crest',s,2.214,stripeY,half+.026,.527,.581);
     sideMark(b,'rescue',s,1.516,1.899,half+.016,.961,.183);
     b.box(.17,1.167,half*s,.439,.218,.104,metal);
     for(const x of [.058,.279])b.box(x,1.168,(half+.056)*s,.099,.15,.026,gasket);
   }else{
     stripe(aft+.05,.126,stripeY,.339);stripe(.66,.954,stripeY,.339);stripe(3.458,3.686,stripeY,.339);
     sideMark(b,'city',s,2.199,stripeY,half+.025,2.387,.34);
     sideMark(b,'crest',s,.393,stripeY,half+.024,.49,.52);
     sideMark(b,'rescue',s,-.866,1.934,half+.013,.823,.153);
     sideMark(b,'patrol',s,.526,1.995,half+.015,.968,.091);
     sideMark(b,'yard',s,-.951,1.69,half+.031,.448,.109);
     b.box(-.114,1.641,half*s,.366,.162,.071,metal);
     b.box(-.114,1.641,(half+.045)*s,.309,.121,.026,gasket);
   }
   b.rod([aft,sill-.013,(half+.069)*s],[fore+.704,sill-.013,(half+.069)*s],.022,metal);
   for(const x of [aft+.091,.334,fore+.642])b.rod([x,sill-.013,half*s],[x,sill-.013,s*(half+.078)],.025,metal);
 }
 b.skin((u,v)=>low(1,v,2*u-1),1,1,aluminum);
 b.skin((u,v)=>low(u,1,2*v-1),1,1,white);
 // Sloping cabin ends and a small eyebrow over the forward windows.
 const paneBottom=large?2.129:2.137,paneTop=large?3.321:3.441;
 const wall=(x,t,s,h=0)=>[x,mix(sill,top,t),s*(half-(large?.077:.058)*t+h)];
 const baseX=x=>mix(aft,foot,x),roofX=x=>mix(roofA,cap,x);
 const side=(u,t,s,d=0)=>wall(mix(baseX(u),roofX(u),t),t,s,d);
 const lo=(paneBottom-sill)/(top-sill),hi=(paneTop-sill)/(top-sill);
 for(const s of sides){
   for(const [a,d] of [[0,lo],[hi,1]])b.skin((u,v)=>side(u,mix(a,d,v),s),1,1,white);
   const boundaries=large?(s<0?[0,.169,.26,.503,.74,1]:[0,.266,.579,1]):[0,.262,.556,1];
   for(let j=1;j<boundaries.length;j++){
     const u0=boundaries[j-1],u1=boundaries[j];
     glazing(b,glass,(u,v,h)=>side(mix(u0,u1,u),mix(lo,hi,v),s,h));
   }
   if(large&&s<0){
     for(const u of [.008,.245])b.rod(side(u,0,s,.037),side(u,1,s,.037),.021,metal);
   }
   const jamb=boundaries[1];
   for(const t of [.11,.753])b.rod(side(jamb,t,s),side(jamb,t,s,.094),.021,metal);
   b.rod(side(jamb,.11,s,.092),side(jamb,.753,s,.092),.019,metal);
   b.rod(side(jamb,.213,s,.092),side(jamb,.532,s,.092),.024,rubber);
   b.rod(side(.013,0,s,.014),side(.013,.96,s,.014),.014,gasket);
   for(const t of [.189,.768])b.rod(side(.011,t,s,.038),side(.011,t+.09,s,.038),.026,metal);
   // Exterior boarding lamp and a cut-off visor over the side windows.
   b.rod(side(.015,.968,s,.064),side(.992,.968,s,.064),.029,aluminum);
   b.rod(side(.083,.929,s,.049),side(.161,.929,s,.049),.038,rubber);
   b.rod(side(.096,.929,s,.069),side(.148,.929,s,.069),.026,0xffefc4);
 }
 for(const end of [0,1]){
   const surface=(u,t,h=0)=>{
     const p=side(end,t,2*u-1);p[0]+=end?h:-h;return p;
   };
   for(const [a,d] of [[0,lo],[hi,1]])b.skin((u,v)=>surface(u,mix(a,d,v)),1,1,white);
   for(let i=0;i<3;i++)glazing(b,glass,(u,v,h)=>surface((u+i)/3,mix(lo,hi,v),h),end===1);
 }
 for(const s of sides){
   b.box(aft-.051,(floor+sill)*.5,.985*s,.122,sill-floor,.974,white);
   b.rod([aft-.149,floor+.33,.612*s],[aft-.149,2.773,.612*s],.022,metal);
   b.rod([aft-.142,2.771,.612*s],[aft-.071,2.771,.612*s],.02,metal);
   // Console screens and uniformed seated crew, seen through the glazing.
   b.box(foot-.415,sill+.131,.661*s,.366,.268,.781,navy);
   officer(b,foot-1.01,sill+.131,s*.677);
   b.box(foot-.579,sill+.285,.667*s,.089,.23,.35,navy);
   b.box(foot-.629,sill+.287,.667*s,.014,.193,.288,0x5791a3);
 }
 b.box(aft-.081,(sill+floor)*.5,0,.089,sill-floor,.971,navy);
 b.box(aft-.139,1.746,-.34,.077,.027,.158,metal);
 const roofL=cap-roofA+.359,roofX0=(cap+roofA)*.5;
 b.box(roofX0,top,0,roofL,.124,half*2+.368,large?white:blue);
 b.box(roofX0,top+.073,0,roofL-.138,.031,half*2+.22,large?aluminum:blue);
 for(const s of sides){
   const z=s*(half+.124);
   b.rod([roofA-.125,top+.147,z],[cap+.135,top+.147,z],.019,metal);
   for(const x of [roofA-.125,roofX0,cap+.135])b.rod([x,top+.074,z],[x,top+.15,z],.019,metal);
   const x=cap-.313;
   b.box(x,top+.148,s*1.232,.192,.157,.283,white);
   b.box(x,top+.174,s*1.38,.156,.085,.032,s>0?0x139366:0xb6211d);
   if(large){
     b.quad([1.045,top+.083,s*1.376],[2.562,top+.083,s*1.376],
       [1.628,top+.319,s*1.376],[1.15,top+.319,s*1.376],windowTint);
   }
 }
 if(large){
   b.box(-.625,top+.12,0,3.092,.064,1.181,rubber);
   for(let j=0;j<9;j++)b.box(-1.986+j*.337,top+.156,0,.012,.009,1.156,aluminum);
 }
 return top;
}

function electronics(b,large,roof,ensign){
 const x=large?-1.43:-.658,h=roof+(large?2.043:1.677);
 const foot=x+.441;
 b.rod([foot,roof+.084,0],[x,h,0],.187,white,.095,8);
 b.rod([x,h-.063,0],[x-.035,h+.686,0],.049,metal,.021,8);
 b.rod([x-.034,h+.66,0],[x-.035,h+.846,0],.067,gasket);
 b.ball(x-.035,h+.846,0,.064,.052,.064,white);
 b.box(x+.155,h-.11,0,.261,.095,1.792,white);
 b.box(x+.57,h-.652,0,1.059,.104,.611,white);
 b.box(x+.456,h-.485,0,.304,.28,.358,white);
 b.rod([x+.86,h-.599,0],[x+.86,h-.311,0],.194,white,.093);
 // The scanner is the only moving piece on the mast.
 const radarX=x+.86;
 b.skin((u,v)=>[radarX+1.69*(u-.5),h-.258+.101*Math.sin(v*2*pi),.087*Math.cos(v*2*pi)],
   1,10,white,()=>[-10,radarX]);
 for(const s of sides){
   sideMark(b,large?'mast9':'two',s,x+.456,h-.485,.184,.244,.278);
   const z=.711*s;
   b.box(x+.142,h-.003,z,.277,.127,.319,0x103785);
   b.box(x+.142,h+.065,z,.258,.027,.302,rubber);
   for(let i=0;i<3;i++)b.box(x+.052+.089*i,h-.001,z+.164*s,.051,.075,.021,0x397bd3);
   b.box(x+.15,h-.24,z,.182,.104,.273,rubber);
   b.box(x+.249,h-.245,z,.029,.087,.222,white);
   b.rod([x,roof+.042,1.153*s],[x,roof+.396,1.153*s],.038,metal,.027);
   b.rod([x,roof+.396,1.153*s],[x-.159,h+1.429+.212*s,1.198*s],.013,aluminum,.006);
   b.box(x+.039,roof+.186,s*1.443,.243,.186,.079,metal);
   // Paired GPS pucks, shielded deck floods and conduit to the mast foot.
   const ax=x+.582,z0=.794*s;
   b.rod([ax,roof+.088,z0],[ax,roof+.387,z0],.021,metal);
   b.rod([ax,roof+.361,z0],[ax,roof+.416,z0],.088,white,.086,14);
   b.ball(ax,roof+.413,z0,.086,.035,.086,white);
   b.tube(t=>[mix(ax,foot,t),roof+.102+.045*Math.sin(t*pi),z0*(1-t)],12,.019,gasket);
   b.rod([x-.108,roof+.189,1.49*s],[x+.171,roof+.189,1.49*s],.066,gasket);
   b.box(x+.036,roof+.178,1.553*s,.236,.072,.021,0xe2e1ce);
 }
 // Optical turret, searchlight, fog horn and aerial harness.
 b.rod([x+.059,h-.091,.465],[x+.051,h+.129,.465],.119,white);
 b.ball(x+.049,h+.183,.465,.137,.151,.128,rubber);
 b.ball(x+.166,h+.178,.465,.034,.076,.081,windowTint);
 const lampX=large?1.72:.902;
 b.rod([lampX,roof+.047,0],[lampX,roof+.264,0],.075,metal);
 b.rod([lampX-.142,roof+.283,0],[lampX+.167,roof+.31,0],.125,metal,.16,16);
 b.rod([lampX+.166,roof+.31,0],[lampX+.181,roof+.312,0],.131,white,.134,16);
 b.rod([x-.062,h+.232,0],[x+.32,h+.232,0],.059,metal,.109);
 b.rod([x+.313,h+.232,0],[x+.332,h+.232,0],.091,navy);
 rail(b,u=>[mix(foot,x,u)-.118-.11*Math.sin(u*9),mix(roof,h,u),-.139],.014,rubber);
 if(!large)ensign(b,x-.13,roof+.052,.21);
}
function rescueRing(b,x,y,z){
 const p=(t,r,d=0)=>[x+r*Math.cos(t),y+r*Math.sin(t),z+d];
 b.skin((u,v)=>p(u*pi*2,.314+.074*Math.sin(v*2*pi),.062*Math.cos(v*2*pi)),36,10,orange);
 for(let i=0;i<4;i++){
   const a=(.25*i+.081)*2*pi;
   b.skin((u,v)=>p(a+.145*(u-.5),.314+.078*Math.sin(v*2*pi),.066*Math.cos(v*2*pi)),3,9,rope);
   rail(b,t=>p(a+t*pi/2,.399+.028*Math.sin(t*pi)),.01,rope,9);
 }
}
function fittings(b,large,{edge,stern,floor},ensign){
 // Guardrails with a break at the boarding station. On Patrol 2 the
 // centre of the foredeck is occupied by the fire monitor.
 for(const s of sides){
   if(large){
     for(const h of [.402,.762]){
       rail(b,t=>edge(mix(2.682,6.662,t),s,h,.146),.024,metal,28);
       pipe(b,[[-6.054,floor+h,.351*s],[-6.034,floor+h,1.608*s],[-5.866,floor+h,1.829*s],
               [-2.29,floor+h,1.831*s],[-2.212,floor+h-.074,1.831*s],[-2.212,floor,1.831*s]]);
     }
     for(const x of [2.682,3.67,5.225,6.57]){
       b.rod(edge(x,s,.008,.146),edge(x,s,.762,.146),.026,metal);
     }
     for(const x of [-5.84,-4.276,-3.309])b.rod([x,.87,1.828*s],[x,1.643,1.828*s],.024,metal);
     b.rod([-6.046,.797,s*.357],[-6.054,1.655,s*.357],.026,metal);
     b.box(-4.943,1.321,.97*s,1.172,.865,.889,aluminum);
     for(let j=0;j<8;j++)b.box(-5.142,1.183+.053*j,s*1.421,.521,.026,.029,rubber);
     b.rod([-5.45,1.281,1.46*s],[-4.676,1.281,1.46*s],.33,navy,.329,18);
     for(const x of [-5.351,-4.768])b.rod([x,1.281,s*1.46],[x+.037,1.281,s*1.46],.345,rope,.345,18);
     rescueRing(b,-4.04,1.536,s*1.867);
     coiledLine(b,-2.956,1.637,1.848*s,1.16,rope);
     for(const x of [-5.287,-4.68]){
       b.box(x,1.753,.951*s,.089,.036,.859,gasket);
       b.box(x,1.734,1.394*s,.123,.084,.046,metal);
     }
     // Follow the rising foredeck with the hatch coaming and its inset lid.
     const hatch=(x,z,dy)=>[x,edge(x,0)[1]+dy,z*s];
     b.skin((u,v)=>hatch(4.24+.86*u,.063+.714*v,.041),8,1,white);
     b.skin((u,v)=>hatch(4.28+.78*u,.099+.642*v,.049),8,1,deck);
     for(const z of [.063,.777])b.skin((u,v)=>hatch(4.24+.86*u,z,.041*v),8,1,aluminum);
     for(const x of [4.24,5.1])b.skin((u,v)=>hatch(x,.063+.714*u,.041*v),1,1,aluminum);
   }else{
     rail(b,t=>[mix(2.045,3.611,t),2.381-.146*t*t,s*1.314],.022,white);
     for(const x of [2.19,3.401,3.611])b.rod([x,2.094,s*1.314],[x,2.381-.146*((x-2.045)/1.566)**2,s*1.314],.022,white);
     const path=[[-2.653,1.184,s*1.761],[-2.653,1.911,s*1.761],[-2.614,2.013,s*1.761],
       [-2.514,2.051,s*1.761],[-1.467,2.051,s*1.742],[-1.196,2.056,s*1.49]];
     pipe(b,path,.029,white);
     b.rod([-1.615,1.231,s*1.759],[-1.615,2.055,s*1.749],.026,white);
     coiledLine(b,-2.358,2.055,1.773*s,1.065,rope);
     // Hinged rescue gate with anti-slip boarding steps and a yellow grip.
     b.rod([-2.591,1.557,1.775*s],[-1.645,1.557,1.769*s],.019,metal);
     b.rod([-2.547,2.056,1.763*s],[-2.148,2.055,1.757*s],.034,yellow);
     for(const x of [-2.65,-1.612])b.rod([x,1.206,1.761*s],[x,1.301,1.761*s],.044,metal);
     for(const y of [1.317,1.429])b.box(-2.115,y,1.763*s,.894,.052,.083,aluminum);
     b.box(-3.558,floor+.017,s*.769,1.351,.042,.863,deck);
     // Rescue floats and the yellow line reel beside the open transom.
     b.ball(-3.264,1.162,s*.319,.295,.372,.295,0xff421c);
     b.rod([-3.264,1.493,s*.319],[-3.264,1.613,s*.319],.065,rubber);
     b.tube(t=>[-3.264+.293*Math.cos(t*2*pi),1.254,s*.319+.293*Math.sin(t*2*pi)],24,.018,0xffb066);
     b.tube(t=>[-3.264+.363*t,1.593-.045*Math.sin(pi*t)+.26*t,s*(.319+.292*t)],9,.013,rope);
     pipe(b,[[-2.901,.61,.611*s],[-2.901,1.855,s*.611],[-2.901,1.946,.49*s],[-2.901,1.946,0]],.023,white);
   }
   b.box(stern+.707,floor+.03,.932*s,.323,.033,.41,metal);
 }
 if(large){
   ensign(b,-6.107,.943,-.862);
   for(let j=0;j<5;j++)b.rod([stern-.119,.362+j*.209,-.315],[stern-.119,.362+j*.209,.315],.021,metal);
   for(const s of sides)b.rod([stern-.119,.237,s*.315],[stern-.119,1.499,s*.315],.024,metal);
   b.rod([5.689,edge(5.689,0)[1],0],[5.689,1.86,0],.121,metal);
   b.rod([5.578,1.843,0],[6.74,1.865,0],.028,metal);
 }else{
   rescueRing(b,-2.038,1.687,.814);
   b.rod([-2.038,.612,.744],[-2.038,1.907,.744],.029,metal);
   b.box(-2.031,1.114,.158,.725,1.088,.754,0xc0b590);
   b.box(-2.031,1.636,.158,.761,.076,.787,deck);
   for(const z of [-.103,.412])b.box(-2.415,1.553,z,.031,.147,.065,metal);
   for(let j=0;j<12;j++)b.rod([-2.839,1.295,-.298+j*.05],[-2.839,1.295,-.249+j*.05],.254,yellow,.254,14);
   for(const s of sides)b.rod([-2.839,1.295,.329*s],[-2.839,1.295,.351*s],.301,metal,.301,14);
   for(const z of [-.433,.433]){
     pipe(b,[[4.081,1.399,z],[4.081,2.336,z],[4.146,2.392,z],[4.831,2.392,z],[4.915,2.303,z],[4.915,1.502,z]],.032,navy);
     b.rod([4.611,2.392,z],[4.611,2.392,0],.029,navy);
   }
   b.rod([4.611,1.412,0],[4.611,2.393,0],.092,gasket);
   b.rod([4.611,2.124,0],[4.611,2.272,0],.116,metal);
   pipe(b,[[4.611,2.334,0],[4.611,2.511,0],[4.282,2.525,0],[4.252,2.713,0],[4.624,2.864,0]],.079,red);
   b.ball(4.609,2.739,0,.174,.179,.175,red);
   b.rod([4.628,2.744,0],[4.904,2.844,0],.094,red,.111);
   b.rod([4.875,2.837,0],[5.088,2.916,0],.122,rubber,.084);
   b.rod([5.085,2.916,0],[5.113,2.926,0],.091,metal);
   rail(b,t=>[4.399+.149*Math.cos(t*2*pi),2.647+.149*Math.sin(t*2*pi),-.198],.017,rubber,21);
 }
}
export function patrolBoat(b,glass,unit,ensign){
 const large=unit===9;
 const shape=hull(b,large);
 const roof=wheelhouse(b,glass,large);
 electronics(b,large,roof,ensign);
 fittings(b,large,shape,ensign);
}
