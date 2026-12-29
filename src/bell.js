import * as T from 'three';

export function bellView(){
  const eye=new T.Vector3(-5.419,1.49,-3.376);
  const target=new T.Vector3(-5.675,1.492,-3.985);
  const rotation=new T.Matrix4().lookAt(eye,target,new T.Vector3(0,1,0));
  return [eye.toArray(),new T.Quaternion().setFromRotationMatrix(rotation).toArray(),.394];
}

// A single clapper impact. Pairs of slightly split modes beat as the
// casting rings out. Higher partials fade first, leaving the lower hum.
function strikeBuffer(audio){
  const rate=audio.sampleRate;
  const buffer=audio.createBuffer(1,Math.ceil(3.5*rate),rate);
  const samples=buffer.getChannelData(0);
  // Frequency, amplitude, decay time in seconds.
  const modes=[
    [491,.057,.44],[968,.125,.54],[970.1,.057,.46],[1166,.042,.35],
    [1453,.026,.27],[1987,.091,.32],[1991,.046,.29],[2634,.042,.17],
    [3075,.056,.12],[3907,.035,.087],[4876,.021,.057],[6251,.016,.027]
  ];
  for(const [hz,amplitude,life] of modes){
    const step=2*Math.PI*hz/rate,decay=Math.exp(-1/(rate*life));
    const end=Math.min(samples.length,Math.ceil(rate*life*8));
    let gain=amplitude;
    for(let i=0;i<end;i++,gain*=decay)samples[i]+=gain*Math.sin(i*step);
  }
  // Short mechanical knock and quiet early reflections off the galley walls.
  for(let i=0;i<rate*.04;i++){
    const t=i/rate;
    samples[i]+=(.073*Math.sin(2*Math.PI*338*t)+.10*(Math.random()-.5))*Math.exp(-t/.005);
    samples[i]*=Math.min(1,t/.0012);
  }
  for(const [seconds,gain] of [[.011,.14],[.019,-.091],[.032,.073],[.057,.045]]){
    const lag=Math.round(seconds*rate);
    for(let i=samples.length-1;i>=lag;i--)samples[i]+=gain*samples[i-lag];
  }
  for(let i=1;i<rate*.04;i++)samples[samples.length-i]*=i/(rate*.04);
  return buffer;
}

let audio,strike;
const voices=new Set();
export async function chime(){
  // Create and resume only from a real tap, including in the offline file.
  if(!audio||audio.state==='closed'){
    audio=new AudioContext({latencyHint:'interactive'});
    strike=strikeBuffer(audio);
  }
  if(audio.state!=='running')await audio.resume();
  const source=audio.createBufferSource(),level=audio.createGain();
  level.gain.value=.74;
  const now=audio.currentTime;
  // Allow a second tap over the tail, without stacking unlimited voices.
  if(voices.size>=3){
    const oldest=voices.values().next().value;
    oldest.level.gain.setTargetAtTime(0,now,.009);
    oldest.source.stop(now+.06);
    voices.delete(oldest);
  }
  const voice={source,level};
  voices.add(voice);
  source.buffer=strike;
  source.connect(level).connect(audio.destination);
  source.onended=()=>voices.delete(voice);
  source.start(now);
}

