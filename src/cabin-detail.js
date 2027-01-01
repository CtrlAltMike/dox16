import {moulding} from './yacht-upholstery.js';
import {galleyControls} from './cabin-electrics.js';
import {brass,steel,brushed,black,teak,trim,light,milk,linen,sides,post,counter,surround,galleyCounter} from './cabin-joinery.js';

const {PI,sin,cos}=Math;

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
 // The bottom-left quarter holds both breaker panel legends.
 for(const [half,title,circuits] of [[0,'12 VDC',['CABIN','FWD LTS','RUNNING','ANCHOR','STEAMING','DECK','WATER','SUMP','REFRIG','BILGE','VHF','RADIO']],
   [1,'120V · 60 HZ',['MAIN','GALLEY','OUTLETS','CHARGER','BOILER','SPARE','MAIN','AIR FWD','AIR AFT','PUMP','HEAT','SPARE']]]){
   g.save();g.translate(half*256,512);g.scale(.5,1);
   g.fillStyle='#202124';g.fillRect(0,0,512,512);
   g.fillStyle='#eee4d0';g.font='bold 18px Arial';g.fillText(title,256,36);
   for(const x of [34,349])g.fillRect(x,35,129,3);
   g.fillStyle='#e7e1d6';g.fillRect(58,77,142,83);
   g.strokeStyle='#5a5344';g.lineWidth=2;g.beginPath();g.arc(129,166,71,-2.42,-.72);g.stroke();
   for(let i=-5;i<=5;i++){
     g.save();g.translate(129,166);g.rotate(i*.161);g.fillStyle='#483f37';g.fillRect(-1,-72,2,9);g.restore();
   }
   g.font='bold 13px Arial';g.fillStyle='#33302c';g.fillText(half?'AC VOLTS':'DC VOLTS',129,144);
   g.fillStyle='#e6ddd2';g.font='bold 13px Arial';
   circuits.forEach((label,i)=>g.fillText(label,i<6?128:356,217+i%6*47));
   g.fillText(half?'SHORE POWER':'HOUSE     START',365,85);
   g.restore();
 }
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
function instruments(b){
 // Both dials are to port of the arch, one above the other.
 for(const s of sides){
   const z=-.195,y=1.326+s*.119;
   b.rod([1.902,y,z],[1.853,y,z],.107,brass,.101,32);
   b.tube(t=>[1.85,y+.093*cos(t*2*PI),z+.093*sin(t*2*PI)],36,.009,brass,8);
   b.skin((u,v)=>[1.847,y+.09*v*cos(2*PI*u),z+.09*v*sin(2*PI*u)],40,1,0x7ffffff,
     (u,v)=>[.5+.25*s+.243*v*sin(u*2*PI),.75+.243*v*cos(u*2*PI)]);
 }
 b.rod([1.897,1.348,-.52],[1.766,1.348,-.52],.012,brass);
 post(b,1.77,1.213,-.52,.129,.084,brass,.027,28);
 post(b,1.77,1.205,-.52,.015,.093,brass,.086,28);
 post(b,1.77,1.131,-.52,.078,.007,linen);
 b.ball(1.77,1.134,-.52,.014,.018,.014,brass);
 moulding(b,1.858,1.33,.984,.082,.417,.676,.021,black);
 b.box(1.815,1.351,.984,.006,.343,.633,0x11141b);
 b.box(1.814,1.154,.984,.008,.052,.64,0x8d3d8df);
 moulding(b,1.868,.988,.981,.096,.114,.398,.011,light);
 // The stereo has a silver face with a dark bezel, knob and display.
 moulding(b,1.816,.988,.981,.017,.078,.338,.004,0x8e1e4e6);
 b.box(1.806,.995,1.009,.006,.043,.249,black);
 b.box(1.801,.995,1.009,.005,.032,.225,0x38484c);
 b.rod([1.809,.988,.851],[1.8,.988,.851],.029,steel,.029,20);
 b.rod([1.8,.988,.851],[1.788,.988,.851],.023,black,.021,20);
 for(let i=0;i<7;i++)b.box(1.804,.962,.899+i*.036,.009,.01,.03,black);
}
function chartTable(b){
 moulding(b,-.49,.692,1.101,.806,.078,.965,.035,light);
 // Return the front fiddle around both rounded corners of the chart desk.
 b.rod([-.827,.736,.639],[-.147,.736,.639],.021,teak,.021,12);
 for(const s of sides){
   const x=-.487+s*.375;
   b.rod([x,.736,.674],[x,.736,1.51],.021,teak,.021,12);
   b.tube(t=>[x-.035*s*(1-sin(PI*t/2)),.736,.674-.035*cos(PI*t/2)],8,.021,teak,12);
 }
 b.box(-.157,.286,1.093,.141,.735,.842,teak);
 moulding(b,-1.032,.096,1.135,.292,.351,.776,.021,teak);
 moulding(b,-1.032,.104,.746,.23,.273,.016,.008,trim);
 moulding(b,-1.032,.104,.738,.22,.263,.012,.006,light);
 b.ball(-1.032,.191,.722,.016,.016,.017,steel);
 for(let i=0;i<5;i++)moulding(b,-1.032,.282,.83+i*.151,.296,.034,.143,.015,light);
 b.box(-.476,.735,1.063,.554,.007,.632,0xf6e6c6);
 face(b,(u,v)=>[-.215-.517*u,.74,1.364-.601*v],.5,.5);
 b.rod([-.734,.746,1.207],[-.721,.746,.953],.006,0xf6ad3b);
 post(b,-.264,.739,1.185,.114,.042,0x315272);
 for(let i=0;i<6;i++)b.rod([-.264,.789,1.185],[-.264+.042*cos(i),.919+.02*sin(i*8),1.185+.042*sin(i)],.005,i%2?0xe8b655:black);
 // A flexible neck leans over the chart, inboard of the grab rail.
 post(b,-.166,.731,.76,.037,.027,black,.019);
 b.tube(t=>{
   const f=1-cos(t*PI*.5);
   return [-.166-.397*f,.76+.346*sin(PI*t*.601),.76+.164*f];
 },28,.011,steel,10);
 b.rod([-.563,1.089,.924],[-.625,1.011,.968],.022,black,.046,20);
 b.rod([-.624,1.012,.967],[-.626,1.009,.969],.039,0x4fff1d1,.039,20);
 // Outboard VHF and adjoining DC and AC breaker panels.
 b.box(-.65,1.012,1.459,1.18,.506,.151,teak);
 for(const [x,w] of [[-.58,.414],[-.977,.312]]){
   moulding(b,x,.995,1.374,w,.391,.045,.014,black);
   const offset=x>-.7?0:.25;
   b.skin((u,v)=>[x+w*(.49-.98*u),1.187-.383*v,1.349],1,1,0x7ffffff,
     (u,v)=>[offset+.001+.248*u,.498-.496*v]);
   for(const a of [.073,.291]){
     b.rod([x-a*w,1.076,1.346],[x-a*w,1.076,1.331],.016,steel,.016,14);
     b.rod([x-a*w,1.077,1.33],[x-a*w+.004,1.086,1.309],.008,black,.009,12);
   }
   b.rod([x+w*.245,1.072,1.342],[x+w*.245+.024,1.113,1.342],.002,black);
   for(let j=0;j<6;j++)for(const s of sides){
     const a=x+(s*.223+.154)*w,h=1.023-.036*j;
     b.box(a,h,1.341,.031,.02,.023,0x0b0d0f);
     b.box(a,h+.004,1.329,.019,.006,.004,0x666566);
     if((s+j)%3)b.box(a-.023,h,1.345,.006,.006,.006,x>-.7?0x4f3bd39:0x4d14c31);
   }
 }
 moulding(b,-.218,1.021,1.357,.242,.244,.081,.011,black);
 for(let j=0;j<3;j++)for(let k=0;k<5;k++)
   b.box(-.214+(k-2)*.034,1.012-j*.032,1.313,.026,.02,.017,k===4&&j===2?0x96232d:0x98a0a4);
 b.box(-.223,1.076,1.308,.141,.066,.012,0x89969c);
 for(const s of sides)b.rod([-.221+.093*s,1.08,1.322],[-.221+.093*s,1.08,1.279],.016,steel);
 moulding(b,-.334,1.026,1.282,.064,.115,.047,.019,black);
 for(let i=0;i<6;i++)b.box(-.334,1.066-.008*i,1.258,.043,.002,.003,0x778085);
 b.rod([-.334,1.017,1.321],[-.334,1.017,1.294],.016,black);
 b.rod([-.13,.944,1.326],[-.13,.944,1.281],.012,black);
 b.tube(t=>[-.334+.204*t,.975-.031*t-.173*sin(t*PI)+.009*sin(t*PI*56),
   1.29+.009*cos(t*PI*56)],210,.004,black,6);
 // A curved teak partition with a padded back on the settee side.
 // The two reliefs let it fit between the uprights and the lamp.
 b.skin((u,v)=>[-.112,.741+v*(.104+.051*sin(PI*u)),.762+.434*u],20,1,teak);
 b.tube(u=>[-.112,.845+.051*sin(PI*u),.762+.434*u],24,.009,light,9);
 moulding(b,-.078,.803,.979,.056,.138,.394,.027,0x3e0d2ab);
 for(const z of [.918,.978,1.038])moulding(b,-.049,.802,z,.007,.109,.022,.003,0x3d6c69b);
 // Rolled edge and stainless handhold separating the desk from the settee.
 for(const s of sides){
   const z=.979+.256*s;
   post(b,-.112,.747,z,.021,.022);
   post(b,-.112,.763,z,.152,.014);
   b.tube(t=>[-.112,.915+.036*sin(t*PI/2),z-.036*s*(1-cos(t*PI/2))],8,.014,steel,10);
 }
 b.rod([-.112,.951,.759],[-.112,.951,1.199],.014,steel,.014,10);
}

