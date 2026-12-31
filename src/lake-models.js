import * as T from 'three';
import yachtFinish from './yacht-finish.glsl';

// Boat and aircraft coordinates are metres, bow/nose along +X, Y up.
// Batch each rigid body into one draw, including its fine fittings.
const white=0xf9faf5,cream=0xfff5d9,teal=0x186374,blue=0x183758,ink=0x152631,
  steel=0xaabac1,gold=0xffbb16,red=0xd54932,glazing=0x365467;
const up=new T.Vector3(0,1,0);
const vertex=`
 #ifdef HUNTER
 varying vec3 boatNormal;
 #endif
 #ifdef VESSEL
 varying vec3 local;
 varying vec3 lightRay;
 uniform mat4 sunView;
 uniform float clock;
 #endif
 varying vec3 paint;
 varying vec3 n;
 varying vec3 world;
 varying vec2 st;
 void main(){
   st=uv;
   vec3 norm=normal;
   #ifdef VESSEL
   local=position;
   #endif
   world=(modelMatrix*vec4(position,1.)).xyz;
   #ifdef VESSEL
   if(uv.x== -10.){
      float angle=clock*2.51;
      mat2 sweep=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
      local.xz=vec2(uv.y,0.)+sweep*(position.xz-vec2(uv.y,0.));
      norm.xz=sweep*normal.xz;
      world=(modelMatrix*vec4(local,1.)).xyz;
      st=vec2(-1.);
   }else if(uv.x< -5.5&&uv.x> -10.){
      world.z+=.086*uv.y*sin(uv.y*7.-clock*6.+local.y*1.6);
      world.y+=.034*uv.y*cos(uv.y*10.-clock*5.);
   }
   #ifdef HUNTER
   // Let the cloth breathe between fixed edges. Keep the tack, clew
   // and full-length luff registered with the spars on either course.
   if(uv.x>2.&&uv.x<3.){
     float t=(uv.y-.002)/.996;
     float u=(uv.x<2.5?(uv.x-2.002)/.496:(2.994-uv.x)/.491)/max(.001,1.-t);
     float billow=sin(3.14159*clamp(u,0.,1.))*sin(3.14159*t);
     world.z+=.078*billow*sin(.84*clock+.31*local.y+.42*local.x);
   }
   #endif
   // Offset the receiver toward the light by roughly one shadow texel
   // along the surface normal, including on the reverse side of a sail.
   vec3 off=mat3(sunView)*norm;
   #ifdef HUNTER
   lightRay=.5+.5*((sunView*vec4(local,1.)).xyz-.013*sign(off.z)*off);
   #else
   lightRay=.5+.5*((sunView*vec4(local,1.)).xyz-.024*sign(off.z)*off);
   #endif
   #endif
   n=mat3(modelMatrix)*norm;
   #ifdef HUNTER
   boatNormal=norm;
   #endif
   paint=color;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`;
