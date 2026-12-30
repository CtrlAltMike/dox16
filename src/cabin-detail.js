import {moulding,pillow} from './yacht-upholstery.js';

const brass=0x6d19d54,steel=0x2c2c6c7,black=0x192129,teak=0x591502f,
  ink=0x3264053,clay=0x3a8422b,ivory=0x3f8ebce,trim=0x55c3020;
const {PI,sin,cos}=Math;
const sides=[-1,1];

// Instrument and paper faces share one small atlas. The chart is a
// decorative sketch of Lake Union, drawn for the cabin table.
export function artwork(g){
 g.textAlign='center';g.textBaseline='middle';
 for(const [x,clock] of [[256,true],[768,false]]){
   g.save();g.translate(x,256);
   g.fillStyle='#f5ebd0';g.fillRect(-256,-256,512,512);
   g.strokeStyle='#744823';g.lineWidth=3;
   g.beginPath();g.arc(0,0,225,0,2*PI);g.stroke();
   for(let i=0;i<60;i++){
     g.fillStyle='#352615';g.fillRect(-2,-224,4,i%5?11:21);g.rotate(PI/30);
   }
   g.fillStyle='#382e23';
   for(let i=0;i<12;i++){
     g.font=clock?'bold 46px Georgia':'bold 32px Georgia';
     g.fillText(clock?(i||12):[1010,1015,1020,1025,1030,1035,'',985,990,995,1000,1005][i],
       sin(i*PI/6)*167,-cos(i*PI/6)*167);
   }
   g.font='bold 18px Georgia';g.fillText(clock?'QUARTZ':'BAROMETER',0,87);
   g.font='italic 27px Georgia';g.fillText('Tinuviel',0,-78);
   const hand=(a,l,w,c)=>{
     g.save();g.rotate(a);g.fillStyle=c;
     g.beginPath();g.moveTo(-w,29);g.lineTo(0,-l);g.lineTo(w,29);g.fill();g.restore();
   };
   if(clock)hand(-1,135,11,'#201811');
   hand(clock?1.05:.46,197,7,'#171717');hand(clock?3.58:.73,191,3,'#993818');
   g.beginPath();g.arc(0,0,12,0,PI*2);g.fill();g.restore();
 }
 g.fillStyle='#14202a';g.fillRect(0,512,512,512);
 g.font='bold 22px sans-serif';g.fillStyle='#eee4d0';g.fillText('DC    •    12 VOLTS',256,547);
 const circuits=['NAV','ANCHOR','CABIN','BILGE','PUMP','VHF','DEPTH','GPS','RADIO','FRIDGE','HELM','WIND'];
 circuits.forEach((label,i)=>{
   const x=73+i%4*121,y=618+Math.floor(i/4)*138;
   g.fillStyle='#2a3740';g.fillRect(x-56,y-42,112,111);
   g.font='bold 19px Arial';g.fillStyle='#e6ddd2';g.fillText(label,x,y-16);
 });
 g.save();g.translate(512,512);
 g.fillStyle='#f2e5c4';g.fillRect(0,0,512,512);
 g.fillStyle='#93c6c8';g.strokeStyle='#53675d';g.lineWidth=3;
 g.beginPath();g.moveTo(0,14);g.lineTo(169,133);g.lineTo(273,119);g.lineTo(310,152);
 g.lineTo(367,135);g.lineTo(411,17);g.lineTo(512,33);g.lineTo(512,64);g.lineTo(424,62);
 g.lineTo(380,220);g.lineTo(356,274);g.lineTo(354,411);g.lineTo(307,457);
 g.lineTo(217,454);g.lineTo(185,383);g.lineTo(172,302);g.lineTo(149,243);g.lineTo(162,170);
 g.lineTo(0,47);g.closePath();g.fill();g.stroke();
 g.fillStyle='#354b4c';g.font='italic 21px Georgia';g.fillText('Lake Union',268,268);
 g.font='bold 19px Georgia';g.fillText('SEATTLE',421,469);
 g.font='13px Georgia';g.fillText('EASTLAKE',438,294);g.fillText('QUEEN ANNE',99,276);
 g.strokeStyle='#645a4255';g.lineWidth=1;
 for(let i=14;i<512;i+=43){g.fillRect(i,21,1,6);g.strokeRect(11,13,i,486);g.strokeRect(11,13,490,i)}
 g.translate(102,394);g.strokeStyle='#794539';g.lineWidth=2;
 for(let i=0;i<32;i++){g.fillRect(-1,43,2,i%4?8:16);g.rotate(PI/16)}
 g.beginPath();g.arc(0,0,43,0,2*PI);g.stroke();g.restore();
}

