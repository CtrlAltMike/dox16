import * as T from 'three';

// Local metres at the Needle: x along the image, y above lake level,
// z towards Eastlake. Time zero is the first frame of January 1.
const white=[.83,.91,1],ice=[.28,.64,1],mint=[.14,1,.7],gold=[1,.54,.15],
      pearl=[1,.86,.59],rose=[1,.11,.27],violet=[.64,.29,1];
const roof=35.4+551*.3048,rim=35.4+520*.3048,lower=35.4+112*.3048;
const gravity=9.81,wind=4.6;
const clamp=x=>Math.max(0,Math.min(x,1));

// Exact trajectory under gravity and linear drag relative to the breeze.
// Secondary breaks start at the actual end of the rising comet.
function position(out,p,t){
   const a=-Math.expm1(-p.drag*t)/p.drag;
   out.x=p.x+p.vx*a+wind*(t-a);
   out.y=p.y+p.vy*a+gravity*(a-t)/p.drag;
   out.z=p.z+p.vz*a;
   return out;
}

export function choreography(){
   let state=161231;
   const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
   const range=(a,b)=>a+(b-a)*random();
   const sparks=[],clouds=[],reports=[];
   const star=(start,origin,vx,vy,vz,drag,life,color,size,tail)=>{
      const {x,y,z}=origin;
      const p={start,x,y,z,vx,vy,vz,drag,life,color,size,tail,seed:random()*100};
      sparks.push(p);return p;
   };
   function cloud(start,p,color,width,life,light){
      clouds.push({start,x:p.x,y:p.y,z:p.z,color,width,life,light,seed:random()*20});
   }
   function flash(time,at,color,radius){
      // Quick ignition flare and a slower pool of light in the smoke.
      star(time,at,0,0,0,1,.22,color,radius,0);
      cloud(time,at,color,radius*2.1,1.6,.31);
   }
   function burst(time,at,color,r,willow){
      reports.push({time,...at,kind:'burst',size:r});
      flash(time,at,color,r*.64);
      cloud(time,at,color,r*1.85,7.4,.16);
      const count=Math.round(r*(willow?2.8:3.8));
      for(let i=0;i<count;i++){
         const theta=range(0,Math.PI*2),h=range(-1,1);
         const v=r*range(.82,1.65),side=v*Math.sqrt(1-h*h);
         const c=random()<.16?pearl:color;
         star(time+random()*.055,at,side*Math.cos(theta),v*h,side*Math.sin(theta),
            range(.74,1.12),willow?range(2.2,3.85):range(.84,1.85),c,
            range(.82,1.76),willow?range(.36,.86):range(.06,.24));
      }
   }
   function shoot(t,origin,vx,vy,vz,life,color,breakSize=0,willow=false){
      reports.push({time:t,...origin,kind:'launch',size:Math.hypot(vx,vy,vz)});
      const p=star(t,origin,vx,vy,vz,.32,life,color,2.9,.64);
      const point={};
      // Shed incandescent fragments along the wake. They slow much
      // faster than the head, then fall away from the launch path.
      for(let i=0;i<52;i++){
         const a=life*i/52;
         position(point,p,a);
         const f=range(.025,.125);
         star(t+a,point,vx*f+range(-2.6,2.6),vy*f+range(-2,2),vz*f,1.5,
            range(.28,1.26),random()<.56?color:pearl,range(.49,1.26),.05);
         if(i%6===0)cloud(t+a,point,color,range(9,19),range(4.5,7),.185);
      }
      if(breakSize)burst(t+life,position(point,p,life),color,breakSize,willow);
   }
   // Fans leave the roof, the gallery rim, and the lower platform.
   // Stagger opposing pairs so the light travels around the structure.
   function fan(time,height,n,spread,speed,life,color,step=0){
      const base=height===roof?4:height===rim?17:10;
      for(let i=-n;i<=n;i++){
         if(!i&&height!==roof)continue;
         const f=i/n,angle=spread*f+range(-.028,.028);
         const v=speed*range(.91,1.08),t=time+Math.abs(i)*step;
         const origin={x:height===roof?base*f:Math.sign(f)*base,y:height,z:range(-4,5)};
         if(Math.abs(i)===1)flash(time,origin,color,13);
         shoot(t,origin,Math.sin(angle)*v,Math.cos(angle)*v,range(-28,28),life*range(.89,1.12),color);
      }
   }
   function crown(t,colors,spread,r,willow=false){
      const n=colors.length;
      flash(t,{x:0,y:roof,z:0},colors[0],17);
      for(let i=0;i<n;i++){
         const f=n===1?0:2*i/(n-1)-1;
         shoot(t+Math.abs(f)*.23,{x:4*f,y:roof,z:0},f*spread,
            range(73,88)-24*f*f,range(-22,22),range(1.21,1.55),colors[i],r*range(.86,1.12),willow);
      }
   }
   function sides(t,c){
      for(const side of [-1,1]){
         for(let k=0;k<4;k++){
            const y=lower+k*23;
            const origin={x:side*(10-k*1.55),y,z:3};
            const time=t+k*.14;
            flash(time,origin,c,10);
            shoot(time,origin,side*range(34,48),57-k*6,range(-9,12),1.17,c);
            shoot(time+.06,origin,side*range(20,32),70-k*6,10,1.36,white);
         }
      }
   }
   function waterfall(t){
      reports.push({time:t,x:0,y:rim,z:0,kind:'curtain'});
      // Gold curtains curl away from the gallery and fall past its edge.
      for(let i=0;i<136;i++){
         const a=range(0,Math.PI*2),s=Math.sin(a),c=Math.cos(a);
         const speed=range(9,39);
         star(t+range(0,.76),{x:16*s,y:rim,z:16*c},speed*s,range(2,17),
            speed*c,.59,range(2.1,4.3),random()<.32?pearl:gold,range(.75,1.42),.6);
      }
   }

   fan(0,roof,5,1.03,89,1.44,white);
   fan(0,rim,3,1.32,70,1.23,gold);
   sides(0,ice);
   crown(.46,[mint,white,mint],48,28);
   fan(1.85,rim,3,1.32,59,1.28,ice,.1);
   fan(3.35,lower,3,.68,85,1.6,white,.11);
   crown(3.76,[ice,white,violet,white,ice],66,26);
   fan(6.47,rim,4,1.38,86,1.48,rose,.12);
   crown(7.14,[rose,pearl,rose],62,33,true);
   waterfall(8.51);
   sides(10.7,gold);
   fan(11.1,roof,6,1.32,81,1.69,gold,.09);
   crown(12.56,[gold,pearl,gold],69,31,true);
   fan(13.98,roof,4,1.19,54,1.36,pearl,.083);
   for(let k=0;k<5;k++){
      const sign=k%2===0?-1:1;
      shoot(16.36+.48*k,{x:sign*14,y:rim,z:0},sign*(74-12*k),69+k*6,0,1.33,[ice,mint,violet,rose,white][k],24);
   }
   fan(18.9,lower,4,.89,76,1.6,mint,.09);
   crown(20.22,[mint,ice,white,ice,mint],73,28);
   sides(22.86,violet);
   crown(23.26,[violet,rose,violet],59,34);
   fan(25.67,rim,4,1.35,80,1.55,gold,.07);
   crown(26.4,[pearl,gold,pearl,gold,pearl],75,29,true);
   waterfall(27.85);
   fan(30.35,lower,4,1.04,93,1.76,ice,.085);
   sides(30.95,rose);
   crown(31.32,[rose,white,rose],64,31);
   crown(32.73,[ice,mint,white,mint,ice],80,26);
   sides(34.2,gold);
   fan(34.65,rim,5,1.45,89,1.65,pearl,.054);
   fan(35.14,roof,6,1.25,100,1.56,white);
   crown(35.54,[gold,pearl,gold,white,gold,pearl,gold],84,37,true);
   sides(36.33,pearl);
   waterfall(36.95);
   const order=(a,b)=>a.start-b.start;
   return {sparks:sparks.sort(order),clouds:clouds.sort(order),reports};
}