const fragment=`
 uniform float fade;
 uniform float reflected;
 uniform float seaLevel;
 uniform float darkness;
 uniform sampler2D lettering;
 #ifdef VESSEL
 uniform sampler2D skyMap;
 uniform sampler2D sailcloth;
 uniform sampler2D nameplate;
 uniform float clock;
 uniform highp sampler2DShadow boatDepth;
 uniform sampler2D ripples;
 varying vec3 lightRay;
 varying vec3 local;
 float shade(){
   vec3 q=lightRay-vec3(0.,0.,.00020);
   vec2 slope=vec2(0.);
   #ifdef HUNTER
   vec3 plane=cross(dFdx(q),dFdy(q));
   slope=clamp(-plane.xy*sign(plane.z)/max(1.e-12,abs(plane.z)),vec2(-1.),vec2(1.));
   #endif
   if(any(greaterThan(abs(q.xy-.5),vec2(.499))))return 1.;
   float visible=0.;
   vec2 tap=vec2(.63,.29);
   vec2 pixel=1./vec2(textureSize(boatDepth,0));
   for(int i=0;i<4;i++){
      visible+=texture(boatDepth,q+vec3(tap*pixel,dot(slope,tap*pixel)));
      tap=vec2(-tap.y,tap.x);
   }
   return .25*visible;
 }
 vec3 surroundings(vec3 r){
   vec2 p=vec2(atan(r.x,-r.z)/6.283185,.666667-clamp(r.y,-.09,.16)*2.716);
   vec3 lake=textureLod(skyMap,p,.85).rgb;
   vec3 sky=mix(vec3(.79,.865,.91),vec3(.25,.52,.72),smoothstep(.06,.6,r.y));
   vec3 water=mix(vec3(.22,.345,.41),vec3(.053,.119,.16),smoothstep(.04,.6,-r.y));
   return mix(mix(lake,water,smoothstep(.007,.076,-r.y)),sky,smoothstep(.046,.173,r.y));
 }
 // Moving reflected light beneath the sheer. Keep the clearcoat
 // highlight independent of the underlying paint and hull graphics.
 vec3 lakeLight(vec3 r,float h){
   vec2 p=vec2(local.x+.51*local.z,h);
   vec2 chop=texture2D(ripples,p*vec2(.132,.34)+vec2(clock*.036,-clock*.073)).rg-.5;
   float focus=sin(18.*h+2.9*p.x+chop.x*8.+clock*1.51+sin(p.x*8.-clock));
   float flash=pow(max(0.,focus),4.)*(.53+chop.y);
   return vec3(.09,.16,.205)*(.36+flash)*exp(-2.04*h)
         +vec3(.088,.118,.13)*exp(-36.*abs(r.y-.084+.018*chop.x));
 }
 #endif
 varying vec3 paint;
 varying vec3 n;
 varying vec3 world;
 varying vec2 st;
 #ifdef HUNTER
 ${yachtFinish}
 #endif
 void main(){
   float h=(world.y-seaLevel)*(1.-2.*reflected);
   #ifdef VESSEL
   // Small ripples behind the raised bow curl in both passes.
   float chatter=sin(7.3*local.x+clock*4.7+sin(3.*local.x+clock))+.47*sin(21.*local.x-clock*3.6);
   float bowWave=smoothstep(2.6,4.6,local.x);
   h-=.012*chatter+bowWave*(.029+.016*chatter);
   #endif
   if(h<0.)discard;
   vec3 v=normalize(cameraPosition-world);
   vec3 N=normalize(n);
   if(dot(N,v)<0.)N=-N;
   N.y*=1.-2.*reflected;
   v.y*=1.-2.*reflected;
   vec3 sun=normalize(vec3(.26,.63,.84));
   float light=max(0.,dot(sun,N));
   vec3 tint=mix(vec3(.46,.53,.59),vec3(.81,.88,.95),N.y*.5+.5)+light*vec3(.4,.37,.29);
   vec3 col=paint;
   if(st.x>=0.&&st.x<1.5){
     vec4 decal=texture2D(lettering,st);
     col=mix(col,decal.rgb,decal.a);
   }
   float glint=pow(max(0.,dot(N,normalize(sun+v))),35.);
   #ifdef VESSEL
   float ao=shade();
   vec3 r=reflect(-v,N);
   float rim=pow(1.-clamp(dot(v,N),0.,1.),3.);
   float polish=pow(max(0.,dot(N,normalize(sun+v))),195.)*ao;
   #ifdef HUNTER
   if(abs(st.x+14.)<.25)glint=0.; // Matte leather on the wheel.
   if(st.x< -7.5&&st.x> -10.){
     vec2 uv=vec2(st.y,-8.-st.x);
     vec4 skull=texture2D(nameplate,vec2(.558+.357*uv.x,.344-.32*uv.y));
     col=(col*(1.-skull.a)+skull.rgb)*(.85+.14*sin(7.*uv.x-clock*6.));
   }else
   #endif
   if(st.x< -5.5&&st.x> -10.){
     vec2 uv=vec2(st.y,-6.-st.x);
     float stripe=sin(uv.y*13.*3.14159);
     float width=13.*fwidth(uv.y);
     float edge=max(.04,width*1.57);
     float red=mix(smoothstep(-edge,edge,stripe),.5,smoothstep(.84,2.,width));
     col=mix(vec3(1.),vec3(.77,.09,.14),red);
     if(uv.x<.4&&uv.y<7./13.){
        vec2 star=uv*vec2(15.,16.7143);
        float row=mod(floor(star.y),2.);
        star.x+=.5*row;
        float dotMask=(1.-smoothstep(.09,.215,length(fract(star)-.5)))*step(.25,star.x)*step(star.x,5.75+row*.5);
        col=mix(vec3(.05,.13,.28),vec3(.92),mix(dotMask,.07,smoothstep(.22,.79,width)));
     }
     col*=.86+.25*N.y+.12*sin(7.*uv.x-clock*6.);
   #ifdef HUNTER
   }else if(st.x>3.5&&st.x<5.){
     vec2 uv=st-vec2(4.,0.);
     // The starboard wordmark mirrors the horizontal mapping around
     // the portlight. Differentiate the original UVs so this cut never
     // samples the whole atlas at the edge of the lettering.
     vec2 dx=dFdx(uv),dy=dFdy(uv);
     if(local.z>0.&&uv.x<.409&&uv.y>.516){
       uv.x=.559+.25*local.x;
       dx.x=-dx.x;dy.x=-dy.x;
       if(uv.x>.407)uv.x=0.;
     }
     vec4 art=textureGrad(nameplate,uv,.77*dx,.77*dy);
     float run=clock*.97+local.x;
     float shimmer=.5+.5*sin(4.*run+2.8*r.y+sin(7.*local.x-clock));
     vec3 ray=r;ray.y+=.011*sin(3.*local.x+clock+shimmer)+.006*sin(5.*h+4.5*local.x);
     col=mix(paint*vec3(.65,.72,.86),surroundings(ray),.145+.51*rim+.097*max(-r.y,0.));
     col+=vec3(.028,.048,.085)*smoothstep(.86,1.32,local.y);
     col+=vec3(.04,.07,.11)*exp(-6.*abs(h-.21-.151*shimmer))*(.28+.76*shimmer);
     col=col*(1.-art.a)+art.rgb*(.83+.09*light+.08*ao)+.17*glint+polish+lakeLight(ray,h);
   }else if(st.x>=5.){
     vec4 label=texture2D(nameplate,st-vec2(5.,0.));
     if(label.a<.12)discard;
     col=label.rgb*tint/label.a;
   #else
   }else if(st.x>3.5){
     vec4 title=texture2D(nameplate,st-vec2(4.,0.));
     if(title.a<.12)discard;
     col=title.rgb*tint;
   #endif
   }else if(st.x>1.5){
     // Backlit canvas with panel seams, reef patches and draft stripes.
     vec4 print=texture2D(sailcloth,st-vec2(2.,0.));
     col=mix(col,print.rgb,print.a);
     // Let a few creases fan out from the two lower corners, fading
     // into the smooth belly of the sail. Printed seams live in the atlas.
     float luff=st.x<2.5?st.x-2.:3.-st.x;
     float corner=max(.0,min(luff,.5*(1.-st.y)-luff));
     float angle=atan(st.y+.01,corner+.013);
     float tension=sin(27.*angle+.48*sin(12.*angle+clock*1.26));
     col*=vec3(.91,.936,.955)*(.73+.23*abs(dot(N,sun))+.131*N.y+.114*ao);
     col*=1.+.051*tension*exp(-10.*length(vec2(corner,st.y)))*(1.-smoothstep(.014,.087,fwidth(angle)));
     #ifdef HUNTER
     // Shape the pale fabric with a cooler luff, warm transmitted light
     // on the belly and fine tension folds running out of each corner.
     float span=max(.002,1.-(st.y-.002)/.996);
     float chord=clamp((st.x<2.5?(st.x-2.002)/.496:(2.994-st.x)/.491)/span,0.,1.);
     float belly=sin(3.14159*chord);
     float edgeDist=min(chord,1.-chord)*span;
     float fold=70.*atan(st.y+.014,edgeDist*.47+.018)+.8*sin(12.*st.y+clock*.83);
     float relief=sin(fold)*(1.-smoothstep(.4,2.,fwidth(fold)));
     float fullness=abs(dot(N,sun));
     col*=mix(vec3(.81,.873,.927),vec3(.991,.971,.935),smoothstep(.12,.92,fullness));
     col*=.925+.065*belly+.048*ao-.102*exp(-17.*chord);
     col*=1.+.075*relief*exp(-6.2*length(vec2(edgeDist,st.y)));
     #endif
   }else if(abs(st.x+2.)<.2){
     float lens=sin(4.86*local.x+2.16*local.z+.68*local.y);
     r.y+=.012*lens+.042*(local.y-2.51);
     vec3 reflection=surroundings(r)*vec3(.73,.9,1.);
     col=mix(col*vec3(.23,.39,.51),reflection,.48+rim*.47);
     col+=.21*glint+polish+.065*smoothstep(2.08,3.12,local.y);
   }else if(abs(st.x+3.)<.2){
     col=surroundings(r)*.87+vec3(.135+.24*glint+1.41*polish);
     col+=.28*exp(-19.*abs(r.y-.19));
   }else{
     #ifndef HUNTER
     if(abs(st.x+5.)<.2)col*=.94+.06*sin(local.z*142.+9.*sin(local.x*2.)+351.*local.y);
     #endif
     col=col*tint+glint*.109*ao;
     if(abs(st.x+4.)<.2){
       col=mix(col,surroundings(r),.094+.44*rim+.15*max(0.,-r.y));
       // Broken up-light on the curved sides from the moving lake.
       float d=sin(4.*local.x-.78*clock)+.45*sin(11.*local.x+clock);
       col+=lakeLight(r,h)+.68*polish;
       col+=vec3(.034,.059,.076)*exp(-4.*abs(h-.45-.08*d))*(1.+.49*d);
     }
     col*=mix(vec3(.709,.776,.84),vec3(1.),ao);
   }
   col*=.93+.07*ao;
   col+=vec3(.073,.074,.062)*paint*(1.-light);
   #ifdef HUNTER
   col=finishYacht(col,N,r,rim,ao,polish);
   col*=.928+.072*ao;
   col=min(col,vec3(.87))+.13*(1.-exp(-max(col-.87,vec3(0.))*7.69));
   #endif
   #else
   col=col*tint+glint*.23;
   #endif
   col*=.74+.26*smoothstep(0.,.49,h);
   #ifdef VESSEL
   col=mix(col,vec3(.39,.54,.58),(.17+.22*bowWave)*(1.-smoothstep(0.,.047,h)));
   #endif
   float mist=smoothstep(20.,1600.,length(cameraPosition-world));
   col=mix(col,vec3(.66,.75,.81),.28*mist);
   #ifdef HUNTER
   if(darkness>.5)col=yachtAtNight(col);
   #else
   col*=1.-darkness*.89;
   #endif
   #ifdef PANES
   gl_FragColor=vec4(col,fade*(.48+.46*rim));
   #else
   gl_FragColor=vec4(col,fade);
   #endif
 }`;
