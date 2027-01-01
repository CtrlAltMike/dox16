import {SphereGeometry,Shape,ExtrudeGeometry} from 'three';
import {moulding,cushion} from './yacht-upholstery.js';
import {teak,light,trim,black,steel,stone,milk,linen,navy,glow,post,counter,rectangle,tap,bulkhead,extinguisher,sides} from './cabin-joinery.js';

const {PI,cos,sin}=Math;
const blue=0x359859b;

// Small opening lights above the berths, complete with the hinge and dogs.
function port(b,x,y,z,w){
 const s=Math.sign(z);
 for(const [k,d,c] of [[0,0,steel],[.014,.014,black],[.024,.026,0x10e7f1ef]]){
   moulding(b,x,y,z-k*s,w-d*2,.203-d*2,.028,.014,c);
 }
 for(const end of sides){
   const a=x+end*w*.316;
   b.rod([a,y-.094,z-.04*s],[a+.021,y-.05,z-.064*s],.009,black);
   b.box(a,y+.087,z-.041*s,.07,.021,.019,black);
 }
}
function towel(b,x,y,z,col){
 b.rod([x,y,z+.054],[x,y,z-.025],.015,steel);
 b.ball(x,y,z-.032,.021,.021,.018,steel);
 b.skin((u,v)=>[x+(.015+.146*v)*(u-.5)+.008*sin(4*v),
   y-v*.33+.012*cos(PI*u*4)*v,z-.024-.017*sin(u*PI*6+.9*v)*v-.033*v],24,12,col);
}
function toilet(b,x,z){
 post(b,x,-.074,z,.275,.128,milk,.092,32);
 const oval=(y,w,h,d,c)=>b.solid(new SphereGeometry(1,36,16).scale(w,h,d).translate(x,y,z),c);
 oval(.206,.176,.112,.202,0x8f6f3ed);
 oval(.281,.174,.036,.203,0x8ddd8cf);
 oval(.309,.182,.026,.212,0x8fcfaf6);
 for(const s of sides)moulding(b,x+.082*s,.279,z+.168,.047,.052,.057,.014,milk);
}
// The aft handset is on the transverse bulkhead, the forward one
// on the tapering port side. Work in distance along and off each wall.
function shower(b,fore){
 const at=(u,y,d)=>fore?[4.338+u,y,-.77+(.45+u)*.329/1.165+d]:[-2.96+d,y,1.535+u];
 const rod=(a,q,r,c=steel,R=r)=>b.rod(at(...a),at(...q),r,c,R,16);
 rod([0,.858,.061],[0,1.583,.061],.012);
 for(const y of [.877,1.566])rod([0,y,-.003],[0,y,.074],.022);
 const v=fore?.291:.236;
 rod([v,.902,-.004],[v,.902,.077],.034,steel,.024);
 rod([v,.9,.061],[v,.847,.061],.012);
 rod([0,1.185,.061],[.048,1.185,.095],.023);
 rod([.048,1.143,.073],[.048,1.345,.208],.017,milk,.026);
 b.tube(t=>{
   const f=.5-.5*cos(PI*t);
   return at(.048+(v-.048)*f,1.146-.298*f-(fore?.166:.496)*sin(PI*t),
     .073-.012*f+.053*sin(PI*t));
 },38,.008,steel,10);
 const face=(d,u=0,w=0)=>at(.048+u,1.345-.77*d+.638*w,.208+.638*d+.77*w);
 b.rod(face(-.018),face(.024),.028,milk,.04,28);
 b.rod(face(.023),face(.026),.035,0x667077,.035,28);
 for(const n of [6,12])for(let i=0;i<n;i++){
   const r=n*.00235,t=i*2*PI/n;
   b.ball(...face(.026,r*cos(t),r*sin(t)),.0023,.0023,.0023,milk);
 }
}
function showerStall(b){
 // Slatted tray, with four thin frosted leaves folded against the hull.
 moulding(b,-2.659,.007,1.438,.599,.053,.812,.025,milk);
 for(let j=0;j<8;j++)moulding(b,-2.658,.057,1.114+.093*j,.532,.035,.08,.01,0x571472a);
 post(b,-2.545,.074,1.393,.001,.017,black);
 b.box(-2.648,.868,1.016,.627,1.821,.046,milk);
 for(const z of [1.044,1.822]){
   moulding(b,-2.357,.881,z,.045,1.79,.041,.013,trim);
   b.box(-2.331,.896,z,.013,1.75,.028,steel);
 }
 for(const y of [.081,1.75]){
   b.box(-2.346,y,1.437,.057,.044,.809,steel);
   b.box(-2.345,y+.023,1.437,.027,.004,.731,black);
 }
 b.box(-2.351,.025,1.431,.076,.075,.799,milk);
 for(let j=0;j<4;j++){
   const z=1.797-.041*j;
   moulding(b,-2.439,.915,z,.194,1.622,.027,.009,steel);
   b.box(-2.439,.915,z,.166,1.573,.03,0x9a3afaf);
   for(const s of sides)b.box(-2.439+.084*s,.915,z,.005,1.582,.031,black);
   if(j<3)for(const h of [.371,1.381]){
     const x=j%2?-2.351:-2.527;
     b.rod([x,h,z],[x,h,z-.041],.009,steel);
   }
 }
 for(const h of [.735,1.014])b.rod([-2.344,h,1.675],[-2.291,h,1.675],.009,steel);
 post(b,-2.292,.735,1.675,.279,.012);
 shower(b,false);
}
function basin(b,x,z,w,fore=false){
 const wood=fore?teak:milk,bowl=fore?x-.068:x;
 counter(b,rectangle(x,z,w,.432),.768,.054,stone,[[bowl,z-.043,.348,.244,0,true]],fore?.061:.107);
 moulding(b,x,.252,z,w-.056,.657,.394,fore?.027:.072,wood);
 for(const s of sides)moulding(b,x+s*(w/2-.05),.642,z,.048,.166,.384,.017,wood);
 b.box(x,.64,z-.179,w-.124,.162,.028,wood);
 if(fore){
   // Teak drawer stack on the cabin side and double doors below the sink.
   for(let i=0;i<3;i++){
     const y=.055+i*.248;
     moulding(b,x+.278,y,z-.2,.253,.238,.022,.01,light);
     b.ball(x+.278,y+.04,z-.218,.016,.016,.014,steel);
   }
   for(const s of sides){
     moulding(b,x-.125+.139*s,.305,z-.2,.27,.736,.022,.01,light);
     b.ball(x-.125+.04*s,.465,z-.218,.016,.016,.014,steel);
   }
 }else{
   moulding(b,x-.033,.296,z-.197,.31,.543,.014,.007,0x9e9179);
   moulding(b,x-.033,.296,z-.205,.30,.533,.01,.005,milk);
   b.ball(x+.065,.452,z-.221,.015,.016,.02,steel);
   moulding(b,x+.232,.552,z-.136,.019,.075,.068,.009,black);
 }
 tap(b,bowl,.768,z+.113);
 // The forward medicine cabinet has two sliding mirror panels.
 moulding(b,x,1.092,z+.133,w-.054,.474,.093,.018,teak);
 b.box(x,1.092,z+.084,w-.116,.419,.01,0xfbec8c7);
 for(const s of sides){
   const a=x+s*(w/2-.038);
   b.skin((u,v)=>[a, .769+.557*u,z+.179-(.173-.093*u)*v],1,1,trim);
   moulding(b,a,1.092,z+.081,.023,.461,.038,.009,light);
 }
 if(fore){
   b.box(x,1.092,z+.071,.005,.42,.008,steel);
   b.rod([x+.028,1.07,z+.079],[x+.028,1.07,z+.059],.01,steel);
   moulding(b,x,1.34,z+.102,w-.021,.035,.154,.012,light);
 }else{
   post(b,x-.198,.768,z+.04,.113,.033,0x8729a8c);
   post(b,x-.198,.881,z+.04,.032,.014,black);
   b.box(x-.188,.911,z+.04,.043,.009,.01,black);
   b.rod([x+.17,1.309,z+.072],[x+.127,1.243,z+.007],.024,steel,.032,22);
 }
}
function aftHead(b){
 // The enclosed shower occupies the aft end of the starboard head.
 b.box(-2.079,.873,1.875,1.853,2.054,.058,milk);
 for(const x of [-2.987,-1.219])b.box(x,.873,1.397,.054,2.054,.969,milk);
 b.box(-1.182,.896,1.337,.031,2.13,.806,teak);
 b.box(-2.122,1.861,1.299,1.837,.166,.733,milk);
 b.box(-2.093,1.817,1.394,1.78,.076,.938,milk);
 // Open doorway to the passage, with a raised threshold.
 for(const [x,w] of [[-2.699,.602],[-1.43,.472]]){
   b.box(x,.883,.945,w,2.064,.062,teak);
   b.box(x,.872,.974,w,1.854,.022,milk);
 }
 for(const x of [-2.4,-1.666])moulding(b,x,.864,.947,.045,1.825,.091,.021,trim);
 b.box(-2.032,1.86,.945,.751,.234,.071,teak);
 b.box(-2.032,.007,.945,.751,.184,.071,trim);
 b.box(-2.087,-.047,1.406,1.774,.074,.926,milk);
 for(const x of [-2.643,-1.78])port(b,x,1.601,1.831,.424);
 toilet(b,-1.482,1.518);basin(b,-1.981,1.62,.54);
 towel(b,-2.281,1.352,1.806,linen);
 b.box(-1.778,.004,1.235,.85,.024,.412,0x3172f4d);
 showerStall(b);
 post(b,-1.869,1.759,1.349,.019,.067,glow);
 // Pivoting round mirror, yoke and wall support behind the glass.
 moulding(b,-1.496,1.059,1.843,.397,.588,.014,.007,0xb5ae9c);
 moulding(b,-1.496,1.059,1.835,.389,.579,.013,.006,milk);
 for(const s of sides)for(const t of sides)
   b.rod([-1.496+s*.168,1.059+t*.262,1.833],[-1.496+s*.168,1.059+t*.262,1.825],.005,steel);
 b.rod([-1.373,.914,1.84],[-1.373,.914,1.716],.017,steel);
 post(b,-1.373,.914,1.716,.127,.008);
 b.tube(t=>[-1.373+.106*cos(PI*t),1.147-.106*sin(PI*t),1.716],32,.005,steel,8);
 b.rod([-1.484,1.147,1.716],[-1.262,1.147,1.716],.008,steel);
 b.rod([-1.373,1.147,1.731],[-1.373,1.147,1.7],.096,steel,.096,40);
 b.rod([-1.373,1.147,1.701],[-1.373,1.147,1.698],.084,0xfbec8c7,.084,40);
}
function foreHead(b){
 // The head narrows toward the chain locker. Teak slats fold down
 // over the toilet to form a shower seat.
 b.box(4.537,1.735,0,1.253,.086,1.713,milk);
 b.box(4.548,-.033,0,1.2,.101,1.712,milk);
 b.box(5.039,.817,0,.082,1.823,1.06,milk);
 post(b,4.614,1.68,.21,.018,.08,glow);
 for(const s of sides){
   b.quad([3.888,-.064,s*.77],[5.053,-.064,s*.441],[5.053,1.747,s*.441],[3.888,1.747,s*.77],milk);
   counter(b,[[4.223,s*.697],[5,s*.495],[5,s*.356],[4.223,s*.356]],.599,.052);
   b.rod([4.294,.679,s*.371],[4.936,.679,s*.371],.006,steel);
   for(const x of [4.294,4.936])post(b,x,.595,s*.371,.085,.006);
   b.box(4.715,.422,s*.349,.56,.156,.057,trim);
 }
 toilet(b,4.749,0);
 for(let j=0;j<7;j++)moulding(b,4.467+.078*j,.52,0,.068,.05,.726,.009,teak);
 // Rounded access hatch in the bow and a small keeper on the port shelf.
 for(const [x,c,w,h] of [[4.998,0xb9ae95,.55,.801],[4.985,milk,.544,.794],[4.972,0xb4aa95,.478,.739],[4.959,milk,.467,.728]]){
   const plate=new Shape();
   const r=.142;
   for(const s of sides){
     const a=s*w/2,t=s*h/2;
     if(s===-1)plate.moveTo(a,t-s*r);
     plate.quadraticCurveTo(a,t,a-s*r,t);
     plate.lineTo(-a+s*r,t);
     plate.quadraticCurveTo(-a,t,-a,t-s*r);
     plate.lineTo(-a,-t+s*r);
   }
   const g=new ExtrudeGeometry(plate,{depth:.015,bevelSize:.003,bevelThickness:.003,curveSegments:10});
   b.solid(g.rotateY(-PI/2).translate(x,1.12,0),c);
 }
 b.ball(4.934,1.116,.175,.017,.016,.016,steel);
 shower(b,true);
 for(const s of sides){
   // The angled brackets fold with the teak seat.
   const at=(x,d,h)=>[x,h,s*d];
   for(const x of [4.444,4.479])b.tri(at(x,.337,.5),at(x,.203,.5),at(x,.337,.369),teak);
   b.quad(at(4.444,.337,.369),at(4.444,.203,.5),at(4.479,.203,.5),at(4.479,.337,.369),teak);
   b.rod(at(4.44,.317,.477),at(4.452,.317,.477),.01,steel);
 }
 for(const x of [4.875,4.913])b.rod([x,.598,-.455],[x,.747,-.455],.005,steel);
 b.rod([4.874,.69,-.455],[4.914,.69,-.455],.005,steel);
 b.rod([4.559,.672,.399],[4.559,.672,.531],.067,blue,.067,22);
 for(let i=0;i<4;i++)b.rod([4.559,.672,.413+.033*i],[4.559,.672,.416+.033*i],.068,linen,.068,22);
 moulding(b,4.284,.361,-.61,.185,.123,.138,.034,milk);
 b.rod([4.287,.349,-.579],[4.287,.349,-.526],.054,linen,.054,20);
 moulding(b,4.244,.026,0,.391,.014,.576,.007,0x334505b);
}
function sleepingPillow(b,x,z,w,d,cloth,thread){
 const point=(u,v,side)=>{
   const a=u*2-1,t=v*2-1;
   const loft=Math.pow(Math.max(0,(1-a*a)*(1-t*t)),.42);
   return [x+a*w*.5*(.92+.08*t*t),
     .55+.009*t*t+side*(.004+loft*((side>0?.108:.051)+.005*sin(32*a+3*t)*cos(17*t))),
     z+t*d*.5*(.93+.07*a*a)];
 };
 for(const s of sides)b.skin((u,v)=>point(u,v,s),26,24,cloth);
 for(const side of [0,1]){
   b.tube(t=>point(side,t,0),24,.005,thread);
   b.tube(t=>point(t,side,0),24,.005,thread);
 }
}