// Batch each frame into one draw. The hot cores are sub-metre points,
// with their soft halos reconstructed from the light buffer's mip levels.
export function fireworks(){
   const {sparks,clouds,reports}=choreography();
   const capacity=32768;
   const data=new T.InterleavedBuffer(new Float32Array(8*capacity),8).setUsage(T.DynamicDrawUsage);
   const geometry=new T.BufferGeometry();
   geometry.setAttribute('position',new T.InterleavedBufferAttribute(data,3,0));
   geometry.setAttribute('light',new T.InterleavedBufferAttribute(data,3,3));
   geometry.setAttribute('shape',new T.InterleavedBufferAttribute(data,2,6));
   const material=new T.ShaderMaterial({
      transparent:true,blending:T.AdditiveBlending,depthTest:false,depthWrite:false,
      uniforms:{pixels:{value:1}},
      vertexShader:`
         uniform float pixels;
         attribute vec3 light;
         attribute vec2 shape;
         varying vec3 energy;
         varying float cloud;
         void main(){
            vec4 eye=modelViewMatrix*vec4(position,1.);
            float d=shape.x*pixels/-eye.z;
            gl_PointSize=max(1.65,d);
            energy=light*min(1.,d/1.65);
            cloud=shape.y;
            if(cloud>0.)energy=mix(energy,vec3(dot(energy,vec3(.25,.55,.2))),.55);
            gl_Position=projectionMatrix*eye;
         }`,
      fragmentShader:`
         varying vec3 energy;
         varying float cloud;
         float noise(vec2 p){
            vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
            vec4 a=vec4(0.,1.,117.,118.)+i.x+117.*i.y;
            a=fract(sin(a)*4375.3);
            return mix(mix(a.x,a.y,f.x),mix(a.z,a.w,f.x),f.y);
         }
         void main(){
            vec2 p=gl_PointCoord*2.-1.;
            float d=dot(p,p);
            if(d>1.)discard;
            float w=1.-d;
            if(cloud>0.){
               vec2 q=p*2.4+cloud;
               q+=noise(q+.34);
               w*=.08+.94*noise(q)+.55*noise(2.75*q)+.34*noise(7.7*q);
               w=max(0.,w-.32)*.61;
            }
            gl_FragColor=vec4(energy*w*w,1.);
         }`
   });
   const points=new T.Points(geometry,material);
   points.frustumCulled=false;
   let cursor=0;
   function dot(p,d,color,energy,cloud=0){
      if(energy<.003||cursor>=data.array.length)return;
      const a=data.array;
      a[cursor++]=p.x;a[cursor++]=p.y;a[cursor++]=p.z;
      a[cursor++]=color[0]*energy;a[cursor++]=color[1]*energy;a[cursor++]=color[2]*energy;
      a[cursor++]=d;a[cursor++]=cloud;
   }
   const point={};
   function sample(time,scale,reduce){
      cursor=0;
      material.uniforms.pixels.value=scale;
      for(const p of sparks){
         const age=time-p.start;
         if(age<0)break;
         if(age>=p.life)continue;
         const fade=clamp((1-age/p.life)*2.8);
         if(!p.tail){
            dot(p,p.size*(.7+age*2),p.color,(reduce?.29:1.5)*fade);
            continue;
         }
         const head=p.size>2;
         const flicker=head||reduce?1:.76+.24*Math.sin(age*39+p.seed);
         const power=fade*flicker*(reduce?.72:1);
         dot(position(point,p,age),p.size*1.65,p.color,power*1.22);
         if(head)dot(point,2.35,white,power*1.5);
         // Sample backwards along the actual ballistic curve. Hot comets
         // leave continuous tracks, smaller stars break into fading sparks.
         const length=Math.min(p.tail,age);
         const count=Math.ceil(length*(head?150:32));
         for(let j=1;j<=count;j++){
            const lag=length*j/count,heat=1-lag/p.tail;
            dot(position(point,p,age-lag),p.size*(.55+.44*heat),p.color,power*heat*(head?.83:.51));
         }
      }
      for(const p of clouds){
         const age=time-p.start;
         if(age<0)break;
         if(age>=p.life)continue;
         const u=age/p.life;
         point.x=p.x+age*wind+Math.sin(p.seed+age)*age*.39;
         point.y=p.y+age*2.2;
         point.z=p.z;
         dot(point,p.width*(.48+u*1.72),p.color,p.light*(1-u)**2,p.seed+.1);
      }
      data.clearUpdateRanges();
      data.addUpdateRange(0,cursor);
      data.needsUpdate=cursor>0;
      geometry.setDrawRange(0,cursor/8);
   }
   const end=[sparks,clouds].reduce((last,list)=>
      list.reduce((t,p)=>Math.max(t,p.start+p.life),last),0);
   return {points,sample,reports,end};
}