// atlas coordinates measured from the top left
function face(b,point,u,v){
 b.skin(point,1,1,0x7ffffff,(a,d)=>[u+.006+.488*a,1.-v-.006-.488*d]);
}
function clockPair(b){
 for(const s of sides){
   const z=.791*s;
   for(const [x,len,r,c] of [[2.59,.025,.149,trim],[2.568,.064,.128,brass],[2.504,.012,.112,black]])
     b.rod([x,1.465,z],[x-len,1.465,z],r,c,r,36);
   for(const r of [.125,.108])b.tube(t=>[2.491,1.465+r*cos(t*2*PI),z+r*sin(t*2*PI)],44,.009,brass,8);
   b.skin((u,v)=>{
     const a=2*PI*u;
     return [2.49,1.465+.108*v*cos(a),z+.108*v*sin(a)];
   },42,1,0x7ffffff,(u,v)=>[.5+.25*s+.243*v*sin(u*2*PI),.75+.243*v*cos(u*2*PI)]);
   // Reading lamps on articulated arms.
   b.rod([2.597,1.091,z],[2.551,1.091,z],.071,brass,.063,24);
   b.tube(t=>[2.551-.169*sin(t*PI*.63),1.091+.073*sin(t*PI),z-.05*t*s],13,.012,brass,8);
   b.rod([2.39,1.111,z-.05*s],[2.34,1.013,z-.05*s],.034,brass,.076,28);
   b.rod([2.34,1.013,z-.05*s],[2.339,1.01,z-.05*s],.068,0x4f9e4b5,.068,28);
 }
}

function chartTable(b){
 moulding(b,-1.35,.727,1.075,1.58,.085,.952,.018,teak);
 for(const x of [-1.974,-.778])b.box(x,.282,1.228,.201,.832,.584,teak);
 b.box(-1.363,.684,1.392,1.556,.4,.162,trim);
 b.rod([-2.143,.777,.613],[-.556,.777,.613],.022,teak);
 b.box(-1.366,.774,1.075,.66,.01,.57,0xf6e6c6);
 face(b,(u,v)=>[-1.68+.63*u,.78,1.346-.54*v],.5,.5);
 b.rod([-1.728,.789,1.13],[-1.782,.789,.949],.007,0xf6ad3b);
 b.rod([-1.728,.789,1.13],[-1.725,.789,1.141],.007,ivory,.001);
 moulding(b,-1.406,1.12,1.294,1.37,.541,.12,.021,black);
 face(b,(u,v)=>[-1.194-.598*u,1.377-.516*v,1.231],0,.5);
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   const x=-1.278-i*.144,y=1.235-j*.143;
   b.box(x,y,1.218,.058,.039,.029,0x091214);
   b.box(x,y+.007,1.2,.049,.022,.014,0x47555c);
   b.ball(x-.047,y,1.223,.006,.006,.006,(i+j)%3?0x4a3e689:0x4ef8d45);
 }
 for(const x of [-1.94,-.979]){
   moulding(b,x,1.126,1.228,.245,.345,.057,.018,0x090f17);
   b.box(x,1.18,1.195,.189,.157,.012,0x236171);
   for(let i=-2;i<=2;i++)b.box(x+.039*i,1.066,1.194,.026,.019,.015,0x82949c);
   for(const s of sides)b.rod([x+.072*s,1.012,1.192],[x+.072*s,1.012,1.176],.021,steel,.019,12);
 }
}

