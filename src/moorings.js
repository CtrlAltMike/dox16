import * as T from 'three';
import {berths,length as shortLength,beam as shortBeam} from './eastlake-berths.mjs';
import {marineBatch} from './lake-models.js';
import {coiledLine,fender,winch} from './deck-hardware.js';
import common from './boat.glsl';
import finish from './moorings.glsl';
import {tenderDetails} from './tender.js';

const steel=0x3bcc5cf,teak=0x5ae7749,white=0x4f8f7ed,cream=0x4efe9db,canvas=0x6000000,
      glass=0x224404f,black=0x111b26,navy=0x172d49,rope=0xd8d1b9,
      paint=0x4000000,ends=[-1,1],pi=Math.PI,mix=T.MathUtils.lerp;

// Stations run from the transom to the stem. The heavier cruisers have
// fuller quarters and a shorter stern overhang than the two sailing boats.
function topsides(b,length,beam,height,sail=false){
 const y=u=>height*(.975+.506*u**5+.105*(1-u)**4);
 const breadth=u=>beam*((sail?.55:.876)+(sail?.47:.13)*Math.sin(u*pi))*(1-u**(sail?4.65:5.6));
 const station=(u,v,s)=>{
   const k=1-v;
   return [length*u+k*((sail?.63:.028)*(1-u)**4-.58*u**4),y(u)*v,
     s*breadth(u)*(1-(sail?.298:.125)*k*k-.062*u*k)];
 };
 const edge=(u,s,h=0,inset=0)=>[length*u,y(u)+h,s*(breadth(u)-inset)];
 for(const s of ends){
   for(const [lo,hi,col,rows] of [[-.12,.065,black,1],[.065,.107,white,1],[.107,.139,navy,1],
          [.139,.876,paint,5],[.876,.897,cream,1],[.897,.949,paint,1],[.949,.99,navy,1],[.99,1,cream,1]]){
     b.skin((u,v)=>station(u,mix(lo,hi,v),s),34,rows,col);
     b.skin((u,v)=>station(0,mix(lo,hi,v),s*u),1,rows,col);
   }
   b.tube(t=>edge(t,s,.023),36,.036,sail?teak:steel);
   b.tube(t=>edge(t,s,.582,.041*(1-t)),35,sail?.012:.021,steel);
   b.tube(t=>edge(.68+.32*t,s,.312,.024*(1-t)),13,.016,steel);
   for(const u of [0,.18,.355,.52,.68,.809,.92,.994]){
     b.rod(edge(u,s,.005,.035),edge(u,s,.584,.04*(1-u)),.02,steel);
     b.box(...edge(u,s,.028,.046),.123,.046,.093,steel);
   }
   for(const u of [.062,.602,.902]){
     const [x,h,z]=edge(u,s,.073,.146);
     b.rod([x-.103,h,z],[x+.103,h,z],.022,steel);
     b.box(x,h-.033,z,.066,.071,.044,steel);
   }
   for(const u of [.18,.52]){
     const [x,h,z]=edge(u,s,.58,-.143);
     fender(b,x,.65+.1*u,z,.918,[x,h,z-.18*s]);
   }
   b.tube(t=>edge(.219+.431*t,s,.329-.035*Math.sin(t*3*pi),.039),28,.011,steel);
   // Visible hardware at the two gates in the side rail.
   for(const u of [.18,.52,.68])b.rod(edge(u,s,.519,.034),edge(u,s,.6,.034),.033,steel);
 }
 b.skin((u,v)=>edge(u,2*v-1),34,1,cream);
 b.box(length-.22,y(1)+.062,0,.72,.053,.195,teak);
 b.rod([length+.071,y(1)+.074,0],[length+.199,y(1)-.27,0],.034,steel);
 return edge;
}