function berth(b,aft){
 const quilt=aft?0xbfff8e9:0xeecf2e7,thread=aft?navy:linen;
 // A common plan keeps all three layers clear of the narrowing side
 // and leaves a passage into the forward head beside the foot of the bed.
 const start=aft?-4.683:2.038,end=aft?-3.073:3.823;
 const low=x=>aft?-1.146:-1.011+.32*Math.max(0,x-3);
 const high=x=>aft?1.18:-.097-.42*Math.max(0,x-3.31);
 const stations=aft?[start,end]:[start,3,3.31,end];
 const outline=stations.map(x=>[x,low(x)]).concat(stations.slice().reverse().map(x=>[x,high(x)]));
 counter(b,outline,.338,.42,teak,[],.056);
 counter(b,outline,.492,.173,linen,[],.064);
 // Roll into a vertical drop without folding the edge back under itself.
 const drape=t=>Math.max(0,(Math.abs(2*t-1)-.89)/.11)**2;
 const across=t=>t-.0275*Math.sign(t-.5)*drape(t);
 const surface=(u,v)=>{
   const f=drape(u),g=drape(v),a=2*u-1,t=2*v-1;
   const x=start-.024+(end-start+.048)*(across(u)-.0275)/.945;
   const z=low(x)-.024+(high(x)-low(x)+.048)*(across(v)-.0275)/.945;
   const crease=.005*sin(21*t+4*a)+.004*sin(33*a+sin(t*13));
   const drop=.206*(f+g-f*g);
   return [x,.517+crease-drop+.019*Math.exp(-17*((aft?t-1:a+1)**2)),z];
 };
 // Store the unfolded fabric position with the finish, so the pattern
 // cannot reverse when a surface normal turns around the piping.
 b.skin(surface,72,72,quilt,(u,v)=>{
   const [x,,z]=surface(u,v);
   const a=x+.183*Math.sign(u-.5)*drape(u);
   return [aft?-11+(a+3.88)*.25:-14+(a-2.93)*.25,2+z+.183*Math.sign(v-.5)*drape(v)];
 });
 for(const edge of [0,1]){
   b.tube(t=>surface(edge,t),72,.006,thread);
   b.tube(t=>surface(t,edge),72,.006,thread);
 }
 if(aft){
   moulding(b,-3.878,.656,1.285,1.702,.553,.074,.034,teak);
   cushion(b,-3.878,.657,1.236,1.625,.469,.115,navy,trim,'z');
   for(const x of [-4.249,-3.507])sleepingPillow(b,x,.894,.727,.477,quilt,navy);
 }else{
   sleepingPillow(b,2.315,-.55,.492,.797,quilt,linen);
   foreCubby(b);
 }
}

