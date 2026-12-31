import * as T from 'three';
import {fleet} from './vessels.js';
import {sailingPass} from './lake-wind.mjs';
import {yachtMotion,yachtAttitude} from './float-motion.mjs';
import {builder,beaver,marker} from './lake-models.js';
import {terminal} from './kenmore.js';
import {timetable,buoys,smooth,contact,kenmore,tieUp,tinuvielIndex} from './lake-traffic.mjs';

function particles(count,uniforms,vertex,fragment){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(count*3),3));
 const points=new T.Points(g,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
   vertexShader:vertex,fragmentShader:fragment}));
 points.frustumCulled=false;points.renderOrder=3;
 return points;
}
function lanterns(uniforms){
 const lights=particles(buoys.length,uniforms,`
   uniform float pixels;
   uniform float yellow;
   void main(){
     vec4 view=modelViewMatrix*vec4(position,1.);
     view.z+=.16;
     gl_Position=projectionMatrix*view;
     float diameter=pixels*projectionMatrix[1][1]*.13/gl_Position.w;
     gl_PointSize=clamp(diameter+6.+10.*yellow,4.,36.);
   }`,`
   uniform float yellow;
   uniform float on;
   void main(){
     float r=2.*distance(gl_PointCoord,vec2(.5));
     vec3 color=mix(vec3(1.),vec3(1.,.76,.025),yellow);
     gl_FragColor=vec4(color,on*min(1.,1.-smoothstep(.19,.42,r)+.83*pow(max(0.,1.-r),2.)));
   }`);
 return lights;
}
function spray(uniforms){
 return particles(1024,uniforms,`
   uniform float pixels;
   uniform float time;
   uniform float sprayPower;
   varying float alpha;
   float rnd(float x){return fract(sin(x*37.74)*4086.13);}
   void main(){
     float i=float(gl_VertexID);
     float k=rnd(i+8.);
     float t=fract(time/(.6+.52*k)+rnd(i));
     float s=mod(i,2.)*2.-1.;
     float spread=.32+2.69*rnd(i+33.);
     vec3 p=vec3(1.08-2.1*k-t*(6.+15.*k),.08+4.*t*(1.-t)*rnd(i+123.)*1.13*sprayPower,
       s*(1.34+spread*t));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     gl_PointSize=clamp(pixels*projectionMatrix[1][1]*(.09+.33*t)/gl_Position.w,1.,24.);
     alpha=sprayPower*(1.-t)*.75;
   }`,`
   varying float alpha;
   void main(){
     float r=distance(gl_PointCoord,vec2(.5));
     gl_FragColor=vec4(.93,.98,1.,alpha*(1.-smoothstep(.05,.5,r)));
   }`);
}