// All offsets are measured from the stone edge. Follow the two 45-degree
// mitres with the cupboard, toe kick and fiddle so the overhang stays even.
function outline(d){
 const end=Math.max(.03,.081-d);
 return [[-2.534+d,-1.529+d],[-.419-d,-1.529+d],[-.419-d,.034-d,end],[-.963+d,.034-d,end],
   [-.963+d,-.509-.414*d,.052],[-1.374+.414*d,-.914-d,.052],[-2.534+d,-.914-d]];
}

// The two cold storage doors face different ways. Work in face coordinates
// so the gasket, pull and steel front share a centre at either orientation.
function icebox(b,x,z,width,side){
 const face=(offset,y,w,h,d,r,c)=>{
   if(side)moulding(b,x-offset,y,z,d,h,w,r,c);
   else moulding(b,x,y,z+offset,w,h,d,r,c);
 };
 face(.004,.376,width,.696,.012,.006,black);
 face(.013,.376,width-.012,.684,.016,.008,brushed);
 face(.022,.655,width-.035,.062,.005,.002,0x273037);
 face(.034,.669,width-.031,.029,.028,.007,brushed);
}
function latch(b,x,y,z,nx,nz){
 const pos=d=>[x+d*nx,y,z+d*nz];
 b.rod(pos(-.002),pos(.004),.018,steel,.017,24);
 b.rod(pos(.004),pos(.006),.012,black,.012,16);
 b.rod(pos(.006),pos(.016),.01,steel,.011,20);
 b.ball(...pos(.016),.011,.01,.011,steel);
}
function joinery(b){
 counter(b,outline(.06),.016,.105,trim);
 surround(b,outline(.038),outline(.065),.765,.767,teak);
 galleyCounter(b,outline(0),.816);
 surround(b,outline(-.012),outline(.012),.838,.073,light);

 icebox(b,-2.254,-.944,.474,false);
 icebox(b,-.933,-.392,.215,true);
 for(let j=0;j<3;j++){
   const y=.145+.231*j;
   moulding(b,-.936,y,-.154,.012,.229,.227,.005,trim);
   moulding(b,-.946,y,-.154,.019,.218,.215,.007,light);
   latch(b,-.956,y+.049,-.154,-1,0);
 }
 // Inset door following the diagonal face below the bowls.
 const angle=-Math.atan2(.405,.411),nx=sin(angle),nz=cos(angle);
 const front=(d,y)=>[-1.1685+nx*d,y,-.7115+nz*d];
 moulding(b,...front(-.026,.376),.461,.693,.012,.005,trim,angle);
 moulding(b,...front(-.015,.376),.45,.681,.019,.008,teak,angle);
 latch(b,...front(-.005,.632),nx,nz);
}