// Continuous raked windshield, rubber glazing channels and separate
// upright mullions. Side and front panes meet at the same corner points.
function saloon(b,a,d,y,w,h,rake,frame,count){
 const face=(t,v,s)=>[mix(a+.081*v,d-rake*v,t),y+h*v,s*(w-.106*v)];
 for(const s of ends){
   b.skin((u,v)=>face(u,v,s),5,2,glass);
   for(let i=0;i<=count;i++){
     const step=i/count;
     b.rod(face(step,0,s),face(step,1,s),.043,black);
     b.rod(face(step,0,s*(1+.028/w)),face(step,1,s*(1+.028/w)),.027,frame);
     if(i===count)continue;
     for(const side of [0,1]){
       const p=(u,v)=>face((i+u)/count,v,s*(1+.014/w)),h=side?1:0,k=side?-1:1;
       b.tri(p(.013,h),p(.142,h),p(.013,h+.158*k),black);
       b.tri(p(.986,h),p(.86,h),p(.986,h+.158*k),black);
     }
   }
   for(const v of [0,1]){
     b.rod(face(0,v,s),face(1,v,s),.042,frame);
     b.rod(face(1,v,s),face(1,v,0),.037,black);
   }
   const pull=face(.085,.38,s*1.046);
   b.rod(pull,face(.085,.77,s*1.046),.019,steel);
   for(const v of [.38,.77])b.rod(face(.085,v,s),face(.085,v,s*1.047),.021,steel);
 }
 for(const t of [0,1]){
   b.skin((u,v)=>face(t,v,2*u-1),3,1,glass);
   for(const s of ends)b.rod(face(t,0,s*.33),face(t,1,s*.33),.033,frame);
 }
 for(const s of ends){
   const p=(u,v)=>{const a=face(1,v,u*s);a[0]+=.041;return a};
   b.rod(p(.51,.07),p(.793,.574),.016,black);
   b.rod(p(.791,.307),p(.796,.856),.018,black);
 }
 const roof=(u,v)=>[mix(a-.216,d-rake+.194,u),y+h+.054+.073*(1-v*v),v*(w+.056)];
 b.skin((u,v)=>roof(u,2*v-1),1,12,cream);
 for(const s of ends)b.rod(roof(0,s),roof(1,s),.071,frame);
 for(const u of [0,1])b.tube(t=>roof(u,2*t-1),12,.062,cream);
}

