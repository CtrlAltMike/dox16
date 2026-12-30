import * as T from 'three';
import {marineBatch} from './lake-models.js';

// An interior cutaway in the same frame as the cockpit. Actual openings
// between the frames look out on the moving lake, on both sides of the hull.
export function saloon(night){
 const b=marineBatch(),{box,rod,ball}=b;
 const teak=0x592502b,light=0x5b06735,trim=0x562301c,holly=0xe8bc79,steel=0x2c2c6c7,
   milk=0xf2eadd,linen=0x3eee0c8,black=0x1b2228,navy=0x327465a,glow=0x4fff4de;
 const sides=[-1,1];
 const bar=(p,q,r=.014,c=steel)=>rod(p,q,r,c,r,12);
 const foot=(x,y,z,h,r,c)=>rod([x,y,z],[x,y+h,z],r,c,r,18);
 function cushion(x,y,z,l,h,d,col){
   const r=.045;
   // Rounded upholstery with a welt at the seam.
   const outline=(w,e)=>Array.from({length:24},(_,i)=>{
     const a=(Math.floor(i/6)+i%6/5)*Math.PI/2;
     const t=i<6||i>=18?1:-1;
     return [x+t*(l/2-r)+w*Math.cos(a),y+e,z+(i<12?1:-1)*(d/2-r)+w*Math.sin(a)];
   });
   const half=h/2;
   b.loft([outline(.012,-half),outline(r,.035-half),outline(r,half-.035),outline(.012,half)],[col]);
   b.loft([outline(r+.001,half-.045),outline(r+.001,half-.039)],[col===linen?0xc3ac8a:0x415970]);
 }
 // A gently arched headliner, teak and holly sole and a pair of deck lights.
 box(0,-.143,0,5.6,.08,3.44,trim);
 for(let i=-13;i<=13;i++){
   box(0,-.094,.127*i,5.6,.025,.121,i%3?teak:light);
   box(0,-.097,.127*i+.063,5.6,.024,.006,holly);
 }
 for(const side of sides){
   box(0,1.996,.885*side,5.6,.079,1.244,milk);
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
   box(0,1.392,z,5.6,.061,.14,light);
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
     box(x,1.167,1.432*side,.739,.379,.236,light);
     box(x,1.167,1.311*side,.682,.327,.016,trim);
     box(x,1.167,1.299*side,.661,.308,.011,teak);
     box(x,1.167,1.29*side,.59,.236,.011,light);
     ball(x+.249,1.077,1.263*side,.02,.02,.026,steel);
   }
   box(0,.967,side*1.41,5.49,.048,.326,trim);
   box(.86,.721,1.459*side,3.29,.081,.35,light);
   box(.988,.077,side*1.02,2.66,.311,.97,teak);
   for(let j=0;j<3;j++){
     const x=.111+j*.86;
     cushion(x,.31,.99*side,.859,.166,.857,linen);
     cushion(x,.617,1.344*side,.859,.519,.164,linen);
     box(x,.105,.533*side,.77,.212,.034,light);
     ball(x,.147,.505*side,.019,.019,.026,steel);
   }
 }
 for(const x of [-1.86,.125,1.98])box(x,1.995,0,x<0?1.97:x>1?1.75:1.045,.08,.532,milk);
 for(const x of [-.645,.878]){
   for(const side of sides){
     box(x+.249*side,1.954,0,.04,.075,.545,steel);
     box(x,1.954,.25*side,.53,.075,.042,steel);
   }
   box(x,2.019,0,.528,.011,.53,0xb7dded);
 }
 // Port dinette, starboard settee, compression post and compass rose.
 for(const x of [-.057,1.994]){
   cushion(x,.316,-.616,.51,.184,.75,linen);
   cushion(x,.592,-.602,.157,.483,.719,linen);
 }
 for(const x of [.355,1.744])cushion(x,.568,1.134,.41,.369,.203,navy);
 foot(1.54,-.08,.026,2.04,.063,steel);
 for(const y of [-.077,1.917])foot(1.54,y,.026,.038,.096,trim);
 foot(.952,-.08,-.718,.728,.074,steel);
 foot(.952,-.08,-.718,.034,.17,steel);
 box(.952,.669,-.718,1.42,.082,.831,trim);
 box(.952,.71,-.718,1.361,.015,.773,holly);
 box(.952,.718,-.718,1.345,.012,.757,light);
 for(let i=0;i<16;i++){
   const p=(r,j)=>[.952+r*Math.sin(j*Math.PI/8),.725,-.718+r*Math.cos(j*Math.PI/8)];
   b.tri(p(.212-i%2*.092,i),p(.051,i+.5),p(.051,i-.5),i%2?trim:holly);
 }
 // Forward bulkhead, surround and louvered door.
 for(const end of sides)box(2.656*end,.925,0,.119,2.17,3.32,teak);
 box(2.55,.874,.046,.12,1.988,.87,trim);
 box(2.481,.872,.046,.036,1.885,.754,light);
 for(const h of [.417,1.32]){
   box(2.46,h,.046,.025,.742,.625,trim);
   for(let j=-7;j<=7;j++)box(2.438,h+j*.046,.046,.039,.038,.604,teak);
 }
 ball(2.412,.799,.337,.041,.027,.026,steel);
 // Companionway steps and handrails.
 for(let i=0;i<6;i++)box(-1.79-i*.134,.061+i*.241,0,.237,.062,.641,light);
 for(const s of sides){
   bar([-1.72,-.083,s*.281],[-2.606,1.45,s*.281],.048,trim);
   bar([-1.761,.52,.343*s],[-2.553,1.965,.343*s],.022);
   bar([-1.761,.52,.343*s],[-1.761,.06,.3*s],.019);
 }
 // L-shaped galley and deep sink.
 box(-1.545,.337,-1.15,1.996,.847,.791,teak);
 box(-1.554,.778,-1.15,2.003,.07,.841,milk);
 box(-.703,.33,-.791,.416,.82,.82,teak);
 box(-.695,.777,-.756,.455,.069,.814,milk);
 box(-1.031,.825,-1.119,.628,.031,.563,steel);
 box(-1.031,.844,-1.119,.552,.01,.515,0x465767);
 b.tube(t=>[-1.21-.148*Math.cos(t*Math.PI),.975+.148*Math.sin(t*Math.PI),-1.202+.11*t],24,.017,steel,10);
 foot(-1.358,.811,-1.202,.17,.021,steel);
 foot(-1.062,.934,-1.092,.049,.022,steel);
 box(-1.898,.79,-1.136,.724,.086,.646,black);
 for(const x of [-2.044,-1.742])foot(x,.83,-1.115,.015,.121,steel);
 box(-1.898,.45,-.74,.691,.59,.044,black);
 bar([-2.186,.63,-.672],[-1.608,.63,-.672],.024);
 // Chart table opposite the galley.
 box(-1.35,.727,1.075,1.58,.085,.952,light);
 box(-1.366,.774,1.075,.83,.01,.567,0xf6e6c6);
 box(-1.406,1.12,1.294,1.37,.541,.12,black);
 for(let i=0;i<10;i++)for(let j=0;j<4;j++){
   box(-2+i*.081,.953+j*.094,1.223,.047,.034,.025,0x485361);
   ball(-2+i*.081,.98+j*.094,1.212,.006,.006,.006,j%2?0x8fcd68:0xf18b37);
 }
 box(-.973,1.12,1.227,.347,.326,.035,0x346378);
 foot(-1.32,-.083,.535,.374,.048,steel);
 foot(-1.32,-.083,.535,.034,.14,steel);
 cushion(-1.32,.363,.535,.574,.153,.452,navy);
 return new T.Mesh(b.geometry(),new T.ShaderMaterial({
   side:T.DoubleSide,vertexColors:true,uniforms:{night},
   vertexShader:`
     varying vec3 p,N,col;
     varying float id;
     void main(){
       p=position;N=normal;col=color;id=-uv.x;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     }`,
   fragmentShader:`
     varying vec3 p,N,col;
     varying float id;
     uniform float night;
     void main(){
       vec3 n=gl_FrontFacing?N:-N;
       vec3 albedo=col;
       if(abs(id-5.)<.5){
          float grain=abs(n.x)>.7?p.z:abs(n.z)>.7?p.y:p.z;
          float q=grain*133.+2.2*sin(dot(p,vec3(3.,1.,4.)))+.34*sin(grain*44.);
          albedo*=.982+.032*sin(q)+.033*sin(2.36*q)+.02*sin(q*4.76);
       }
       float edge=smoothstep(-.089,.44,p.y);
       float wall=1.-smoothstep(1.28,1.61,abs(p.z));
       float end=1.-smoothstep(2.31,2.66,abs(p.x));
       vec3 light=vec3(.70,.67,.64)+vec3(.18,.21,.24)*n.y;
       light+=vec3(.22,.26,.31)*smoothstep(.26,1.76,p.y)*wall;
       light+=.21*max(0.,dot(n,vec3(.4,.69,-.6)));
       float window=1.-smoothstep(.28,.4,abs(mod(p.x+.46*p.z+.53,1.06)-.53));
       light+=vec3(1.,.9,.67)*.27*window*(1.-smoothstep(.12,.24,abs(p.y+.59*p.z-.44)));
       vec3 lamp=vec3(mod(p.x+.568,1.135)-.568,1.93-p.y,abs(p.z)-.57);
       light=light*(1.-night*.59)+vec3(.33,.256,.146)*(.29+night)/(1.+6.*dot(lamp,lamp));
       vec3 color=albedo*light*(.75+.25*edge)*(.81+.19*wall)*(.85+.15*end);
       if(id>1.5&&id<2.5)color*=.95+.24*sin(12.*n.y+3.*n.x);
       if(abs(id-4.)<.5)color=col;
       gl_FragColor=vec4(color,1.);
     }`
 }));
}
