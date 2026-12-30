import {fitCabin} from './cabin-detail.js';
import {cushion as seat,moulding} from './yacht-upholstery.js';
import {marineBatch} from './lake-models.js';

// An interior cutaway in the same frame as the cockpit. Actual openings
// between the frames look out on the moving lake, on both sides of the hull.
export function cabinGeometry(){
 const b=marineBatch(),{box,rod,ball}=b;
 const teak=0x58b4c2e,light=0x5b36c3f,trim=0x562301c,holly=0xe8bc79,steel=0x2c2c6c7,
   milk=0xf2eadd,linen=0x3efdfc7,black=0x1b2228,navy=0x327465a,glow=0x4fff4de;
 const sides=[-1,1];
 const bar=(p,q,r=.014,c=steel)=>rod(p,q,r,c,r,12);
 const foot=(x,y,z,h,r,c)=>rod([x,y,z],[x,y+h,z],r,c,r,18);
 const cushion=(x,y,z,l,h,d,col)=>seat(b,x,y,z,l,h,d,col,col===linen?0xbba47c:0x6d8193,
   h>d?'z':h>l?'x':'y');
 // A gently arched headliner, teak and holly sole and a pair of deck lights.
 box(0,-.143,0,5.6,.08,3.44,trim);
 for(let i=-13;i<=13;i++){
   box(0,-.094,.127*i,5.6,.025,.121,i%3?teak:light);
   box(0,-.097,.127*i+.063,5.6,.024,.006,holly);
 }
 for(const side of sides){
   box(0,1.996,.945*side,5.6,.079,1.124,milk);
   box(0,1.918,1.59*side,5.6,.15,.29,milk);
   bar([-2.39,1.87,.798*side],[2.38,1.87,.798*side],.027,light);
   for(let i=-2;i<=2;i++){
     const x=i*1.135;
     foot(x,1.869,.798*side,.103,.018,steel);
     foot(x,1.93,.57*side,.03,.071,steel);foot(x,1.92,.57*side,.015,.052,glow);
   }
   const z=side*1.59;
   box(0,.63,z,5.6,1.54,.08,teak);
   box(0,1.856,z,5.6,.119,.10,milk);
   box(0,1.39,z,5.6,.063,.14,light);
   moulding(b,0,1.342,1.442*side,5.21,.031,.203,.008,light);
   for(let i=0;i<=5;i++)box(-2.65+1.06*i,1.61,z,.266,.41,.089,milk);
   for(let i=0;i<5;i++){
     const x=-2.12+i*1.06;
     for(const h of [1.444,1.782])box(x,h,z,.815,.047,.108,black);
     for(const end of sides)box(x+.394*end,1.616,z,.047,.365,.107,black);
     for(const end of sides)box(x+.29*end,1.458,side*1.508,.092,.039,.062,steel);
   }
   // Raised-panel lockers along the hull.
   for(let i=0;i<7;i++){
     const x=-2.248+.749*i;
     box(x,1.153,1.452*side,.739,.36,.196,light);
     box(x,1.153,1.351*side,.682,.327,.016,trim);
     moulding(b,x,1.153,1.339*side,.661,.308,.011,.005,teak);
     moulding(b,x,1.153,1.33*side,.59,.236,.011,.005,light);
     ball(x+.249,1.077,1.303*side,.02,.02,.026,steel);
   }
   box(0,.967,side*1.41,5.49,.048,.326,trim);
   moulding(b,.991,.907,1.412*side,2.66,.053,.276,.011,light);
   box(.988,.077,side*1.02,2.66,.311,.97,teak);
   for(let j=0;j<3;j++){
     const x=.111+j*.86;
     cushion(x,.31,.99*side,.859,.166,.857,linen);
     cushion(x,.617,1.344*side,.859,.519,.164,linen);
     box(x,.105,.533*side,.77,.212,.034,light);
     ball(x,.147,.505*side,.019,.019,.026,steel);
   }
 }
 for(const x of [-1.88,.119,1.98])box(x,1.995,0,x<0?1.81:x>1?1.54:.823,.08,.771,milk);
 for(const x of [-.645,.878]){
   for(const side of sides){
     box(x+.342*side,1.954,0,.04,.075,.762,steel);
     box(x,1.954,.37*side,.716,.075,.042,steel);
   }
   for(const s of sides){
     bar([x+.099*s,1.916,.313],[x+.099*s,1.93,.36],.018,black);
     bar([x+.099*s,1.916,.313],[x+.099*s,1.916,.217],.011,black);
   }
 }
 // Port dinette, starboard settee, compression post and compass rose.
 for(const x of [-.057,1.994]){
   cushion(x,.316,-.616,.51,.184,.75,linen);
   cushion(x,.592,-.602,.157,.483,.719,linen);
 }

 foot(1.54,-.08,.026,2.04,.063,steel);
 for(const y of [-.077,1.917])foot(1.54,y,.026,.038,.096,trim);
 foot(.952,-.08,-.718,.728,.074,steel);
 foot(.952,-.08,-.718,.034,.17,steel);
 moulding(b,.952,.669,-.718,1.42,.082,.831,.027,trim);
 moulding(b,.952,.71,-.718,1.361,.015,.773,.007,holly);
 moulding(b,.952,.718,-.718,1.345,.012,.757,.005,light);
 for(let i=0;i<16;i++){
   const p=(r,j)=>[.952+r*Math.sin(j*Math.PI/8),.725,-.718+r*Math.cos(j*Math.PI/8)];
   b.tri(p(.212-i%2*.092,i),p(.051,i+.5),p(.051,i-.5),i%2?trim:holly);
 }
 // Forward bulkhead, surround and louvered door.
 for(const end of sides)box(2.656*end,.925,0,.119,2.17,3.32,teak);
 box(2.55,.874,.046,.12,1.988,.87,trim);
 moulding(b,2.481,.872,.046,.036,1.885,.754,.014,light);
 for(const h of [.417,1.32]){
   box(2.46,h,.046,.025,.742,.625,trim);
   for(let j=-7;j<=7;j++)box(2.438,h+j*.046,.046,.039,.038,.604,teak);
 }
 for(const h of [.119,.85,1.633])foot(2.449,h,-.325,.082,.012,steel);
 bar([2.474,.799,.337],[2.433,.799,.337],.039);
 bar([2.433,.799,.337],[2.398,.799,.337],.016);
 bar([2.398,.799,.337],[2.398,.799,.213],.014);
 ball(2.398,.799,.213,.014,.014,.014,steel);
 // Aft face of the same three washboards seen from the helm.
 box(-2.581,1.69,0,.036,.566,.728,trim);
 for(let i=0;i<3;i++)moulding(b,-2.556,1.511+.174*i,0,.031,.169,.641,.009,light);
 for(const s of sides){
   moulding(b,-2.542,1.686,.358*s,.059,.554,.065,.008,trim);
   bar([-2.543,1.857,.131*s],[-2.499,1.857,.131*s],.011);
 }
 bar([-2.499,1.857,-.136],[-2.499,1.857,.136],.012);
 // Beaded service panels and catches on either side of the ladder.
 for(const s of sides){
   const z=s*.887;
   moulding(b,-2.585,1.317,z,.047,1.152,.76,.021,trim);
   moulding(b,-2.558,1.317,z,.022,1.075,.691,.009,teak);
   for(let j=0;j<6;j++)box(-2.543,1.75-j*.036,z,.016,.019,.527,trim);
   bar([-2.55,1.197,s*.628],[-2.527,1.197,s*.628],.035);
   bar([-2.527,1.197,s*.628],[-2.508,1.197,s*.628],.023,black);
   for(const y of [.903,1.604])foot(-2.543,y,1.231*s,.07,.009,steel);
 }
 // Companionway steps and handrails.
 for(let i=0;i<6;i++){
   const x=-1.79-i*.134,y=.061+i*.241;
   moulding(b,x,y,0,.237,.062,.641,.015,light);
   for(let j=0;j<3;j++)box(x+.024*j,y+.031,0,.011,.002,.57,trim);
 }
 for(const s of sides){
   bar([-1.72,-.083,s*.281],[-2.606,1.45,s*.281],.048,trim);
   bar([-1.761,.52,.343*s],[-2.553,1.965,.343*s],.022);
   bar([-1.761,.52,.343*s],[-1.761,.06,.3*s],.019);
 }
 fitCabin(b);
 foot(-1.32,-.083,.535,.374,.048,steel);
 foot(-1.32,-.083,.535,.034,.14,steel);
 cushion(-1.32,.363,.535,.574,.153,.452,navy);
 return b.geometry();
}