function cruiser(b){
 const edge=topsides(b,11.98,1.956,.943);
 b.box(6.051,1.044,0,7.83,.47,2.964,cream);
 b.box(4.562,1.4,0,5.193,.335,2.971,white);
 saloon(b,2.057,7.308,1.558,1.469,.857,.611,white,4);
 b.box(8.184,1.258,0,2.967,.088,2.842,teak);
 for(let j=-10;j<=10;j++)b.box(8.184,1.304,j*.135,2.966,.006,.008,black);
 for(const z of [-1.267,1.267]){
   b.rod([7.5,1.389,z],[9.429,1.389,z],.022,steel);
   for(const x of [7.5,8.457,9.429])b.rod([x,1.3,z],[x,1.39,z],.018,steel);
 }
 b.box(8.061,1.339,0,1.13,.107,1.121,navy);
 b.box(8.061,1.4,0,.99,.071,.98,glass);
 for(const s of ends){
   for(let i=0;i<4;i++){
     const x=7.399+.586*i;
     b.ball(x,1.142,1.491*s,.149,.091,.035,steel);
     b.ball(x,1.142,1.512*s,.121,.068,.027,glass);
   }
   for(let j=0;j<5;j++)b.box(2.762,1.32+.045*j,1.498*s,.644,.018,.022,black);
   b.rod([2.3,2.666,1.313*s],[6.26,2.666,1.313*s],.022,steel);
   for(let j=0;j<=4;j++)b.rod([2.3+.99*j,2.423,1.313*s],[2.3+.99*j,2.67,1.313*s],.022,steel);
   b.box(1.051,1.083,1.332*s,1.673,.364,.439,white);
   b.box(1.051,1.309,1.332*s,1.663,.128,.431,navy);
   b.box(1.051,1.316,1.552*s,1.661,.016,.019,rope);
   b.box(2.014,1.744,.181*s,.085,1.308,.052,teak);
   b.rod([.069,1.049,.46*s],[.069,1.58,.46*s],.024,steel);
   b.rod([.069,1.58,.46*s],edge(.001,s,.589),.024,teak);
   coiledLine(b,.15,1.568,.85*s,.96,rope);
   // Aft-raked radar arch bridging the flybridge and aft deck.
   const side=(u,v,z)=>[2.972-1.142*v+(.547-.264*v)*u,2.466+v*1.409,z*s];
   for(const z of [1.125,1.241])b.skin((u,v)=>side(u,v,z),1,1,white);
   for(const u of [0,1])b.skin((v,w)=>side(u,v,1.125+.116*w),1,1,cream);
   b.rod([1.908,3.893,s],[1.473,5.021+s*.221,s],.017,steel,.006);
   b.box(2.113,3.783,s*1.223,.246,.113,.092,navy);
   b.box(2.129,3.806,s*1.276,.122,.057,.037,s<0?0xb71416:0x137245);
   b.rod([3.43,2.537,1.095*s],[3.202,3.598,1.212*s],.026,steel);
   b.rod([5.399,2.537,1.095*s],[5.157,3.598,1.212*s],.026,steel);
   b.quad([3.55,2.536,1.124*s],[5.874,2.536,1.124*s],[5.665,2.991,1.076*s],[3.9,2.791,1.076*s],glass);
   b.rod([3.9,2.791,1.076*s],[5.665,2.991,1.076*s],.024,steel);
 }
 b.box(1.969,3.873,0,.444,.113,2.483,white);
 b.rod([1.983,3.924,0],[1.983,4.153,0],.361,white,.387,20);
 b.rod([1.983,4.032,0],[1.983,4.063,0],.385,navy,.385,20);
 b.ball(1.983,4.149,0,.389,.062,.389,white);
 b.quad([5.874,2.536,-1.124],[5.874,2.536,1.124],[5.665,2.991,1.076],[5.665,2.991,-1.076],glass);
 b.rod([5.665,2.991,1.076],[5.665,2.991,-1.076],.023,steel);
 b.box(4.328,2.744,0,.667,.44,1.548,cream);
 b.box(4.044,2.955,0,.143,.296,1.563,navy);
 b.box(5.229,2.728,0,.449,.41,1.651,cream);
 b.box(5.064,2.976,0,.083,.22,.434,black);
 b.box(5.018,2.976,0,.016,.195,.398,glass);
 b.tube(t=>[4.925,2.914+.186*Math.sin(2*pi*t),.512+.186*Math.cos(2*pi*t)],18,.018,black);
 b.rod([4.925,2.914,.512],[5.204,2.914,.512],.032,steel);
 shade(b,3.107,5.578,3.595,1.246);
 for(let i=0;i<5;i++)b.box(-.059-i*.102,.456,0,.092,.069,2.95,teak);
 for(const s of ends){
   b.rod([-.465,.431,1.18*s],[0,.144,1.18*s],.036,steel);
   b.rod([-.464,.204,.248*s],[-.464,.502,.248*s],.025,steel);
   b.rod([-.464,.503,.248*s],[0,1.051,.248*s],.025,steel);
 }
 for(let j=0;j<3;j++)b.box(-.464,.252+j*.129,0,.12,.032,.496,teak);
}
function shade(b,a,d,y,w){
 const roof=(u,v)=>[mix(a,d,u),y+.146*(1-v*v)-.056*Math.sin(2*pi*u)**2,w*v];
 b.skin((u,v)=>roof(u,2*v-1),16,10,canvas);
 for(const u of [0,.5,1])b.tube(t=>roof(u,2*t-1),12,.014,steel);
 for(const s of ends)b.skin((u,v)=>{
   const p=roof(u,s);p[1]-=v*(.083+.028*Math.sin(4*pi*u));return p;
 },20,1,canvas);
 for(const s of ends)b.tube(t=>roof(t,s),16,.027,black);
}