// The port berth runs into a shallow alcove in the saloon bulkhead.
// Its arched edge is the bottom of the locker, well above the pillow.
function foreCubby(b){
 const back=1.958,face=2.243,left=-1.052,right=-.119;
 const arch=u=>1.012+.059*(1-(2*u-1)**2);
 const point=(u,x,y)=>[x,y,left+(right-left)*u];
 const crown=(u,v)=>point(u,face,arch(u)+(1.93-arch(u))*v);
 b.skin(crown,32,1,teak);
 b.skin((u,v)=>point(u,back+(face-back)*v,arch(u)),32,1,trim);
 b.tube(t=>crown(t,0),32,.006,light,10);
 // A narrow cheek closes the end of the recess alongside the doorway.
 b.box(2.099,.927,-.048,.288,2.004,.144,teak);
 b.box(2.101,1.475,-1.044,.286,.926,.021,teak);
 moulding(b,2.245,.812,-.052,.012,.086,.046,.005,milk);
 moulding(b,2.253,.812,-.052,.009,.055,.029,.004,0xbcb8aa);
 b.box(2.258,.819,-.052,.005,.034,.025,0xfffcf2);
 post(b,2.116,1.039,-.762,.036,.038,steel);
 post(b,2.116,1.037,-.762,.004,.028,glow);
}

