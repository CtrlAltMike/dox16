import * as T from 'three';
import plans from './eastlake.json';

// Keep the hand-modelled row on Fairview. Beyond its backyards the old
// grade was 20%. The terrain tiles climb about 9 m per 100 m inland.
function correction(z){return Math.max(0,-z-110)*.112;}
export function regrade(name,positions,first,count){
  if(!['Eastlake | Waterfront and hillside','Eastlake | Back gardens and canopy'].includes(name))return;
  for(let j=first*3;j<(first+count)*3;j+=3)positions[j+1]-=correction(positions[j+2]);
}

export function hillside(env){
  // One batch for all the mapped houses. Window spacing follows the length
  // of a wall segment. Roof shapes and exterior finishes are estimates.
  const points=[], details=[], faces=[];
  function vertex(p,y,u,v,seed,kind){
    points.push(p.x,y,p.y);
    details.push(u,v,seed,kind);
  }
  function face(a,b,base,top,seed,kind){
    const j=points.length/3,columns=Math.max(1,Math.round(a.distanceTo(b)/2.76));
    const levels=(top-base)/2.93;
    vertex(a,base,0,levels,seed,kind);
    vertex(b,base,columns,levels,seed,kind);
    vertex(b,top,columns,0,seed,kind);
    vertex(a,top,0,0,seed,kind);
    faces.push(j,j+1,j+2,j,j+2,j+3);
  }
  for(const [height,...xy] of plans){
    const ring=[];
    for(let i=0;i<xy.length;i+=2)ring.push(new T.Vector2(xy[i]/10,xy[i+1]/10));
    const bounds=new T.Box2().setFromPoints(ring);
    const {x,y:z}=ring[0];
    const seed=Math.abs(Math.sin(x*177+z*67)*132.8)%1;
    const grade=p=>.835+.201*(-p.y-96.012)-correction(p.y);
    const base=grade(bounds.max), high=grade(bounds.min);
    const rise=height*.1, peak=(base+high)*.5+rise;
    const dim=bounds.getSize(new T.Vector2());
    const pitched=Math.max(dim.x,dim.y)<22&&seed<.63&&rise<12;
    const pitch=pitched?Math.min(2.6,rise*.23,dim.x*.25):0;
    const eaves=peak-pitch;
    for(let i=0;i<ring.length;i++)
      face(ring[i],ring[(i+1)%ring.length],base-1.4,eaves,seed,0);
    const ridge=bounds.getCenter(new T.Vector2());
    if(pitched){
      for(let i=0;i<ring.length;i++){
        const a=ring[i],b=ring[(i+1)%ring.length],j=points.length/3;
        vertex(a,eaves,0,0,seed,1);
        vertex(b,eaves,0,0,seed,1);
        vertex(ridge,peak,0,0,seed,1);
        faces.push(j,j+1,j+2);
      }
    }else{
      const j=points.length/3;
      for(const p of ring)vertex(p,eaves,0,0,seed,1);
      for(const tri of T.ShapeUtils.triangulateShape(ring,[]))faces.push(...tri.map(i=>i+j));
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geometry.setAttribute('detail',new T.Float32BufferAttribute(details,4));
  geometry.setIndex(faces);
  const material=new T.ShaderMaterial({
    uniforms:{sun:env.sun,isNight:env.isNight},side:T.DoubleSide,
    vertexShader:`
      varying vec3 world;
      attribute vec4 detail;
      varying vec4 bay;
      void main(){
        bay=detail;
        world=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec4 bay;
      varying vec3 world;
      uniform vec3 sun;
      uniform float isNight;
      void main(){
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        float seed=bay.z;
        vec2 st=fract(bay.xy);
        float blind=fract(sin(dot(floor(bay.xy),vec2(23.42,73.6))+seed*19.)*408.2);
        vec3 paint=mix(vec3(.61,.53,.39),vec3(.94,.92,.87),seed);
        if(seed<.19)paint=vec3(.59,.33,.215);
        if(seed>.82)paint=vec3(.4,.51,.55);
        float light=.49+.52*max(0.,dot(n,sun));
        vec3 color=light*paint;
        vec3 lit=vec3(0.);
        if(bay.w>.5)color=light*mix(vec3(.17,.18,.2),vec3(.47,.42,.39),seed);
        else if(st.x>.18&&st.x<.82&&st.y>.24&&st.y<.79){
          color=mix(vec3(.09,.14,.16),vec3(.33,.44,.51),blind);
          if(st.x<.22||st.x>.78||st.y>.74||abs(st.x-.5)<.02)color=paint*light;
          else if(blind>.68)lit=vec3(.92,.68,.39)*(.31+.65*seed);
        }else if(st.y<.09)color*=.61;
        color=mix(color,color*vec3(.10,.12,.18)+lit,isNight);
        float haze=smoothstep(45.,450.,length(cameraPosition-world));
        gl_FragColor=vec4(mix(color,vec3(.65,.74,.81)*(1.-.89*isNight),.073+.34*haze),1.);
      }`
  });
  const mesh=new T.Mesh(geometry,material);
  mesh.name='Eastlake | Mapped hillside';
  mesh.userData.group=19;
  return mesh;
}