function launch(b,cabin){
 const edge=topsides(b,8,1.36,.838);
 b.box(3.93,.957,0,3.717,.418,2.036,white);
 for(const s of ends){
   b.box(1.314,.957,s*.857,1.614,.236,.388,cream);
   b.box(1.315,1.12,s*.857,1.605,.101,.407,canvas);
   b.rod([.528,1.158,1.057*s],[2.102,1.158,1.057*s],.009,white);
   b.box(1.223,1.119,.857*s,.016,.109,.411,black);
   b.rod([0,.957,s*.43],[0,1.481,s*.43],.024,steel);
   b.rod([0,1.481,s*.43],edge(0,s,.576),.023,steel);
   for(const u of [.702,.799]){
     b.ball(7*u,1.015,1.023*s,.192,.082,.025,black);
     b.ball(7*u,1.015,1.041*s,.15,.059,.019,glass);
   }
 }
 if(cabin){
   b.box(3.279,1.232,0,2.576,.236,2.121,white);
   saloon(b,2.009,4.658,1.35,1.052,.801,.443,cream,3);
   b.rod([2.242,2.226,0],[1.903,3.02,0],.056,steel,.03);
   b.rod([1.906,2.993,-.651],[1.906,2.993,.651],.046,steel);
   b.rod([1.937,2.958,.427],[1.68,3.783,.427],.014,steel,.007);
   b.rod([2.904,2.285,0],[2.904,2.481,0],.219,white);
   b.rod([2.904,2.391,0],[2.904,2.418,0],.224,navy);
 }else{
   b.box(3.134,1.258,0,2.547,.185,2.011,canvas);
   b.quad([4.504,1.147,-1.014],[4.504,1.147,1.014],[4.052,1.821,.917],[4.052,1.821,-.917],glass);
   b.rod([4.052,1.826,-.917],[4.052,1.826,.917],.028,steel);
   shade(b,1.576,3.844,2.277,1.037);
   for(const s of ends){
     b.tri([4.504,1.147,1.014*s],[4.052,1.821,.917*s],[2.065,1.173,1.024*s],glass);
     b.rod([4.504,1.147,1.014*s],[4.052,1.821,.917*s],.021,steel);
     b.rod([3.427,1.237,.993*s],[3.29,1.575,.965*s],.017,steel);
     b.rod([4.052,1.821,.917*s],[2.065,1.173,1.024*s],.023,steel);
     for(const x of [1.576,2.71,3.844])b.rod([2.455,1.113,1.052*s],[x,2.28,1.037*s],.022,steel);
     b.box(.268,1.099,.763*s,.244,.376,.442,white);
     b.box(.268,1.309,.763*s,.258,.044,.454,teak);
     b.box(.268,1.198,.99*s,.159,.076,.017,black);
     b.box(2.425,1.813,.59*s,.139,.522,.507,cream);
     b.box(2.758,1.55,.59*s,.637,.122,.535,white);
     b.rod([2.676,1.333,.59*s],[2.676,1.511,.59*s],.057,steel);
     b.box(3.163,1.503,.59*s,.282,.47,.64,cream);
     b.box(3.04,1.738,.59*s,.077,.162,.418,black);
     b.box(3.163,1.823,.59*s,.196,.099,.319,navy);
   }
 }
 for(const s of ends){
   b.box(-.168,.639,.353*s,.369,.301,.295,black);
   b.ball(-.176,.774,.353*s,.181,.102,.147,navy);
   b.rod([-.188,.501,.353*s],[-.218,.001,.353*s],.07,black);
 }
 return edge;
}

// Run a bow and stern line to cleats on the neighbouring float. These
// coordinates are local to the 8 m launch before scaling to the slip.
function shortLaunch(b){
 const edge=launch(b,true);
 const y=.6*8/shortLength,z=-1.30*2.72/shortBeam;
 for(const [u,x] of [[.062,-.49],[.902,8.33]]){
   const [a,h,c]=edge(u,-1,.073,.146);
   b.box(x,y+.025,z,.244,.055,.122,steel);
   b.rod([x,y+.05,z],[x,y+.122,z],.036,steel);
   b.rod([x-.21,y+.122,z],[x+.21,y+.122,z],.033,steel);
   b.tube(t=>[mix(a,x,t),mix(h,y+.089,t)-.057*Math.sin(pi*t),mix(c,z,t)],12,.017,rope);
 }
}

function sloop(b){
 topsides(b,9,1.432,.881,true);
 b.box(4.528,.974,0,4.031,.426,1.907,white);
 b.box(4.524,1.205,0,4.086,.061,1.926,cream);
 const mast=5.537,top=11.232;
 b.rod([mast,1.193,0],[mast,top,0],.083,steel,.041,12);
 b.rod([mast,top,0],[mast,top+.362,0],.012,steel);
 b.rod([mast,top-.061,0],[8.85,1.483,0],.047,cream,.07);
 b.rod([1.394,2.548,0],[mast,2.548,0],.075,steel);
 // Folded mainsail and canvas cover gathered at each sail tie.
 const cover=(u,v)=>{
   const r=.148+.067*u+.024*Math.sin(6*pi*u)**2;
   return [1.39+4.094*u,2.669+r*Math.cos(2*pi*v),r*.81*Math.sin(2*pi*v)];
 };
 b.skin(cover,36,10,navy);
 for(let i=0;i<=6;i++)b.tube(t=>cover(i/6,t),12,.017,rope);
 for(const s of ends){
   for(const h of [5.518,8.361]){
     const tip=[mast-.209,h,(h<6?1.129:.874)*s];
     b.rod([mast,h,0],tip,.035,steel,.018);
     b.rod(tip,[mast,top-.232,0],.012,steel);
     b.rod(tip,[5.009,.941,1.248*s],.013,steel);
   }
   b.rod([mast,top-.117,0],[.115,1.034,s*.608],.014,steel);
   for(let j=0;j<4;j++){
     b.ball(3.112+.847*j,1.065,s*.962,.267,.103,.025,black);
     b.ball(3.112+.847*j,1.065,s*.975,.226,.082,.025,glass);
   }
   b.rod([2.93,1.316,s*.819],[6.165,1.316,s*.819],.027,teak);
   for(const x of [2.978,4.42,6.105])b.rod([x,1.213,s*.819],[x,1.318,s*.819],.018,steel);
   b.box(1.614,1.061,s*.722,1.706,.318,.348,cream);
   b.box(1.614,1.253,s*.722,1.688,.069,.346,navy);
   winch(b,1.815,1.273,s*.796,.701,rope);
 }
 b.tube(t=>[.904,1.463+.337*Math.sin(2*pi*t),.337*Math.cos(2*pi*t)],24,.019,steel);
 b.rod([.91,.927,0],[.91,1.517,0],.059,white);
 b.skin((u,v)=>[2.003+1.363*u,1.209+(.213+.493*Math.sin(v*pi))*(1-u**3),1.957*(v-.5)],9,14,navy);
}

