import {SphereGeometry} from 'three';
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
// The bow wall tapers sharply. Locate the valve and the slider independently,
// then hang the hose entirely on the room side of both fittings.
function shower(b,fore){
 const wall=x=>fore?.77-(x-3.888)*.329/1.165:1.846;
 const x=fore?4.39:-2.89,z=wall(x)-.064;
 const valve=x+.305,out=wall(valve)-.087;
 post(b,x,.899,z,.739,.012);
 for(const h of [.916,1.621])b.rod([x,h,z-.008],[x,h,wall(x)+.009],.021,steel);
 b.rod([valve,.917,wall(valve)+.02],[valve,.917,out],.037,steel,.026,20);
 post(b,valve,.864,out+.012,.041,.014);
 b.rod([x,1.246,z],[x+.047,1.246,z-.025],.021,steel);
 const a=x+.047;
 b.rod([a,1.207,z],[a,1.41,z-.135],.017,milk,.03,16);
 b.tube(t=>{
   const f=.5-.5*cos(PI*t);
   return [a+(valve-a)*f,1.209-.341*f-(fore?.285:.656)*sin(PI*t),
     z+(out+.012-z)*f-.045*sin(PI*t)];
 },44,.009,steel,10);
 const face=(d,u=0,v=0)=>[a+u,1.41-.6*d+.8*v,z-.135-.8*d-.6*v];
 b.rod(face(-.015),face(.025),.034,steel,.049,28);
 b.rod(face(.024),face(.027),.043,0x667077,.043,28);
 for(const n of [6,12])for(let i=0;i<n;i++){
   const r=n*.0027,t=i*2*PI/n;
   b.ball(...face(.027,r*cos(t),r*sin(t)),.0026,.0026,.0026,milk);
 }
}
function basin(b,x,z,w){
 counter(b,rectangle(x,z,w,.432),.768,.054,stone,[[x,z-.043,.344,.235,0,true]],.078);
 moulding(b,x,.252,z,w-.056,.657,.394,.042,milk);
 for(const s of sides)moulding(b,x+s*(w/2-.05),.642,z,.048,.166,.384,.017,milk);
 b.box(x,.64,z-.185,w-.085,.162,.026,milk);
 moulding(b,x,.308,z-.201,w-.118,.577,.014,.007,0x9e9179);
 moulding(b,x,.308,z-.209,w-.128,.567,.01,.005,milk);
 b.ball(x-.122,.487,z-.227,.015,.016,.02,steel);
 tap(b,x,.768,z+.116,.023,-.143,.066);
 // A wood surround recessed behind the leading edge of the counter.
 moulding(b,x,1.092,z+.133,w-.054,.474,.093,.018,teak);
 b.box(x,1.092,z+.084,w-.116,.419,.01,0xfbec8c7);
 post(b,x+.218,.768,z+.032,.113,.033,0x8729a8c);
 post(b,x+.218,.881,z+.032,.032,.014,black);
 b.box(x+.208,.911,z+.032,.043,.009,.01,black);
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
 towel(b,-2.302,1.332,1.8,blue);
 b.box(-1.778,.004,1.235,.85,.024,.412,0x3172f4d);
 for(let j=0;j<8;j++)moulding(b,-2.639,.049,1.071+.099*j,.587,.043,.085,.012,0x5805331);
 shower(b,false);
 b.box(-2.625,.029,1.009,.662,.086,.036,steel);
 for(const x of [-2.944,-2.845,-2.356])post(b,x,.052,1.046,1.726,.016);
 for(const x of [-2.937,-2.898]){
   moulding(b,x,.893,1.325,.026,1.684,.643,.012,steel);
   b.box(x,.893,1.323,.032,1.616,.587,0x9c6ccc4);
 }
 b.box(-2.394,.885,1.054,.089,1.676,.028,0x9b5bdb9);
 for(const x of [-2.353,-2.439])post(b,x,.052,1.047,1.725,.014);
 for(const h of [.699,1.014])b.rod([-2.439,h,1.048],[-2.432,h,.995],.011,steel);
 post(b,-2.432,.699,.995,.315,.014);
 b.box(-2.659,1.749,1.048,.616,.025,.027,steel);
 b.box(-2.653,.105,1.05,.59,.034,.025,steel);
 post(b,-1.869,1.759,1.349,.019,.067,glow);
 b.rod([-1.373,1.147,1.848],[-1.373,1.147,1.707],.029,steel);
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
 for(const [x,c,w,h] of [[4.983,0xb9ae95,.487,.765],[4.967,milk,.473,.75],[4.951,0xc0b6a2,.415,.691],[4.938,milk,.403,.68]])
   moulding(b,x,1.142,0,.024,h,w,.012,c);
 b.ball(4.915,1.125,.142,.016,.015,.015,steel);
 shower(b,true);
 for(const x of [4.423,4.557]){
   b.rod([x,.653,-.54],[x,.653,-.396],.055,blue,.055,22);
   for(let j=0;j<3;j++)b.rod([x,.653,-.416-.043*j],[x,.653,-.421-.043*j],.0555,linen,.0555,22);
   b.tube(t=>[x+(.006+.045*t)*cos(PI*5*t),.653+(.006+.045*t)*sin(PI*5*t),-.396],48,.002,0x3547589);
 }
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
   cushion(b,-3.878,.657,1.236,1.625,.469,.115,navy,trim,'z');
   for(const x of [-4.249,-3.507])sleepingPillow(b,x,.894,.727,.477,quilt,navy);
 }else{
   sleepingPillow(b,2.315,-.55,.492,.797,quilt,linen);
   moulding(b,1.993,.731,-.531,.072,.369,.999,.032,light);
   const arch=(u,v)=>[2.029,.866+(.084+.149*(1-(2*u-1)**2))*v,-1.029+.996*u];
   b.skin(arch,36,1,light);
   b.tube(t=>arch(t,1),36,.014,teak,10);
 }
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
 b.box(2.229,.844,.999,.539,1.882,.767,teak);
 moulding(b,2.24,.914,.609,.468,1.569,.033,.015,light);
 b.ball(2.109,.825,.58,.018,.018,.019,steel);
 b.box(2.996,.896,.934,1.021,1.98,.155,teak);
 basin(b,2.982,.681,.92);
 b.box(3.593,.768,.712,.308,1.71,.427,light);
 towel(b,3.567,1.256,.457,blue);
 extinguisher(b,2.062,-.0815,-.012);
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
 b.box(-2.639,1.005,.105,.055,.189,.095,milk);
 for(const z of [.084,.124])b.box(-2.669,1.039,z,.015,.055,.031,0xb4ac97);
 for(const z of [.089,.121])b.box(-2.667,.958,z,.009,.017,.005,black);
 b.box(-2.649,1.586,-.439,.071,.096,.688,steel);
 for(const z of [-.69,-.44,-.19]){
   b.rod([-2.66,1.61,z],[-2.788,1.61,z],.021,steel);
   post(b,-2.788,1.511,z,.092,.062,glow,.033,20);
 }
}
export function sleepingCabins(b){
 foreCabin(b);aftCabin(b);aftHead(b);
}