function foreLocker(b){
 // Recess the extinguisher into the top of the hanging locker. The
 // open door leaf swings along its inboard face.
 moulding(b,2.228,.518,1.003,.539,1.201,.768,.026,teak);
 moulding(b,2.225,1.122,1.002,.545,.046,.774,.012,light);
 b.box(2.462,1.501,1.046,.063,.799,.328,teak);
 b.box(2.201,1.502,1.205,.46,.792,.056,teak);
 extinguisher(b,2.34,1.144,.709);
 b.box(2.34,1.298,.94,.084,.04,.464,black);
 const doorZ=.574;
 moulding(b,2.233,.817,doorZ,.55,1.772,.032,.014,teak);
 moulding(b,2.233,.826,doorZ-.018,.429,1.597,.014,.006,trim);
 moulding(b,2.233,.826,doorZ-.025,.418,1.586,.01,.005,light);
 for(const y of [.253,.89,1.502])post(b,1.987,y,.594,.063,.01);
 b.rod([2.442,.816,.562],[2.442,.816,.489],.021,steel,.016,20);
 b.rod([2.442,.816,.491],[2.334,.816,.478],.012,steel,.009,16);
 b.ball(2.334,.816,.478,.009,.009,.009,steel);
 moulding(b,2.994,-.074,.174,.842,.015,.396,.007,0x3c6d5ce);
}