// Sample the top of the acrylic and its stainless edging together, with
// extra samples where the curve turns down towards each end.
export function screenEdge(t){
 const a=PI*t;
 return [-.457,.818+.181*Math.sqrt(Math.max(0,sin(a))),-.682-.605*cos(a)];
}
function galley(b){
 joinery(b);
 galleyControls(b);
 for(const z of [-1.22,-.144]){
   moulding(b,-.457,.845,z,.028,.061,.038,.008,brushed);
   b.rod([-.475,.852,z],[-.47,.852,z],.006,steel,.006,12);
 }
 b.tube(screenEdge,64,.0045,steel,12);
 // Microwave, towels and gimballed range with a turquoise kettle.
 // Timber surround and upper storage above the recessed microwave.
 for(const x of [-2.542,-2.005])moulding(b,x,1.079,-1.294,.027,.329,.251,.009,teak);
 for(const h of [.926,1.232])moulding(b,-2.274,h,-1.294,.524,.025,.254,.01,light);
 moulding(b,-2.274,1.076,-1.29,.512,.279,.202,.017,black);
 b.box(-2.314,1.077,-1.182,.361,.205,.021,0x26313a);
 b.box(-2.087,1.16,-1.186,.064,.031,.009,0x212924);
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)
   b.box(-2.087+i*.018,1.126-.016*j,-1.186,.012,.008,.011,0xccccbe);
 b.rod([-2.087,1.061,-1.19],[-2.087,1.061,-1.176],.024,brushed,.022,24);
 b.box(-2.087,1.074,-1.175,.003,.011,.003,black);
 for(const s of sides)
   b.box(-2.087,.999+.014*s,-1.186,.062,.025,.012,s>0?0x9d9c91:0xc1bcab);
 post(b,-2.471,.818,-1.055,.256,.058,linen);
 post(b,-2.471,1.073,-1.055,.013,.015,light);
 moulding(b,-1.685,.819,-1.184,.636,.032,.494,.012,brushed);
 moulding(b,-1.685,.833,-1.184,.621,.009,.477,.004,black);
 for(const x of [-1.827,-1.53])for(const z of [-1.294,-1.064]){
   post(b,x,.837,z,.009,.085,brushed,.085,28);
   post(b,x,.846,z,.01,.058,black,.058,28);
 }
 // A single stainless grate spans the range, supported on all four
 // corners and carrying the kettle above the burner caps.
 for(const x of [-1.974,-1.396]){
   b.rod([x,.864,-1.37],[x,.864,-.977],.005,steel);
   for(const z of [-1.37,-.977])post(b,x,.832,z,.032,.005);
 }
 for(let j=0;j<8;j++){
   const z=-1.37+.393*j/7;
   b.rod([-1.974,.864,z],[-1.396,.864,z],.005,steel);
 }
 for(const x of [-1.827,-1.685,-1.53])b.rod([x,.861,-1.37],[x,.861,-.977],.004,steel);
 for(const x of [-1.988,-1.382])b.rod([x,.827,-.92],[x,.911,-.87],.011,steel,.011,16);
 b.rod([-1.999,.911,-.87],[-1.371,.911,-.87],.012,steel,.012,16);
 moulding(b,-1.686,.432,-.921,.632,.663,.061,.011,black);
 moulding(b,-1.686,.696,-.888,.624,.118,.018,.005,brushed);
 moulding(b,-1.686,.347,-.888,.594,.455,.019,.007,brushed);
 moulding(b,-1.686,.352,-.877,.541,.367,.012,.006,black);
 b.box(-1.686,.352,-.871,.503,.318,.003,0x8202c33);
 for(let i=-2;i<=2;i++){
   const x=-1.686+i*.121;
   b.rod([x,.7,-.881],[x,.7,-.838],.032,black,.028,24);
   b.box(x,.717,-.837,.003,.014,.002,milk);
 }
 b.rod([-1.975,.595,-.812],[-1.397,.595,-.812],.016,steel,.016,20);
 for(const x of [-1.962,-1.41])b.rod([x,.595,-.906],[x,.595,-.813],.014,brushed,.014,14);
 // Wrap one continuous towel over the handle. Let the folds deepen
 // below the rail, keeping both tails in front of the oven glass.
 for(let j=0;j<11;j++)b.skin((u,v)=>{
   const t=(j+u)/11;
   const angle=PI*Math.min(1,Math.max(0,5*v-2));
   const drop=Math.max(0,Math.abs(v-.5)-.1)*2.5;
   const x=-1.661+.217*t+.004*drop*sin(11*t);
   const y=.595+.02*sin(angle)-drop*((v<.5?.226:.29)+.008*sin(13*t+.82));
   const z=-.812-.02*cos(angle)+drop*(.004+.012*sin(16*t+.7*drop));
   return [x,y,z];
 },4,20,[1,3,7,9].includes(j)?0x3314850:linen);
 const x=-1.827,z=-1.069,aqua=0x85bb5b4;
 post(b,x,.869,z,.017,.086,brushed,.093,32);
 b.ball(x,.955,z,.127,.089,.114,aqua);
 post(b,x,1.018,z,.018,.088,steel,.075);
 post(b,x,1.036,z,.029,.028,black);
 b.tube(t=>[x+.103*cos(t*PI),1.006+.141*sin(t*PI),z],22,.015,black,9);
 b.rod([x+.079,.944,z],[x+.168,1.032,z],.039,aqua,.023,18);
 b.rod([x+.168,1.032,z],[x+.177,1.046,z],.025,steel,.024,18);
}
export function fitCabin(b){
 instruments(b);chartTable(b);galley(b);
}