// The little pilothouse boat next door already has mooring lines,
// fenders and a radar pedestal. Retain those exact attachment points.
function pilothouse(b){
 const mid=-10.9;
 for(const s of ends){
   const x=mid+.939*s;
   for(const z of [-16.239,-15.435,-14.596,-13.718]){
     b.rod([x,.507,z],[x,1.41,z],.019,steel);
   }
   b.rod([x,.489,-16.3],[x,.489,-13.668],.024,teak);
   b.rod([x,1.422,-16.3],[x,1.422,-13.668],.03,navy);
   b.rod([x,1.422,-16.24],[x,1.422,-13.69],.016,steel);
   // External door pull, dog latches and roof handrails.
   const knob=mid+.997*s;
   b.rod([knob,.694,-15.31],[knob,1.054,-15.31],.017,steel);
   for(const y of [.694,1.054])b.rod([x,y,-15.31],[knob,y,-15.31],.017,steel);
   for(const z of [-14.284,-15.96])b.box(x,.553,z,.032,.044,.126,black);
   const rail=mid+.924*s;
   b.rod([rail,1.676,-16.39],[rail,1.676,-13.49],.02,steel);
   for(const z of [-16.38,-15.036,-13.5])b.rod([rail,1.55,z],[rail,1.684,z],.016,steel);
   b.box(rail,1.645,-13.72,.142,.103,.224,navy);
   b.box(rail+.07*s,1.65,-13.72,.023,.061,.148,s>0?0xaa141e:0x1c764a);
   b.rod([mid+.438*s,.572,-13.595],[mid+.677*s,1.107,-13.59],.012,black);
   b.rod([mid+.634*s,.932,-13.59],[mid+.679*s,1.312,-13.59],.015,black);
   b.box(mid+.694*s,.283,-16.986,.412,.261,.897,white);
   b.box(mid+.694*s,.448,-16.986,.421,.09,.907,navy);
   for(const z of [-17.36,-14.31]){
     const x=mid+1.09*s;
     b.box(x,.26,z,.058,.06,.18,steel);
     b.rod([x,.297,z-.167],[x,.297,z+.167],.018,steel);
   }
   coiledLine(b,mid+1.172*s,.569,-16.702,.716,rope);
 }
 b.box(mid,.403,-12.893,.692,.086,.556,white);
 b.box(mid,.451,-12.893,.629,.04,.491,glass);
 b.box(mid,.532,-11.821,.168,.073,.736,teak);
 b.rod([mid,.576,-11.573],[mid,.25,-11.442],.025,steel);
 b.box(mid,.296,-11.447,.257,.057,.133,steel);
 b.rod([mid,1.572,-15.794],[mid,1.955,-15.794],.052,steel);
 b.rod([mid,1.961,-15.794],[mid,2.052,-15.794],.103,cream);
 b.rod([mid-.396,1.62,-15.778],[mid-.396,1.62,-15.224],.036,steel,.092);
 b.rod([mid-.396,1.62,-15.221],[mid-.396,1.62,-15.214],.074,black);
}

// Keep the original berths, headings and dimensions. The repeated hulls
// share geometry and a draw call per design, including their reflections.
const cabin='North shore | White cabin cruiser',blue='North shore | Blue canvas launch';
export const replaceBoat=name=>name===cabin||name===blue||name.startsWith('North shore | Union Harbor berth ')||
 name==='North shore | Sloop 1'||name==='North shore | Sloop 2';