function galley(b){
 const stone=0x9f4efe3;
 // Four counter sections leave an actual opening into a stainless basin.
 b.box(-1.549,.25,-1.15,1.996,.668,.791,teak);
 b.box(-1.549,.661,-.779,1.996,.156,.049,teak);
 for(const s of sides)b.box(-1.549+.974*s,.661,-1.174,.047,.156,.741,teak);
 // Inset locker fronts below the bowl, with a brass push catch.
 for(const x of [-1.382,-1.082]){
   moulding(b,x,.334,-.747,.279,.67,.026,.011,trim);
   moulding(b,x,.334,-.731,.254,.642,.014,.006,teak);
   b.rod([x,.566,-.731],[x,.566,-.709],.026,brass,.019,16);
 }
 b.box(-2.005,.778,-1.15,1.107,.07,.841,stone);
 b.box(-.687,.778,-1.15,.281,.07,.841,stone);
 for(const s of sides)b.box(-1.139,.778,-1.15+s*.333,.625,.07,.175,stone);
 b.box(-1.139,.618,-1.15,.619,.018,.519,steel);
 b.rod([-1.156,.627,-1.213],[-1.156,.632,-1.213],.046,black,.042,18);
 for(let i=-2;i<=2;i++)b.box(-1.156,.633,-1.213+.013*i,.077-.006*i*i,.002,.006,steel);
 for(const s of sides){
   b.box(-1.139,.721,-1.15+s*.247,.644,.213,.024,steel);
   b.box(-1.139+s*.305,.721,-1.15,.026,.214,.495,steel);
 }
 moulding(b,-.705,.325,-.592,.426,.82,.422,.017,teak);
 moulding(b,-.711,.778,-.529,.49,.07,.401,.009,stone);
 for(let j=0;j<3;j++){
   const y=.109+.229*j;
   moulding(b,-.941,y,-.562,.04,.215,.332,.01,trim);
   b.box(-.966,y,-.562,.012,.195,.309,teak);
   b.ball(-.986,y+.047,-.562,.021,.019,.02,brass);
 }
 b.tube(t=>[-1.426+.292*t,.854+.296*sin(t*PI*.892),-1.137],28,.016,steel,10);
 b.rod([-1.426,.812,-1.137],[-1.426,.892,-1.137],.024,steel,.022,16);
 b.rod([-1.134,.947,-1.137],[-1.134,.906,-1.137],.022,steel,.021,16);
 // Gimballed cooker with pot rail, pan supports and oven.
 moulding(b,-1.984,.813,-1.136,.805,.056,.644,.027,black);
 for(const x of [-2.179,-1.801]){
   for(const [r,y,c] of [[.128,.836,steel],[.104,.846,black],[.057,.852,steel],[.041,.858,black]])
     b.rod([x,y,-1.093],[x,y+.011,-1.093],r,c,r,24);
   for(let i=0;i<4;i++){
     const a=i*PI/2+.3,p=r=>[x+r*cos(a),.879,-1.093+r*sin(a)];
     b.rod(p(.052),p(.15),.008,steel);
   }
 }
 for(const x of [-2.355,-1.593])b.rod([x,.81,-.773],[x,.925,-.773],.01,steel);
 b.rod([-2.355,.925,-.773],[-1.593,.925,-.773],.012,steel);
 moulding(b,-1.976,.421,-.74,.788,.67,.055,.024,black);
 b.box(-1.976,.689,-.702,.764,.127,.017,steel);
 b.box(-1.976,.34,-.702,.644,.343,.017,0x24313a);
 for(let i=-2;i<=2;i++){
   const x=-1.976+i*.143;
   b.rod([x,.69,-.699],[x,.69,-.652],.039,black,.034,18);
   b.box(x,.709,-.649,.005,.021,.004,ivory);
 }
 b.rod([-2.304,.561,-.637],[-1.65,.561,-.637],.024,steel);
 for(const x of [-2.29,-1.66])b.rod([x,.561,-.708],[x,.561,-.638],.019,steel);
 const red=0x8ad291b;
 const x=-2.179,z=-1.093;
 b.ball(x,.977,z,.132,.107,.127,red);
 for(const [y,r,c] of [[.896,.101,steel],[1.048,.097,steel],[1.057,.087,red],[1.074,.03,black]])
   b.rod([x,y,z],[x,y+.021,z],r,c,r*.91,20);
 b.tube(t=>[x+.114*cos(t*PI),1.026+.17*sin(t*PI),z],25,.016,black,9);
 b.rod([x+.097,.956,z],[x+.184,1.064,z],.047,red,.027,19);
 b.rod([x+.184,1.064,z],[x+.195,1.078,z],.029,steel,.028,19);
}
function cloth(b){
 // A wool throw settles over the rounded leading edge of the settee.
 const point=(u,v)=>{
   const drop=Math.max(0,v-.596),fold=cos(u*31.4+.6*sin(v*7))+.37*sin(61*u+v*3);
   const z=1.17-Math.min(v,.596)-.055*sin(Math.min(.5,drop*5)*PI);
   const y=.408-.369*drop-.101*(1-cos(drop*PI));
   return [.43+.53*u+.095*v,y+.009*fold+.022*drop*cos(15*u),z+.056*drop*fold];
 };
 for(const [lo,hi,col] of [[0,.68,ink],[.68,.706,ivory],[.706,.732,ink],[.732,.801,ivory],
    [.801,.832,ink],[.832,.85,ivory],[.85,1,ink]])
   b.skin((u,v)=>point(u,lo+(hi-lo)*v),42,Math.ceil((hi-lo)*37),col);
 for(let i=0;i<=42;i++)b.tube(t=>{
   const p=point(i/42,1);p[1]-=t*(.071+.012*cos(i));p[0]+=.005*sin(t*4+i);
   p[2]-=.013*t;return p;
 },5,.0038,ivory,4);
}