function foreCabin(b){
 bulkhead(b,3.917,.025,.553,1.08,1.69,1.08,.09);
 for(const s of sides){
   if(s>0)b.quad([1.936,-.11,s*1.522],[3.928,-.11,s*.766],[3.928,1.86,s*.766],[1.936,1.955,s*1.522],teak);
   b.quad([1.936,1.955,0],[3.928,1.815,0],[3.928,1.815,s*.785],[1.936,1.955,s*1.541],milk);
 }
 moulding(b,2.963,1.849,.042,.584,.062,.564,.03,steel);
 moulding(b,2.963,1.816,.042,.526,.02,.502,.01,0x10eef5ee);
 // Join the flat portlight panel to the curved bow at the same station
 // for the wood, the liner and their dividing rail.
 const side=[[1.946,-1.052],[3,-1.052],[3.928,-.766]];
 for(let i=1;i<side.length;i++){
   const [a,z]=side[i-1],[x,t]=side[i];
   b.quad([a,-.11,z],[x,-.11,t],[x,1.29,t],[a,1.29,z],teak);
   b.quad([a,1.29,z],[x,1.29,t],[x,1.96,t],[a,1.96,z],milk);
   b.rod([a,1.29,z],[x,1.29,t],.022,light,.022,12);
 }
 b.ball(3,1.29,-1.052,.022,.022,.022,light);
 port(b,2.61,1.562,-1.041,.473);
 foreLocker(b);
 b.box(2.996,.896,.934,1.021,1.98,.155,teak);
 basin(b,2.982,.681,.92,true);
 b.box(3.593,.768,.712,.308,1.71,.427,light);
 towel(b,3.567,1.256,.457,blue);

 berth(b,false);foreHead(b);
}
function aftCabin(b){
 b.box(-4.836,.655,0,.081,1.647,2.94,teak);
 b.box(-3.72,.681,-1.336,2.228,1.789,.083,teak);
 b.box(-3.907,.739,1.348,1.854,1.741,.073,milk);
 for(const x of [-4.279,-3.549])port(b,x,1.102,1.299,.382);
 // Low moulding below the cockpit sole, raised liner along both sides.
 b.box(-4.007,1.455,0,1.754,.12,2.789,milk);
 moulding(b,-3.993,1.387,0,1.747,.195,1.165,.09,milk);
 moulding(b,-4.322,1.293,.017,.984,.117,.471,.055,milk);
 post(b,-4.507,1.213,0,.024,.074,steel);
 post(b,-4.507,1.209,0,.012,.06,glow);
 // Stop the liner behind the companionway doors, above the vanity.
 b.box(-2.93,1.869,0,.536,.137,2.921,milk);
 // Close the back of the cabinet above the mirror. The cockpit side
 // of the louvres must not be visible through the lamp mounting plate.
 b.box(-2.65,1.624,0,.02,.47,.82,teak);
 b.box(-3.155,1.602,0,.071,.433,2.792,milk);
 b.box(-3.051,1.57,1.335,.269,.553,.092,milk);
 b.box(-2.84,1.648,-1.34,.68,.347,.089,teak);
 berth(b,true);
 // The reading lights, shore-power panel and canvas pockets sit in
 // the clear space between the sides of the berth and the headliner.
 for(const s of sides){
   const z=1.292*s;
   b.rod([-3.234,1.21,z+.028*s],[-3.234,1.21,z-.035*s],.028,steel,.019,16);
   b.rod([-3.234,1.21,z-.031*s],[-3.279,1.141,z-.091*s],.018,steel,.031,20);
   b.rod([-3.279,1.141,z-.091*s],[-3.281,1.138,z-.094*s],.026,glow,.026,20);
 }
 // A lowered edge keeps small items clear of the bedding.
 moulding(b,-3.93,.524,-1.23,1.644,.061,.126,.012,teak);
 moulding(b,-3.93,.568,-1.178,1.638,.037,.022,.01,light);
 moulding(b,-4.779,1.004,-1.019,.041,.179,.111,.012,milk);
 for(const z of [-1.043,-.995]){
   b.rod([-4.763,.96,z],[-4.751,.96,z],.02,black,.019,16);
   b.box(-4.752,1.042,z,.017,.041,.023,black);
 }
 const canvas=0x32b3542;
 moulding(b,-4.084,.944,-1.282,.585,.721,.022,.008,canvas);
 for(const x of [-4.356,-3.812])b.rod([x,1.282,-1.301],[x,1.282,-1.258],.01,steel);
 for(let j=0;j<3;j++)for(const x of [-4.226,-3.942]){
   const pocket=(u,v)=>[x+.28*(u-.5),.61+.214*j+v*(.199-.036*sin(PI*u)),
     -1.268+(.031+.059*v)*sin(PI*u)];
   b.skin(pocket,14,5,canvas);
   b.tube(t=>pocket(t,1),14,.006,0x345515d,6);
 }
 moulding(b,-3.351,.931,-1.299,.554,.749,.037,.014,trim);
 moulding(b,-3.351,.931,-1.28,.539,.732,.022,.01,teak);
 b.ball(-3.539,.935,-1.255,.019,.019,.016,steel);
 // Net hammock on the after bulkhead. Cross two families of cords
 // through the same sagging surface, so the diamonds narrow at the ends.
 const net=(u,v)=>[-4.763+.126*v*sin(PI*u),1.092-(.123+.181*v)*sin(PI*u),-.668+1.263*u];
 for(const z of [-.668,.595]){
   b.rod([-4.803,1.092,z],[-4.765,1.092,z],.009,steel);
   b.ball(-4.765,1.092,z,.014,.014,.014,steel);
 }
 for(const dir of sides)for(let j=-6;j<=30;j++){
   const start=dir>0?Math.max(0,-j/6):Math.max(0,(j-24)/6);
   const end=dir>0?Math.min(1,(24-j)/6):Math.min(1,j/6);
   if(end>start)b.tube(t=>{const v=start+t*(end-start);return net((j+dir*6*v)/24,v)},8,.0023,linen,4);
 }
 for(const f of [0,1])b.tube(t=>net(t,f),28,.006,linen);
 b.box(-4.772,.712,-.902,.056,.237,.238,black);
 for(let i=0;i<11;i++)b.box(-4.739,.622+.018*i,-.902,.014,.006,.21,0x455056);
 b.rod([-4.823,1.006,.864],[-4.66,1.006,.864],.042,steel);
 b.rod([-4.675,1.006,.864],[-4.625,1.006,.864],.022,steel,.027,16);
 for(const r of [.124,.098,.062])b.tube(t=>[-4.636,1.006+r*cos(PI*2*t),.864+r*sin(PI*2*t)],32,.004,steel);
 for(let j=0;j<10;j++){
   const a=j*PI/5;
   b.rod([-4.63,1.006,.864],[-4.64,1.006+.124*cos(a),.864+.124*sin(a)],.0027,steel);
   if(j%2)b.rod([-4.671,1.006,.864],[-4.671,1.006+.086*cos(a),.864+.086*sin(a)],.015,0x879190,.03);
 }
 // The vanity and its three shaded lamps face the berth.
 moulding(b,-2.802,.301,-.461,.347,.764,1.14,.054,teak);
 counter(b,rectangle(-2.828,-.461,.388,1.196),.719,.052);
 for(const z of [-.984,-.461,.064])post(b,-2.99,.717,z,.063,.005);
 for(const z of [-.984,.064]){
   b.rod([-2.99,.78,z],[-2.757,.78,z],.006,steel);
   post(b,-2.757,.717,z,.063,.005);
 }
 b.rod([-2.99,.78,-.984],[-2.99,.78,.064],.006,steel);
 moulding(b,-2.65,1.149,-.439,.063,.695,.739,.024,light);
 b.box(-2.683,1.149,-.439,.016,.565,.615,0xfbec8c7);
 // Arched header, towel hook and the portside edge of the dressing mirror.
 for(const z of [-.769,-.109])moulding(b,-2.686,1.149,z,.041,.644,.054,.009,teak);
 moulding(b,-2.686,.849,-.439,.041,.052,.626,.009,teak);
 const header=(u,v)=>[-2.707,1.36+.063*(1-(u*2-1)**2)+.071*v,-.791+.704*u];
 b.skin(header,32,1,teak);
 for(const v of [0,1])b.skin((u,t)=>{
   const point=header(u,v);point[0]+=.039*t;return point;
 },32,1,teak);
 b.rod([-2.61,1.451,-.954],[-2.753,1.451,-.954],.014,steel);
 b.ball(-2.758,1.451,-.954,.019,.019,.019,steel);
 b.skin((u,v)=>[-2.743-.018*sin(u*19+v),1.449-v*.47+.018*v*cos(4*u),
   -.954+(.014+.224*sin(2.42*v))*(u-.5)],22,13,0x3b8c6c4);
 for(const y of [.961,1.091])moulding(b,-2.645,y,.063,.034,.126,.094,.006,milk);
 for(const z of [.044,.082])b.box(-2.666,1.091,z,.014,.055,.03,0xb4ac97);
 for(const y of [.936,.986]){
   for(const z of [.054,.072])b.box(-2.663,y,z,.005,.013,.004,black);
   b.rod([-2.662,y-.014,.063],[-2.665,y-.014,.063],.003,black);
 }
 b.box(-2.649,1.586,-.439,.071,.096,.688,steel);
 for(const z of [-.69,-.44,-.19]){
   b.rod([-2.66,1.61,z],[-2.788,1.61,z],.021,steel);
   post(b,-2.788,1.513,z,.085,.062,glow,.034,32);
   for(let j=0;j<22;j++){
     const a=j*PI/11;
     const at=(r,h)=>[-2.788+r*cos(a),h,z+r*sin(a)];
     b.rod(at(.062,1.513),at(.034,1.598),.0018,milk,.0013,5);
   }
   post(b,-2.788,1.595,z,.029,.026);

 }
}
export function sleepingCabins(b){
 foreCabin(b);aftCabin(b);aftHead(b);
}