// The room and its glass can stay cached while the lake moves. Draw real
// geometry and its mirror separately, then composite both behind that glass.
export function lakePass(env,level,renderer,openingPass=false,lightweight=false,finishes,queue){
 // On direct entry, let the other lanes clear the yacht's sightline.
 const clock=timetable(openingPass?241:0),scene=new T.Scene(),root=new T.Group();
 scene.add(root);
 const lens=new T.PerspectiveCamera(),{batch,shared}=builder(level,env.isNight);
 const upper=new T.WebGLRenderTarget(1,1,{samples:lightweight?0:Math.min(4,renderer.capabilities.maxSamples)});
 const lower=new T.WebGLRenderTarget(1,1);
 const plane=beaver(batch);
 root.add(terminal(batch,plane,level));
 const uniforms={pixels:{value:1},time:{value:0},sprayPower:{value:0},yellow:{value:0},on:{value:0}};
 const beacons=lanterns(uniforms),mist=spray(uniforms);
 const spar=marker(batch),markers=buoys.map(()=>spar.clone());
 const {boats,motor,invalidateShadows}=fleet(batch,renderer,env.horizon,uniforms.time,env.ripples,finishes,queue);
 const wakes=boats.map(()=>new T.Vector4());
 root.add(...markers,...boats,plane.group,beacons,mist);
 Object.assign(env,{
   trafficView:{value:upper.texture},trafficMirror:{value:lower.texture},
   boatTracks:{value:wakes},yachtCourse:{value:new T.Vector2()},jetStern:{value:0},floatTrack:{value:new T.Vector4()},
   trail:{value:new T.Vector4()},taxi:{value:new T.Vector2()}
 });
 let follow=false,tracking=null;
 const yacht=boats[tinuvielIndex];
 // Tinuviel first enters the scene at the dock. She only joins passing
 // traffic when the visitor later chooses to watch her from the deck.
 let passing=false,adjustPass=sailingPass();
 yacht.visible=false;
 function tracksAt(dt,t=env.timer.value){
   const result=clock.advance(dt,follow);
   // Suppress the passing boat's distant wake while it's alongside.
   const track=result.boats[tinuvielIndex];
   if(!passing||yacht.parent!==root)track.power=0;
   else adjustPass(track,dt,t);
   return result;
 }
 let state=tracksAt(0);
 // Move the same hull into the near scene for boarding. It now shares
 // depth, reflections and window occlusion with the house and dock.
 function visit(parent){
   passing=!parent;
   adjustPass=sailingPass();
   (parent||root).add(yacht);
   yacht.visible=true;
   yacht.material.uniforms.fade.value=1;
   if(parent)state.boats[tinuvielIndex].power=0;
   else{
     yacht.setOutfit(false,1);
     yacht.foam.visible=true;
     yacht.foam.material.uniforms.drive.value=.59;
     env.yachtCourse.value.set(0,0);
   }
   return yacht;
 }
 // Use the hull and sail volumes separately. Allow a finger-width margin
 // on touch and prefer the nearer hull when two boats cross in the lens.
 const picker=new T.Raycaster(),point=new T.Vector3(),bounds=new T.Box3();
 function boatAt(event,view){
   const {clientX:x,clientY:y,pointerType}=event;
   picker.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),view);
   for(const i of [tinuvielIndex,0,1,2]){
     const m=boats[i];
     if(m.parent!==root)continue;
     if(!m.visible||m.material.uniforms.fade.value<.5)continue;
     const pad=(pointerType==='touch'?13:4)*2*view.position.distanceTo(m.position)/
       (innerHeight*view.projectionMatrix.elements[5]);
     const hit=(a,b,y,h)=>{
       bounds.min.set(a,Math.max(0,y),-1.9);bounds.max.set(b,h,1.9);
       bounds.applyMatrix4(m.matrixWorld).expandByScalar(pad);
       return picker.ray.intersectBox(bounds,point);
     };
     if(i===tinuvielIndex&&hit(-6.16,6.16,0,3.23))return i;
     if(i===0&&state.boats[0].unit){
       const length=state.boats[0].unit===9?6.84:5.75;
       if(hit(-length,length,0,2)||hit(-2.27,2.88,2,3.81)||hit(-1.93,1.07,3.81,6.46))return i;
       continue;
     }
     if(hit(i===2?-6.6:-5.8,i===2?7.3:5.8,0,i===0?3.5:2))return i;
     if(i===0&&hit(-1.6,.6,3.5,5.3))return i;
     if(i===2&&hit(-6.5,-4,2,9.6))return i;
     if(i>0){
       const h=i===tinuvielIndex?19.15:i===1?16:14;
       for(let y=2;y<h;y+=2){
         const w=5.4*(1-(y-2)/h);
         if(hit(1-w,1+w,y,y+2))return i;
       }
     }
   }
   return -1;
 }
 function watchBoat(i,view){
   tracking={i,start:state.seconds,rotation:view.quaternion.clone(),fov:view.getEffectiveFOV(),detail:0,aft:0};
   view.zoom=1;
 }
 function sail(view,reverse=false){
   adjustPass=sailingPass();
   clock.sail(reverse);state=tracksAt(0);
   watchBoat(tinuvielIndex,view);
   tracking.passage=true;
   boatShot(view,false);
 }
 function patrol(view,unit=2){
   clock.patrol(unit);state=tracksAt(0);
   watchBoat(0,view);
   tracking.passage=true;
   boatShot(view,false);
 }
 function changeLens(){
   if(tracking?.i!==tinuvielIndex)return;
   tracking.change={at:state.seconds,from:tracking.detail,aft:tracking.aft,to:tracking.detail>.5?0:1};
 }
 function boatShot(view,reduced){
   const {i,start,rotation,fov}=tracking;
   const {x,z,v,visibility,unit}=state.boats[i];
   const age=state.seconds-start;
   const featured=i===tinuvielIndex,end=tracking.passage?(unit?32:41):22;
   if(age>=end||visibility<.25){tracking=null;return 'done'}
   const {change}=tracking;
   // On the departing leg the deck sees the swim platform at a useful
   // angle. Keep a manual lens selection until the end of the pass.
   const late=featured&&tracking.passage&&!reduced;
   const blend=change?(reduced?1:smooth(0,.86,state.seconds-change.at)):0;
   const detail=change?T.MathUtils.lerp(change.from,change.to,blend):
     featured&&!reduced?smooth(.179,.346,age/end)*(1-(late?smooth(34.9,39,age):smooth(.707,.85,age/end))):0;
   const aft=change?change.aft*(1-blend):late?smooth(26.8,32.1,age)*detail:0;
   tracking.detail=detail;
   tracking.aft=aft;
   // On tall screens, frame the cockpit and the name together. Fitting
   // the entire hull in portrait would barely change the lens at all.
   const portrait=featured?1-smooth(.5,.98,view.aspect):0;
   const target=new T.Vector3(x+(unit?.044:featured?-.07:.24)*v-2.79*Math.sign(v)*portrait*detail,
      level+(unit?2.93:[2.48,7.82,7.12,9.44][i])-7.37*detail,z);
   const height=unit?Math.max(9.34,(unit===9?17.4:15.4)/view.aspect):
     featured?T.MathUtils.lerp(Math.max(24.6,15.5/view.aspect),Math.max(6.6,(15.45-6.92*portrait)/view.aspect),detail):
     Math.max([9.5,21,19][i],(i===2?19:16)/view.aspect);
   if(aft){
     target.x=T.MathUtils.lerp(target.x,x-(3.83+portrait*.61)*Math.sign(v),aft);
     target.y=T.MathUtils.lerp(target.y,level+1.92,aft);
   }
   const frame=T.MathUtils.lerp(height,Math.max(4.74,(7.75-2*portrait)/view.aspect),aft);
   const fit=2*Math.atan(.5*frame/target.distanceTo(view.position))*180/Math.PI;
   const enter=reduced||tracking.passage?1:smooth(0,1.18,age),leave=reduced?0:smooth(end-2.2,end,age);
   const wide=new T.Vector3(27,2,300);
   const wideFov=2*Math.atan(Math.tan(23*Math.PI/360)/Math.min(1,view.aspect/1.41))*180/Math.PI;
   view.lookAt(target.lerp(wide,leave));
   view.quaternion.slerp(rotation,1-enter);
   view.fov=T.MathUtils.lerp(T.MathUtils.lerp(fov,fit,enter),wideFov,leave);
   view.updateProjectionMatrix();
   return unit?'patrol'+unit:['trawler','sloop','ketch','tinuviel'][i];
 }
 function position(night,reduced){
   const {seconds,plane:p,boats:tracks,lights,lastContact,swellAge}=state;
   const day=night?0:1;
   uniforms.time.value=seconds;
   uniforms.yellow.value=day*Number(lights.yellow);
   uniforms.on.value=night?1-smooth(.12,.32,seconds%4):lights.flash;
   beacons.visible=uniforms.on.value>0;
   const lamps=beacons.geometry.attributes.position;
   markers.forEach((m,i)=>{
     const wave=seconds*2.5+7.5*i;
     m.position.set(buoys[i].x,level+.048*Math.sin(wave),buoys[i].z);
     m.rotation.z=.049*Math.sin(wave-.7);
     lamps.setXYZ(i,m.position.x-1.46*m.rotation.z,m.position.y+1.46,m.position.z);
   });
   lamps.needsUpdate=true;
   const launch=motor(tracks[0].unit);
   env.jetStern.value=tracks[0].jetStern;
   if(boats[0]!==launch){
     root.remove(boats[0]);boats[0]=launch;root.add(launch);
   }
   tracks.forEach(({x,z,v,power,visibility},i)=>{
     const m=boats[i],phase=seconds*(1.65+.22*i)+i*4;
     if(m.parent!==root){
       const {x,z}=m.position;
       wakes[i].set(x,z,1,m.foam.material.uniforms.drive.value*day);
       return;
     }
     m.visible=!night&&visibility>0&&(m!==yacht||passing);
     const yaw=v<0?Math.PI:0;
     if(m===yacht){
       const waves=yachtMotion(tracks[i],-yaw,env.timer.value,reduced?null:state,night);
       m.setTack(Math.sign(v));
       m.position.set(x,level+waves.heave,z);
       const heel=-.052*Math.sign(v)*(1+(tracks[i].pressure??0));
       yachtAttitude(m,-yaw,heel,waves);
       m.foam.material.uniforms.drive.value=.59*Math.abs(v)/2.32;
     }else{
       const heel=i===1?.105:i===2?-.083:0;
       m.position.set(x,level+.044*Math.sin(phase),z);
       m.rotation.set(heel+.014*Math.sin(phase*.77),yaw,
         (i===0?.012:0)+.008*Math.sin(phase),'YZX');
     }
     if(m.visible)m.prepareShadow();
     m.material.uniforms.fade.value=visibility;
     wakes[i].set(x,z,Math.sign(v),power*day);
   });
   plane.group.visible=!night&&p.visibility>0;
   plane.body.material.uniforms.fade.value=p.visibility;
   const running=smooth(0,.42,p.speed);
   plane.disc.material.opacity=p.visibility*.13*running;
   plane.prop.material.uniforms.fade.value=p.visibility*(1-.79*running);
   plane.prop.rotation.x=running?seconds*92:.72;
   const bob=p.height===0?.03*Math.sin(seconds*2.74):0;
   plane.group.position.set(p.x,level+p.height+bob,p.z);
   plane.group.rotation.set(p.bank,p.yaw,p.angle,'YZX');
   mist.visible=plane.group.visible&&p.foam>.01;
   mist.position.set(p.x,level,p.z);mist.rotation.y=p.yaw;
   uniforms.sprayPower.value=p.foam;
   env.floatTrack.value.set(p.x,p.z,Math.cos(p.yaw),p.height);
   env.taxi.value.set(-Math.sin(p.yaw),Math.min(1,p.speed/4));
   env.trail.value.set(p.foam*day,p.visibility*day,swellAge,Math.min(500,lastContact));
 }
 function render(view,night,reduced){
   position(night,reduced);
   lens.copy(view);
   // The closest traffic lane is 51 m out. Give the float hardware
   // enough depth precision to resolve centimetres across the lake.
   lens.near=8;lens.far=3400;lens.updateProjectionMatrix();
   const {width,height}=renderer.domElement;
   const scale=Math.min(1,1920/width,1500/height);
   // Resolve the shrouds and name at subpixel widths during the featured
   // pass. Spend the same maximum pixel budget on a portrait or wide lens.
   const detail=!lightweight&&tracking?.i===tinuvielIndex?
      Math.min(2,Math.sqrt(1920*1500/(width*height)),renderer.capabilities.maxTextureSize/Math.max(width,height)):scale;
   upper.setSize(Math.max(1,Math.round(width*detail)),Math.max(1,Math.round(height*detail)));
   lower.setSize(Math.ceil(width*scale*.66),Math.ceil(height*scale*.66));
   renderer.setClearColor(0,0);
   for(const target of [lower,upper]){
     const mirror=target===lower;
     root.scale.y=mirror?-1:1;root.position.y=mirror?2*level:0;
     shared.reflected.value=Number(mirror);
     uniforms.pixels.value=target.height;
     renderer.setRenderTarget(target);renderer.render(scene,lens);
   }
   renderer.setRenderTarget(null);
 }
 function advance(dt,view,reduced,t){
   state=tracksAt(dt,reduced?null:t);
   if(tracking)return boatShot(view,reduced);
   if(!follow)return;
   const {plane:p,time,departure}=state;
   const end=departure?contact+15:tieUp+3;
   const dock=departure?time< -100:time>200;
   if(time>end){follow=false;return 'done'}
   // A long lens on the upper deck. Lead the moving aircraft and give
   // the spray a little extra space without tracking the small bobbing.
   const aim=new T.Vector3(p.x+Math.cos(p.yaw)*2.1,level+p.height+2.35,p.z);
   if(dock)aim.lerp(new T.Vector3(kenmore.x,3.45,kenmore.z+11),.92);
   const width=dock?108:43+22*smooth(3,17,Math.abs(time-contact));
   view.fov=2*Math.atan(width*.5/(aim.distanceTo(view.position)*Math.min(1.86,view.aspect)))*180/Math.PI;
   // Start on the complete line A–E. After the pilot signal, turn to
   // the aircraft from the same position, then tighten the lens.
   const line=new T.Vector3(332,4,300);
   const progress=dock?1:reduced?Number(time>=3.25):smooth(3.25,6.55,time);
   const direction=line.sub(view.position).normalize().lerp(aim.sub(view.position).normalize(),progress);
   const back=reduced?0:smooth(end-3,end,time);
   const wide=new T.Vector3(27,2,300).sub(view.position).normalize();
   view.lookAt(direction.lerp(wide,back).add(view.position));
   view.fov=T.MathUtils.lerp(2*Math.atan(.584/view.aspect)*180/Math.PI,view.fov,dock||reduced?progress:smooth(4,7.18,time));
   const wideFov=2*Math.atan(Math.tan(23*Math.PI/360)/Math.min(1,view.aspect/1.41))*180/Math.PI;
   view.fov=T.MathUtils.lerp(view.fov,wideFov,back);
   view.updateProjectionMatrix();
   if(dock)return departure?'castOff':'tieUp';
   return time<0?'keying':time<3.25?'lights':'tracking';
 }
 function releaseBuffers(){
   lightweight=true;
   upper.dispose();
   lower.dispose();
   invalidateShadows();
   upper.samples=0;
 }
 return {render,advance,boatAt,watchBoat,sail,changeLens,patrol,releaseBuffers,visit,batch,finishes,
   get waves(){return state},
   get unit(){return tracking?.i===0?state.boats[0].unit:0},
   returnPass(view){sail(view,state.boats[tinuvielIndex].v>0)},
   get hunter(){return tracking?.i===tinuvielIndex},
   get close(){return tracking?.detail>.5},
   cue(takeoff){clock.cue(takeoff);follow=true},
   get cut(){return state.cut},get following(){return follow||!!tracking},release(){follow=false;tracking=null}};
}