function markings(){
  const c=document.createElement('canvas');
  c.width=1024;c.height=128;
  const g=c.getContext('2d');
  g.fillStyle='#10283c';g.textAlign='center';g.textBaseline='middle';
  g.font='italic 900 115px Arial, sans-serif';
  g.fillText('KENMORE AIR',512,68,1000);
  const map=new T.CanvasTexture(c);map.anisotropy=4;return map;
}
export function marineBatch(){
   const p=[],c=[],n=[],uv=[];
   const color=new T.Color(),v=new T.Vector3(),w=new T.Vector3(),q=new T.Quaternion();
   function add(pt,tint,normal,u=-1,v=-1){
     if(u===-1&&tint>0xffffff)u=-Math.floor(tint/0x1000000);
     color.setHex(tint&0xffffff,T.LinearSRGBColorSpace);
     p.push(...pt);c.push(color.r,color.g,color.b);n.push(...normal);uv.push(u,v);
   }
   function tri(a,b,d,tint,st){
     const origin=new T.Vector3(...a);
     const normal=v.fromArray(b).sub(origin).cross(w.fromArray(d).sub(origin)).normalize().toArray();
     for(const [i,pos] of [a,b,d].entries())add(pos,tint,normal,...(st?.[i]||[]));
   }
   function quad(a,b,d,e,tint,label=false){
     tri(a,b,d,tint,label?[[0,0],[1,0],[1,1]]:null);
     tri(a,d,e,tint,label?[[0,0],[1,1],[0,1]]:null);
   }
   function solid(g,tint){
     const {position,normal}=g.attributes;
     const indices=g.index?.array;
     for(let j=0;j<(indices?.length??position.count);j++){
       const i=indices?indices[j]:j;
       add(v.fromBufferAttribute(position,i).toArray(),tint,w.fromBufferAttribute(normal,i).toArray());
     }
     g.dispose();
   }
   function ball(x,y,z,a,b,d,tint){
     solid(new T.SphereGeometry(1,14,9).scale(a,b,d).translate(x,y,z),tint);
   }
   function box(x,y,z,a,b,d,tint){
     solid(new T.BoxGeometry(a,b,d).translate(x,y,z),tint);
   }
   function rod(a,b,r,tint,top=r,sides=7){
     const axis=v.fromArray(b).sub(w.fromArray(a)),len=axis.length();
     q.setFromUnitVectors(up,axis.normalize());
     solid(new T.CylinderGeometry(top,r,len,sides).applyQuaternion(q)
       .translate(...w.fromArray(a).lerp(v.fromArray(b),.5).toArray()),tint);
   }
   // A continuous tube for lines and small bent fittings. Carry a radial
   // axis around the bend rather than capping each short segment.
   function tube(path,steps,r,tint,sides=5){
     const pts=Array.from({length:steps+1},(_,i)=>new T.Vector3(...path(i/steps)));
     const along=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
     let prev;
     for(let i=0;i<=steps;i++){
       along.subVectors(pts[Math.min(i+1,steps)],pts[Math.max(i-1,0)]).normalize();
       if(!i)a.set(0,Math.abs(along.y)<.94?1:0,Math.abs(along.y)<.94?0:1);
       b.crossVectors(along,a).normalize();a.crossVectors(b,along);
       const next=[];
       for(let j=0;j<sides;j++){
         const angle=j*Math.PI*2/sides;
         const norm=v.copy(a).multiplyScalar(Math.cos(angle)).addScaledVector(b,Math.sin(angle));
         next.push([w.copy(pts[i]).addScaledVector(norm,r).toArray(),tint,norm.toArray()]);
       }
       if(prev)for(let j=0;j<sides;j++){
         const k=(j+1)%sides;
         for(const vert of [prev[j],prev[k],next[k],prev[j],next[k],next[j]])add(...vert);
       }
       prev=next;
     }
   }
   // Swept cross sections, with independent colour bands for the chine,
   // boot stripe, topsides, deck, etc.
   function loft(rings,colors){
     for(let i=1;i<rings.length;i++){
       const a=rings[i-1],b=rings[i];
       for(let j=0;j<a.length;j++){
         const k=(j+1)%a.length;
         quad(a[j],a[k],b[k],b[j],colors[j%colors.length]);
       }
     }
     for(const ring of [rings[0],rings.at(-1)])
       for(let i=1;i<ring.length-1;i++)tri(ring[0],ring[i],ring[i+1],colors[0]);
   }
   // Parametric hull and cloth patches. Share a tangent plane at each
   // station so specular highlights flow across the curved surface.
   function skin(point,cols,rows,tint,tex){
     const values=[];
     for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
       const u=i/cols,v=j/rows;
       const axis=(du,dv)=>new T.Vector3(...point(Math.min(1,u+du),Math.min(1,v+dv)))
         .sub(new T.Vector3(...point(Math.max(0,u-du),Math.max(0,v-dv))));
       const normal=axis(.002,0).cross(axis(0,.002)).normalize();
       values.push([point(u,v),tint,normal.toArray(),...(tex?tex(u,v):[])]);
     }
     for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
       const a=j*(cols+1)+i,b=a+cols+1;
       for(const k of [a,a+1,b+1,a,b+1,b])add(...values[k]);
     }
   }
   function geometry(){
     const g=new T.BufferGeometry();
     for(const [name,data,d] of [['position',p,3],['normal',n,3],['color',c,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,d));
     return g;
   }
   return {tri,quad,ball,box,solid,rod,tube,loft,skin,geometry,get count(){return p.length/3}};
}
// The first view through the house windows is cached before the lake pass.
// Both passes must read the same lighting state on that frame.
export function builder(seaLevel,darkness){
 const shared={seaLevel:{value:seaLevel},darkness,reflected:{value:0},lettering:{value:markings()}};
 function batch(){
   const b=marineBatch();
   b.finish=()=>{
     const material=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:{...shared,fade:{value:1}},
       vertexColors:true,side:T.DoubleSide,transparent:true,forceSinglePass:true});
     return new T.Mesh(b.geometry(),material);
   };
   return b;
 }
 return {batch,shared};
}

