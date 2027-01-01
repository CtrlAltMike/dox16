import * as T from 'three';

// Centres, in-plane tilts and viewing direction of the two oval ornaments
// in the house frame. The tree and the viewer ride the same float.
const left=new T.Vector3(-7.8748,1.0986,.1706);
const right=new T.Vector3(-8.0337,1.1038,.0149);
const center=left.clone().lerp(right,.5);
const front=new T.Vector3(.693,0,-.721).normalize();
const across=new T.Vector3(front.z,0,-front.x);

// Shallow shells sitting just inside the pearl rims. The top lid travels
// farther than the bottom one, meeting it along a slightly curved crease.
function eyelids(isNight){
  const lids=new T.Group();
  const closure={value:0};
  const dome=new T.SphereGeometry(1,48,24,0,Math.PI);
  const material=new T.ShaderMaterial({
    uniforms:{closure,isNight},
    vertexShader:`
      varying vec3 n;
      varying vec2 xy;
      void main(){
        vec3 offset=mat3(modelMatrix)*position;
        xy=vec2(dot(offset,vec3(-.721,0.,-.693)),offset.y);
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform float closure,isNight;
      varying vec3 n;
      varying vec2 xy;
      void main(){
        float crease=-.008+1.2*xy.x*xy.x;
        float gap=1.-closure;
        float edge=max(xy.y-crease-.098*gap,crease-xy.y-.086*gap);
        if(edge<0.)discard;
        vec3 normal=normalize(n);
        float light=.68+.32*dot(normal,normalize(vec3(-.4,.8,.46)));
        vec3 fir=mix(vec3(.23,.34,.26),vec3(.19,.23,.14),isNight);
        vec3 color=fir*light+.09*pow(max(0.,normal.z),8.);
        color*=.28+.72*smoothstep(.0005,.005,edge);
        gl_FragColor=vec4(color,1.);
      }`
  });
  for(const [origin,tilt] of [[left,.493],[right,-.571]]){
    const lid=new T.Mesh(dome,material);
    lid.position.copy(origin).addScaledVector(front,.012);
    lid.scale.set(.093,.075,.036);
    lid.rotation.set(0,Math.atan2(front.x,front.z),tilt,'YXZ');
    lids.add(lid);
  }
  lids.visible=false;
  return {lids,closure};
}

export function treeEyes(meshes,isNight){
  const {lids,closure}=eyelids(isNight);
  const moving=[];
  const point=new T.Vector3();
  for(const mesh of meshes){
    if(mesh.name!=='Fir | Googly eyes')continue;
    const id=mesh.material.uniforms.id.value;
    if(id===155)mesh.add(lids);
    if(id!==167&&id!==166)continue;
    const p=mesh.geometry.attributes.position;
    const vertices=[];
    for(let i=0;i<p.count;i++){
      // The glints on the black discs stand proud of the stationary rim glints.
      if(id===166&&point.fromBufferAttribute(p,i).sub(center).dot(front)<.023)continue;
      vertices.push(i);
    }
    p.setUsage(T.DynamicDrawUsage);
    mesh.geometry.boundingSphere.radius+=.055;
    moving.push({p,vertices,rest:p.array.slice()});
  }
  const gaze=new T.Vector3(),target=new T.Vector3();
  const clip=new T.Matrix4(),frustum=new T.Frustum(),bounds=new T.Sphere(center,.22);
  let awake=false,watching=false,untilBlink=0;
  function wake(){
    if(awake)return;
    awake=true;
    untilBlink=3+Math.random()*3;
  }
  function move(){
    for(const {p,vertices,rest} of moving){
      for(const i of vertices)p.setXYZ(i,rest[i*3]+gaze.x,rest[i*3+1]+gaze.y,rest[i*3+2]+gaze.z);
      p.needsUpdate=true;
    }
  }
  function look(view,reduced){
    if(!awake)return;
    const direction=point.subVectors(view.position,center).normalize();
    // Use the actual visitor, never the mirror or shadow cameras. The
    // original pupils hang 21 mm below the centres while asleep.
    const x=Math.tanh(1.8*direction.dot(across)),y=Math.tanh(2.4*direction.y);
    const limit=Math.max(1,Math.hypot(x,y));
    target.copy(across).multiplyScalar(.028*x/limit-.0019);
    target.y=.0208+.018*y/limit;
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse));
    watching=!reduced&&direction.dot(front)>0&&frustum.intersectsSphere(bounds);
    if(!watching){
      if(!gaze.equals(target)){gaze.copy(target);move();}
      lids.visible=false;
      if(untilBlink<=0)untilBlink=5+Math.random()*7;
    }
  }
  // Only invalidate the cached room while the eyes are actually moving.
  function update(dt){
    if(!watching)return false;
    let changed=false;
    if(!gaze.equals(target)){
      gaze.lerp(target,1-Math.exp(-dt*9));
      if(gaze.distanceToSquared(target)<1e-8)gaze.copy(target);
      move();
      changed=true;
    }
    untilBlink-=dt;
    if(untilBlink>0)return changed;
    const t=-untilBlink;
    closure.value=T.MathUtils.smoothstep(t,0,.09)*(1-T.MathUtils.smoothstep(t,.14,.29));
    lids.visible=closure.value>0;
    if(t>=.29)untilBlink=5+Math.random()*7;
    return true;
  }
  return {wake,look,update};
}
