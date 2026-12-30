import * as T from 'three';

// One small strip down either shoulder, fitted to the same stations as
// the actual hull. Slice through the rolled hull at lake level, so the
// lee and weather sides meet the water even when a boat heels over.
export function bowWater(station,motor,uniforms){
 const p=[],uv=[],slope=[],index=[];
 const columns=12,rows=128;
 for(const s of [-1,1]){
   const tip=station(1,0,s)[0];
   for(let i=0;i<=rows;i++){
     const u=1-i/rows,point=station(u,.045,s);
     const below=station(u,0,s),above=station(u,.29,s);
     for(let j=0;j<=columns;j++){
       const a=p.length/3,b=a-columns-1;
       p.push(...point);
       slope.push((above[0]-below[0])/.29,(above[2]-below[2])/.29,s);
       uv.push(tip-point[0],j/columns);
       if(i&&j)index.push(b-1,b,a,b-1,a,a-1);
     }
   }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('flare',new T.Float32BufferAttribute(slope,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(index);
 const material=new T.ShaderMaterial({
   uniforms:{...uniforms,drive:{value:motor?1:.59}},transparent:true,
   depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
   vertexShader:`
    attribute vec3 flare;
    uniform sampler2D ripples;
    uniform float drive,seaLevel,reflected,clock;
    varying vec4 crest;
    void main(){
      float d=uv.x,t=uv.y;
      float run=d-clock*drive*3.28;
      vec2 wash=textureLod(ripples,vec2(.19*run,.42*t+flare.z*.18+clock*.024),1.).rg-.5;
      float roll=.56*sin(5.4*run+.6*sin(5.*d))+wash.x*1.74+sin(12.2*run+7.*t)*.31;
      float pulse=smoothstep(-.07,.65,d)*exp(-.34*max(0.,d-1.1));
      float spread=.16+drive*(.62*pulse+.126*d);
      float peak=.32+.034*d+.032*roll+.139*wash.y;
      float lip=exp(-26.*pow(abs(t-peak),2.));
      float height=drive*(.037+.22*pulse)*(.37+.63*lip)*(.91+.19*roll+.32*wash.y)*(1.-smoothstep(.65,1.,t));
      float signY=1.-reflected*2.;
      float dy=height-(modelMatrix*vec4(position,1.)).y*signY+seaLevel*signY;
      vec3 point=position;
      point.xz+=flare.xy*dy;
      point.z+=flare.z*(spread*t-.117+.05*roll*pulse);
      vec4 world=modelMatrix*vec4(point,1.);
      world.y=seaLevel+height*signY;
      crest=vec4(d,t,lip,spread);
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
   fragmentShader:`
    uniform float drive,fade,clock;
    uniform sampler2D ripples;
    varying vec4 crest;
    void main(){
      float d=crest.x,t=crest.y;
      vec2 p=vec2(d-clock*drive*3.28,t*crest.w);
      float f=texture2D(ripples,p*vec2(.61,1.1)).r;
      float speck=texture2D(ripples,p*vec2(2.1,3.7)+vec2(f*.11,clock*.23)).g;
      float froth=smoothstep(.32,.8,f*.47+speck*.53+.217*crest.z-.081*t);
      float alpha=(.12+.81*froth)*smoothstep(-.05,.34,d)*(1.-smoothstep(.46,1.,t));
      alpha*=drive*(1.-smoothstep(2.,10.,d));
      gl_FragColor=vec4(mix(vec3(.19,.35,.41),vec3(.95,.99,1.),froth),fade*alpha);
    }`
 });
 const foam=new T.Mesh(g,material);
 foam.renderOrder=2;
 return foam;
}