function tabletop(b){
 const x=1.414,z=-.879;
 // A pair of worn, bound cruising guides, one turned slightly.
 for(const [k,c] of [[0,ink],[1,clay]]){
   const y=.728+.041*k,dx=k*.037;
   b.box(x+dx,y+.017,z,.229,.03,.304,0xe4d0a2);
   for(const e of [0,.033])b.box(x+dx,y+e,z,.24,.005,.314,c);
   b.rod([x+dx-.119,y+.017,z-.157],[x+dx-.119,y+.017,z+.157],.019,c);
   for(const dz of [-.115,.098,.111])b.rod([x+dx-.119,y+.017,z+dz],[x+dx-.119,y+.017,z+dz+.006],.02,brass);
 }
 b.box(x+.055,.805,z-.105,.141,.001,.005,brass);
 b.box(x+.055,.805,z-.085,.095,.001,.005,brass);
 // Coffee in a glazed cup, on a cork coaster.
 const a=.58,d=-.9;
 b.rod([a,.725,d],[a,.733,d],.078,teak,.078,28);
 b.rod([a,.733,d],[a,.836,d],.041,0x8f2eee1,.052,32);
 b.rod([a,.836,d],[a,.837,d],.047,0x825130a,.047,32);
 for(const y of [.811,.818,.836])b.tube(t=>[a+.051*cos(t*PI*2),y,d+.051*sin(t*PI*2)],30,.0025,ink);
 b.tube(t=>[a,.781+.035*cos(t*PI),d+.042+.043*sin(t*PI)],17,.008,0x8f2eee1,8);
}
export function fitCabin(b){
 clockPair(b);chartTable(b);galley(b);tabletop(b);cloth(b);
 pillow(b,1.936,.575,1.148,.401,.192,ink,ivory);
 pillow(b,1.673,.545,1.026,.348,-.182,clay,0xc67951);
 pillow(b,.12,.583,1.143,.428,-.128,ink,ivory);
 // Fiddles and pulls on the raised cherry cabinet doors.
 for(const s of sides){
   b.rod([-2.517,.998,s*1.261],[2.517,.998,s*1.261],.015,teak,.015,12);
   for(let i=-3;i<=3;i++){
     const x=i*.749+.249;
     b.rod([x,1.077,s*1.345],[x,1.077,s*1.321],.032,brass,.031,18);
     b.rod([x,1.077,s*1.321],[x,1.077,s*1.311],.025,trim,.025,16);
   }
 }
}