// A radial-engine DHC-2 on floats, in Kenmore Air yellow and white.
export function beaver(batch){
 const {quad,tri,ball,rod,box,loft,finish}=batch();
 const rings=[[-5.45,2.89,.09,.10],[-4.65,2.83,.19,.23],[-2.6,2.6,.44,.46],[-1.51,2.47,.66,.67],
   [-1.06,2.45,.73,.74],[.97,2.45,.74,.76],[1.37,2.43,.70,.71],[1.94,2.34,.60,.59],[2.24,2.38,.55,.56]];
 loft(rings.map(([x,y,a,b])=>Array.from({length:24},(_,i)=>{
   const phi=i*Math.PI/12;
   return [x,y+a*Math.sign(Math.cos(phi))*Math.pow(Math.abs(Math.cos(phi)),.73),
     b*Math.sign(Math.sin(phi))*Math.pow(Math.abs(Math.sin(phi)),.67)];
 })),Array.from({length:24},(_,i)=>i<5||i>=19?gold:i>=9&&i<=14?0xdce2df:white));
 // The circular Pratt & Whitney cowling, exhaust and prop hub.
 for(const [x,end,r,col] of [[2.17,2.30,.597,ink],[2.26,3.22,.628,gold],[3.2,3.27,.598,0xffc537],[3.27,3.29,.512,ink],[3.29,3.51,.185,steel]])
   rod([x,2.4,0],[end,2.4,0],r,col,r,32);
 ball(3.53,2.4,0,.27,.16,.16,steel);
 rod([2.31,1.92,0],[2.16,1.63,-.37],.09,ink);
 for(const s of [-1,1]){
   // Lifting surfaces. Taper the chord and thickness at the rounded tips.
   const wing=[[0,1,0],[5.78,1,.18],[6.93,.92,.216],[7.22,.78,.21],[7.33,.53,.184]];
   loft(wing.map(([z,k,rise])=>[[1.15,0],[1.03,.10],[.53,.157],[-.66,.091],[-1.06,0],[-.16,-.07],[.98,-.092]]
       .map(([x,y])=>[.29+x*k,3.19+rise+y*k,s*z])),[gold,gold,gold,gold,0xd99711,gold,gold]);
   rod([1.02,1.94,.58*s],[.74,3.23,4.32*s],.052,white);
   rod([.86,2.73,2.94*s],[.34,3.23,2.94*s],.026,steel);
   rod([-.41,3.23,2.94*s],[.86,2.73,2.94*s],.019,steel);
   rod([-.36,3.35,5.52*s],[-.3,3.36,6.91*s],.022,ink);
   ball(.52,3.38,7.315*s,.079,.047,.06,s<0?0xf1392e:0x26bb87);
   quad([-5.53,2.94,0],[-4.15,2.94,0],[-4.44,3.02,s*2.41],[-5.37,3.02,s*2.45],gold);
   rod([-4.15,2.95,0],[-4.44,3.02,s*2.41],.064,gold,.026);
   rod([-5.45,2.96,0],[-5.36,3.02,s*2.41],.038,gold,.024);
   const point=(x,y,z)=>[x,y,z*s];
   // Glazing, window posts, doors and the separate anti-glare panel.
   quad(point(1.24,3.106,0),point(1.24,3.106,.601),point(1.866,2.60,.52),point(1.91,2.61,0),glazing);
   rod(point(1.24,3.106,0),point(1.93,2.61,0),.023,white);
   quad(point(1.9,2.61,0),point(1.855,2.6,.50),point(2.42,2.96,.32),point(2.42,3,0),ink);
   for(const [back,front,z] of [[-1.42,-.91,.688],[-.84,-.28,.77],[-.22,.37,.78],[.46,1.19,.77]]){
     const edge=front>1?1.66:front;
     quad(point(back,2.54,z),point(edge,2.54,edge>1.5?.677:z),point(front,3.063,z-.096),point(back,3.063,z-.096),ink);
     quad(point(back+.035,2.67,z+.004),point(edge-.034,2.67,edge>1.5?.69:z+.004),
          point(front-.034,3.036,z-.075),point(back+.035,3.036,z-.075),glazing);
     rod(point(back,2.5,z),point(back,2.08,z-.033),.009,steel);
   }
   quad(point(-4.98,2.8,.195),point(-1.12,2.38,.755),point(-1.12,2.5,.756),point(-4.98,2.85,.195),blue);
   quad(point(-4.98,2.74,.18),point(-1.12,2.27,.74),point(-1.12,2.33,.753),point(-4.98,2.786,.18),gold);
   quad(point(-1.12,2.398,.779),point(1.83,2.398,.71),point(1.83,2.51,.71),point(-1.12,2.51,.779),blue);
   quad(point(.055-1.14*s,2.046,.771),point(.055+1.14*s,2.046,.771),
        point(.055+1.14*s,2.367,.778),point(.055-1.14*s,2.367,.778),white,true);
   const z=s*1.18;
   // Paired EDO-style floats. A distinct step underneath each pontoon.
   loft([[-3.18,.38,.068,.21],[-2.65,.41,.183,.02],[-.34,.49,.303,-.06],
      [-.32,.49,.303,-.22],[1.67,.49,.307,-.11],[2.91,.54,.242,.07],[3.58,.65,.106,.45],[3.69,.65,.01,.606]]
     .map(([x,y,r,b])=>[[x,b,z],[x,y-.22,z-r],[x,y-.14,z-r],[x,y-.1,z-r],[x,y,z-r*.78],
       [x,y,z+r*.78],[x,y-.1,z+r],[x,y-.14,z+r],[x,y-.22,z+r]]),
       [0x8c9eaa,steel,blue,white,0xd4dadd,white,blue,steel,0x8c9eaa]);
   for(const [a,b] of [[-1.16,-1.9],[1.16,1.58],[.79,-1.88]])
     rod([a,1.91,.43*s],[b,.45,z],.056,steel);
   rod([1.53,.43,z],[-1.12,1.86,.43*s],.015,ink);
   rod([-3.05,.61,z],[-3.10,.01,z],.038,ink);
   box(-3.18,.145,z,.21,.3,.046,steel);
   for(let i=0;i<3;i++)rod([.92,.67+i*.31,z-s*i*.164],[.38,.67+i*.31,z-s*i*.164],.029,steel);
   // Broad fin with the swept leading edge and contrasting cheatline.
   const fin=(x,y,z=.069)=>point(x,y,z);
   quad(fin(-5.52,2.91),fin(-3.54,2.91),fin(-4.96,4.54),fin(-5.62,4.54),gold);
   tri(fin(-5.52,2.91),fin(-5.62,4.54),fin(-5.79,3.76),gold);
   quad(fin(-5.66,3.32,.073),fin(-4.14,3.57,.073),fin(-4.29,3.74,.073),fin(-5.71,3.48,.073),blue);
   rod(fin(-5.21,3.02),fin(-5.38,4.52),.014,0xc78a16);
 }
 for(const x of [1.57,-1.88])rod([x,.419,-1.18],[x,.419,1.18],.062,steel);
 rod([-3.54,2.91,0],[-4.96,4.54,0],.069,gold);
 rod([-4.96,4.54,0],[-5.62,4.54,0],.068,gold);
 ball(-5.55,4.64,0,.061,.071,.061,red);
 rod([-.85,3.31,0],[-1.03,3.68,0],.018,ink);
 const group=new T.Group(),body=finish();
 group.add(body);
 // The prop turns about its shaft inside a translucent swept disc.
 const blades=batch();
 for(let j=0;j<3;j++){
   const a=j*Math.PI*2/3,b=(r,w)=>[0,r*Math.cos(a)-w*Math.sin(a),r*Math.sin(a)+w*Math.cos(a)];
   blades.quad(b(.1,-.047),b(1.21,-.11),b(1.21,.032),b(.1,.047),ink);
   blades.quad(b(1.21,-.11),b(1.293,-.094),b(1.293,.016),b(1.21,.032),gold);
 }
 const prop=blades.finish();
 prop.position.set(3.52,2.4,0);prop.material.depthWrite=false;prop.renderOrder=2;
 const disc=new T.Mesh(new T.CircleGeometry(1.29,48),new T.MeshBasicMaterial({color:0x6b8291,side:T.DoubleSide,transparent:true,depthWrite:false}));
 disc.rotation.y=Math.PI*.5;disc.position.copy(prop.position);disc.renderOrder=1;
 group.add(prop,disc);
 return {group,body,prop,disc};
}

export function marker(batch){
 const {rod,finish}=batch();
 // A white spar with orange bands and a compact lantern above the cap.
 for(const [bottom,top,r,col,r2] of [[-.18,.24,.4,white,.4],[.24,.35,.4,white,.23],[.35,.49,.23,0xff6015],
     [.49,1.11,.23,white],[1.11,1.26,.23,0xff6015],[1.26,1.32,.23,white,.15],
     [1.32,1.39,.154,ink],[1.39,1.58,.11,cream],[1.58,1.62,.12,steel]]){
    rod([0,bottom,0],[0,top,0],r,col,r2,16);
 }
 return finish();
}