const east=0,west=pi,north=-pi/2,south=pi/2;
const launches=[
 // stern X/Z, heading, length, beam, paint, enclosed pilothouse
 [-61.36,-4.13,north,7.68,2.54,0xa61b29,false],
 [-66.4,13.64,west,7.67,2.86,0xecebe5,true],
 [-66.39,3.73,west,8.15,2.86,0x434c57,false],
 [-67.13,-1.22,west,7.82,2.84,0x1e504c,false],
 [-69.44,-13.67,east,6.26,2.37,0xf1f4ee,false],
 [-102.73,10.07,east,8.54,2.57,0xf4f2ea,true],
 [-101.94,2.23,east,7.66,2.71,0xc5d1d4,true],
 [-102.42,-1.915,east,8.38,2.55,0xf2ede2,true],
 [-102.26,-6.178,east,8.31,2.81,0xe4e9e7,true],
 [-99.34,-10.79,west,7.22,2.45,0xfbf4e4,true],
 [-106.84,-14.13,east,7.8,2.81,0xe4e8ea,false],
 [-106.67,-17.55,east,7.67,2.85,0xf1f1ee,true],
 [-99.54,-24.04,west,7.06,2.59,0xe7e7e2,false],
 [-107.1,-3.33,north,7.67,2.34,0xd1d9dc,true],
 [-107.44,15.05,south,6.28,2.2,0xf4f0e8,true]
];
export function moorings(env,level){
 const boats=[];
 const material=new T.ShaderMaterial({uniforms:env,side:T.DoubleSide,vertexColors:true,
   vertexShader:`varying vec3 wp,paint,face;
     varying float kind;
     void main(){
       vec4 p=vec4(position,1.);
       face=normal;
       kind=uv.x;paint=color;
       #ifdef USE_INSTANCING
       p=instanceMatrix*p;
       mat3 m=mat3(instanceMatrix);
       face=m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
       if(kind== -4.&&dot(color,color)<.00001)paint=instanceColor;
       if(kind== -6.){
         kind=-1.;
         float fabric=fract(abs(instanceMatrix[3].z*.412));
         paint=fabric<.23?vec3(.129,.247,.261):fabric<.46?vec3(.235,.221,.209):vec3(.079,.145,.236);
       }
       #endif
       wp=p.xyz;
       gl_Position=projectionMatrix*modelViewMatrix*p;
     }`,fragmentShader:common+finish});
 function add(name,make,L,B,sites){
   const b=marineBatch();make(b);
   instances('North shore | '+name,b.geometry(),L,B,sites,21);
 }
 function instances(name,geometry,L,B,sites,group){
   const mesh=new T.InstancedMesh(geometry,material,sites.length);
   sites.forEach(([x,z,angle,length,beam,c],i)=>{
     const matrix=new T.Matrix4().makeRotationY(angle);
     matrix.scale(new T.Vector3(length/L,length/L,beam/B)).setPosition(x,level,z);
     mesh.setMatrixAt(i,matrix);
     mesh.setColorAt(i,new T.Color().setHex(c,T.LinearSRGBColorSpace));
   });
   mesh.userData.group=group;mesh.name=name;boats.push(mesh);
 }
 add('Flybridge cruisers',cruiser,11.98,3.944,[
   [-61.245,4.421,north,11.982,3.944,0xf3f2ed],[-62.502,-21.387,west,11.31,3.72,0xe2e6e6]]);
 add('Moored sloops',sloop,9,2.865,[
   [-66.388,8.454,west,8.84,2.806,0xf1eee4],[-102.707,14.099,east,11.75,3.642,0xe3e8e9]]);
 for(const enclosed of [true,false])add(enclosed?'Cabin launches':'Open launches',b=>launch(b,enclosed),
   8,2.72,launches.filter(site=>site[6]===enclosed));
 // Share the detailed geometry, but cull each pier independently.
 const batch=marineBatch();
 shortLaunch(batch);
 const shape=batch.geometry();
 for(const [pier,sites] of berths){
   instances('Eastlake | '+pier+' launches',shape,8,2.72,
     sites.map(([x,z,color])=>[x,z,east,shortLength,shortBeam,color]),19);
 }
 function fittings(make,group,name,dy){
   const b=marineBatch();
   make(b);
   const gear=new T.Mesh(b.geometry().translate(0,dy,0),material);
   gear.userData.group=group;gear.name=name;boats.push(gear);
 }
 fittings(tenderDetails,20,'Tender | Deck hardware',-.056);
 fittings(pilothouse,17,'North neighbor | Pilothouse fittings',0);
 return boats;
}