export function shipsBell(camera,meshes){
  const parts=meshes.filter(m=>m.name==='Kitchen | Ships bell');
  const blockers=meshes.filter(m=>m.isMesh&&m.userData.group<=10&&!m.material.transparent&&!parts.includes(m));
  const ray=new T.Raycaster();
  const center=new T.Vector3(-5.686044,1.478,-3.98525);
  const screen=new T.Vector3();
  // Both brass meshes include fixed hardware. Isolate the hanging pieces
  // from the hook, screws and wall plate and keep their original poses.
  const moving=parts.map(({geometry,material})=>{
    const {position:p,normal:n}=geometry.attributes;
    const oldBrass=material.uniforms.id.value===89;
    const vertices=[];
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      if(z< -4.04||(!oldBrass&&y>1.534))continue;
      const tongue=oldBrass?y<1.46:y<1.44;
      vertices.push({i,x,y,nx:n.getX(i),ny:n.getY(i),tongue});
    }
    geometry.boundingSphere.radius+=.04;
    p.setUsage(T.DynamicDrawUsage);
    n.setUsage(T.DynamicDrawUsage);
    return {p,n,vertices};
  });

  function hit(e){
    if(camera.position.y>2.75||camera.position.z< -4.11)return false;
    function cast(x,y){
      ray.setFromCamera({x:x*2/innerWidth-1,y:1-y*2/innerHeight},camera);
      const target=ray.intersectObjects(parts,false)[0];
      if(!target)return false;
      ray.far=target.distance-.0005;
      const blocked=ray.intersectObjects(blockers,false).length>0;
      ray.far=Infinity;
      return !blocked;
    }
    if(cast(e.clientX,e.clientY))return true;
    // Give a fingertip a little latitude at the edge of a small bell.
    const pixelsPerMetre=innerHeight*camera.projectionMatrix.elements[5]/(2*center.distanceTo(camera.position));
    if(e.pointerType!=='touch'||pixelsPerMetre*.1>60)return false;
    screen.copy(center).project(camera);
    const dx=(1+screen.x)*innerWidth/2-e.clientX,dy=(1-screen.y)*innerHeight/2-e.clientY;
    const weight=Math.min(1,10/Math.max(1,Math.hypot(dx,dy)));
    return cast(e.clientX+dx*weight,e.clientY+dy*weight);
  }

  let start=null,side=1,bowl=0,clapper=0,initialBowl,initialClapper;
  function swing(){
    initialBowl=bowl;initialClapper=clapper;
    side=-side;
    start=performance.now();
  }
  function update(now){
    if(start===null)return false;
    const t=Math.max(0,(now-start)/1000);
    if(t>=1.9){
      start=null;bowl=clapper=0;
    }else{
      // Free decay around the suspension eye. The shorter clapper swings
      // faster and catches up to the bell after the first impulse.
      bowl=Math.exp(-3.6*t)*(initialBowl*Math.cos(12*t)+side*.20*Math.sin(12*t));
      clapper=Math.exp(-4.2*t)*(initialClapper*Math.cos(18*t)+side*.42*Math.sin(18*t));
    }
    const c=Math.cos(bowl),s=Math.sin(bowl),cc=Math.cos(clapper),ss=Math.sin(clapper);
    for(const {p,n,vertices} of moving){
      for(const {i,x,y,nx,ny,tongue} of vertices){
        const a=tongue?cc:c,b=tongue?ss:s;
        const dx=x-center.x,dy=y-1.5444;
        p.setX(i,x+(a-1)*dx-b*dy);
        p.setY(i,y+b*dx+(a-1)*dy);
        n.setX(i,a*nx-b*ny);
        n.setY(i,b*nx+a*ny);
      }
      p.needsUpdate=n.needsUpdate=true;
    }
    return true;
  }
  return {hit,swing,update};
}

// Saved kitchen views use an uncropped 3:2 camera. Account for letterboxing
// so the bell also sounds when the browser falls back to stills.
export function savedBellHit(e,image,[pos,rotation,fov]){
  const rect=image.getBoundingClientRect();
  const h=Math.min(rect.height,rect.width/1.5);
  const x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2;
  if(Math.abs(x)>.75*h||Math.abs(y)>.5*h)return false;
  const inv=new T.Quaternion().fromArray(rotation).invert();
  const center=new T.Vector3(-5.686044,1.48,-3.98525).sub(new T.Vector3().fromArray(pos)).applyQuaternion(inv);
  const scale=-.5*h/(Math.tan(fov/2)*center.z);
  const dx=x-center.x*scale,dy=y+center.y*scale;
  // The flared rim is wider than the crown and the pull below it.
  const ellipse=(offset,rx,ry)=>Math.hypot(dx/Math.max(11,scale*rx),(dy-offset*scale)/Math.max(14,scale*ry))<=1;
  return ellipse(-.027,.029,.053)||ellipse(.022,.052,.025)||ellipse(.05,.013,.018);
}
