import {onHatch,hatchRest} from './companionway.js';
import * as T from 'three';
import {passage,slip} from './passage.mjs';
import {yachtMotion,yachtAttitude} from './float-motion.mjs';
import {forestay} from './tinuviel.js';
import {fender} from './deck-hardware.js';
import {plotter} from './plotter.js';
import {saloon} from './cabin.js';

const $=id=>document.getElementById(id);
const {clamp,smoothstep,degToRad,radToDeg}=T.MathUtils;
// Eye points in the boat's frame. The companionway and the canvas
// enclosure make a straight-line camera tween through the cockpit unsafe.
const stations=[
  ['Helm',-4.92,2.79,.075,-3,-19,74],
  ['Cockpit',-2.47,2.594,-.121,176,-23,81],
  ['Port deck',-2.04,2.89,-1.72,6,-16,78],
  ['Bow',4.92,3.02,0,180,-10,81],
  ['Starboard',1.29,2.98,1.52,151,-18,79],
  ['Stern',-4.766,2.54,-.34,159,-38,81],
  ['Compass',-3.904,2.783,0,0,-68.4,54],
  ['Sliding hatch',-3.32,2.562,-.125,9,-39,72],
  ['Saloon',-1.604,1.42,.194,-7,-14,74],
  ['Companionway',-1.443,1.364,.056,183,14,79],
  ['Top of steps',-2.331,1.824,.092,-17,-29,73],
  ['Galley',-1.63,1.596,.367,-80,-32,78],
  ['Dinette',.83,1.445,1.021,-94,-26,72],
  ['Chart table',-.946,1.281,.266,67,-21,69],
  ['Forward cabin',3.745,1.391,.087,183,-23,79],
  ['Forward head',3.824,1.364,.016,1,-27,82],
  ['Looking aft',1.782,1.408,.264,184,-14,78],
  ['Aft head',-1.964,1.521,.882,102,-34,87],
  ['Aft cabin',-2.809,1.153,.479,201,-17,82],
  ['Aft vanity',-3.578,.896,.58,-30,8,74],
  ['Alongside',0,0,0,112,-13,54]
];
const outside=stations.length-1;
const saloonView=stations.findIndex(([name])=>name==='Saloon');
const compassView=stations.findIndex(([name])=>name==='Compass');
function dockGear(batch,level){
 const b=batch(),lines=[];
 for(const [x,z] of [[-2.35,-2.10],[-.48,-2.14],[1.39,-2.02]])
   fender(b,x,.85,z,.94,[x,2.04,z+.24],0xe7ecec);
 // Two breast lines and a spring, led to the cleats on Dox's west deck.
 for(const [x,z,cleat] of [[-4.72,-1.45,-8.717],[-.35,-1.84,-1.579],[4.89,-.44,-3.414]]){
   const start=new T.Vector3(x,1.48+.21*(x>4),z);
   const anchor=new T.Vector3(cleat,level+.60,.896);
   const end=anchor.clone().sub(new T.Vector3(slip.x,level,slip.z));
   const first=b.count;
   b.tube(t=>{
     const p=start.clone().lerp(end,t);
     p.y-=.155*Math.sin(t*Math.PI);
     return p.toArray();
   },18,.017,0x26364a,7);
   lines.push({first,last:b.count,start,end,anchor});
 }
 // The dark UV strip wraps around the rolled headsail.
 b.rod(forestay(.008),forestay(.979),.083,0x15253f,.046,20);
 // Let each line flex between two independently moving cleats. Work
 // from the original vertices so repeated docking cannot stretch it.
 const gear=b.finish(),pos=gear.geometry.attributes.position;
 const rest=pos.array.slice(),weights=new Float32Array(pos.count);
 for(const {first,last,start,end} of lines){
   const dx=end.x-start.x,dz=end.z-start.z;
   for(let i=first;i<last;i++){
     const t=((pos.getX(i)-start.x)*dx+(pos.getZ(i)-start.z)*dz)/(dx*dx+dz*dz);
     weights[i]=clamp((t-.02)/.96,0,1);
   }
 }
 const deck=new T.Matrix4(),delta=new T.Vector3();
 gear.followDeck=(boat,houseToLake)=>{
   boat.updateMatrix();
   deck.copy(boat.matrix).invert().multiply(houseToLake);
   for(const {first,last,end,anchor} of lines){
     delta.copy(anchor).applyMatrix4(deck).sub(end);
     for(let i=first;i<last;i++){
       const a=weights[i];
       pos.setXYZ(i,rest[i*3]+a*delta.x,rest[i*3+1]+a*delta.y,rest[i*3+2]+a*delta.z);
     }
   }
   pos.needsUpdate=true;
 };
 return gear;
}

export function sailing({renderer,camera,scene,meshes,traffic,env,floats,level,reduce,holdView,queue,labels,keyring,engine}){
 const mount=new T.Group();
 mount.matrixAutoUpdate=false;
 mount.renderOrder=-1;
 scene.add(mount);
 const advance=passage(),point=new T.Vector3(),eye=new T.Vector3();
 const ray=new T.Raycaster(),coords=new T.Vector2();
 const obstacles=meshes.filter(m=>m.isMesh&&m.userData.group<=10&&!m.material.transparent);
 const hull=new T.Box3(new T.Vector3(-6.3,0,-2.15),new T.Vector3(6.3,3.3,2.15));
 const local=new T.Ray(),inverse=new T.Matrix4();
 const rail=$('passage'),board=$('board'),select=$('aboardView');
 for(const [name] of stations)select.append(new Option(name,name));
 let boat,gear,instruments,cabin,station=0,yaw,pitch,ashore,turn,atSea=false,clock=0,reach=0;
 let switchPanel,rocking=false;
 let hatch=hatchRest,hatchGoal=hatch;
 const gaze=new T.Quaternion();
 const castOff=$('castOff');
 const boardingHint=$('boardingHint');
 let hintTimer;
 function clearHint(){
   clearTimeout(hintTimer);
   hintTimer=null;
   boardingHint.textContent='';
 }
 function showBoard(visible){
   board.hidden=!visible;
   if(!visible&&hintTimer)clearHint();
   // Keep the hull focusable so keyboard users can also ask why it's locked.
   const disabled=String(!keyring.carried);
   if(visible&&board.getAttribute('aria-disabled')!==disabled)board.setAttribute('aria-disabled',disabled);
 }
 function controls(){
   castOff.disabled=!keyring.carried;
   castOff.textContent=atSea?'Dock':keyring.carried?'Start engine':'Key needed';
   $('stepOff').textContent=atSea?'Back to house':'Step ashore';
 }
 const below=()=>!!ashore&&station>=saloonView&&station<outside;
 const fade=()=>{
   if(!reduce.matches)$('veil').animate([{opacity:.9},{opacity:0}],{duration:390,easing:'ease-out'});
 };
 function turnAround(){
   holdView();
   if(!boat){
     boat=traffic.visit(mount);
     gear??=dockGear(traffic.batch,level);
     instruments??=plotter();
     switchPanel??=keyring.ignition();
     switchPanel.fob.visible=false;
     boat.add(gear,instruments.mesh,switchPanel.lock);
     boat.setTack(1);
     boat.setOutfit(true,0);
   }
   turn={time:0,from:camera.position.clone(),fov:camera.fov,pitch:camera.rotation.x};
   camera.zoom=1;
   queue();
 }
 function change(index){
   station=(index+stations.length)%stations.length;
   select.selectedIndex=station;
   yaw=degToRad(stations[station][4]);
   pitch=degToRad(stations[station][5]);
   camera.zoom=1;
   fade();queue();
 }
 function boardBoat(){
   if(!boat||ashore||board.hidden)return;
   if(!keyring.carried){
     clearTimeout(hintTimer);
     boardingHint.textContent='You need the key to board Tinuviel.';
     hintTimer=setTimeout(clearHint,3200);
     return;
   }
   holdView();
   turn=null;
   ashore=camera.clone();
   showBoard(false);
   rail.hidden=false;
   document.body.classList.add('aboard');
   switchPanel.fob.visible=true;
   controls();
   change(2);
   castOff.focus({preventScroll:true});
 }
 function trip(on){
   if(on&&(!keyring.carried||!boat||!ashore))return;
   atSea=on;
   controls();
   engine(on);
   if(!on)fade();
   queue();
 }
 function leave(){
   if(!ashore)return;
   holdView();
   const aspect=camera.aspect;
   camera.copy(ashore);camera.aspect=aspect;camera.updateProjectionMatrix();
   ashore=null;
   switchPanel.fob.visible=false;
   document.body.classList.remove('aboard');
   rail.hidden=true;
   trip(false);labels();
 }
 function reset(){
   leave();
   turn=null;
   showBoard(false);
 }
 function release(){
   reset();
   if(!boat)return;
   gear.removeFromParent();instruments.mesh.removeFromParent();switchPanel.lock.removeFromParent();
   if(cabin)cabin.visible=false;
   boat.slideHatch(hatchRest);
   hatch=hatchGoal=hatchRest;
   traffic.visit(null);boat=null;rocking=false;
 }
 function look(dx,dy){
   yaw-=dx;
   pitch=clamp(pitch+dy,station===outside?-1.32:-1.46,station===outside?-.07:1.46);
   queue();
 }
 function frame(){
   const [,x,y,z,,,fov]=stations[station];
   camera.fov=fov;
   if(station===outside){
     if(boat.position.z<15)yaw=clamp(T.MathUtils.euclideanModulo(yaw,2*Math.PI),.24,Math.PI-.24);
     const distance=Math.max(13+14*reach,14/camera.aspect);
     const height=1.6+7.2*reach;
     eye.set(distance*Math.cos(pitch)*Math.cos(yaw),-distance*Math.sin(pitch),
       distance*Math.cos(pitch)*Math.sin(yaw));
     eye.y+=height;
     eye.applyAxisAngle(camera.up,boat.rotation.y);
     camera.position.copy(eye).add(boat.position);
     point.copy(boat.position);point.y+=height;
     camera.lookAt(point);
   }else{
     camera.position.set(x,y,z).applyQuaternion(boat.quaternion).add(boat.position);
     camera.rotation.set(pitch,-Math.PI/2-yaw,0,'YXZ');
     camera.quaternion.premultiply(gaze);
   }
   camera.updateProjectionMatrix();
 }
 function update(dt,canBoard,t){
   if(!boat)return;
   if(turn!=null){
     // Rise from the keys before looking across the room.
     turn.time=reduce.matches?1:Math.min(1,turn.time+dt/1.82);
     const rise=smoothstep(turn.time,0,.48),pan=smoothstep(turn.time,.13,1);
     camera.position.set(-3.54,1.49,-3.06).lerp(turn.from,1-rise);
     camera.rotation.set(T.MathUtils.lerp(turn.pitch,-.16,rise)+.12*pan,Math.PI*pan,0,'YXZ');
     camera.fov=T.MathUtils.lerp(turn.fov,66,rise)+pan*(clamp(84/camera.aspect,59,95)-66);
     camera.updateProjectionMatrix();
     if(turn.time===1)turn=null;
     queue();
   }
   const route=advance(dt,atSea,reduce.matches?null:t);
   const {speed,position,course,spread}=route;
   reach=atSea?Math.min(1,reach+dt*.21):0;
   if(!reduce.matches)clock+=dt;
   const waves=yachtMotion(position,course,t,reduce.matches?null:traffic.waves,env.isNight.value);
   const moving=!!(waves.roll||waves.pitch||waves.heave);
   if(rocking&&!moving)queue(); // Restore the still hull, including on Reduce Motion.
   rocking=moving;
   switchPanel.fob.rotation.z=reduce.matches?0:-waves.pitch+.045*speed*Math.sin(3.7*clock);
   waves.roll+=route.gustHeel;
   const lift=reduce.matches?0:.018*speed*Math.sin(1.26*clock);
   boat.setTack(route.tack);
   boat.setOutfit(true,spread);
   boat.position.set(position.x,level+waves.heave+lift,position.z);
   yachtAttitude(boat,course,route.heel,waves,gaze);
   if(hatch!==hatchGoal){
     const step=reduce.matches?1:dt*1.46;
     hatch+=clamp(hatchGoal-hatch,-step,step);
     queue();
   }
   // The hatch stays where it was left when crossing the threshold.
   const open=smoothstep(hatch,0,1);
   boat.visible=!below();
   if(below()){
     if(!cabin){cabin=saloon(env.isNight,renderer,traffic.finishes,queue);mount.add(cabin)}
     cabin.slideHatch(open);
     cabin.visible=true;
     cabin.position.copy(boat.position);
     cabin.quaternion.copy(boat.quaternion);
   }else{
     boat.slideHatch(open);
     if(cabin)cabin.visible=false;
   }
   boat.foam.visible=speed>.05;
   boat.foam.material.uniforms.drive.value=.21*speed;
   gear.visible=!atSea;
   env.yachtCourse.value.set(route.heading.x,route.heading.z);
   if(ashore){
     frame();
     if(atSea||!reduce.matches)queue();
     const heading=Math.round(180+radToDeg(course))%360;
     const degrees=String(heading).padStart(3,'0')+'°',knots=(speed*1.94384).toFixed(1);
     if(!below())instruments.paint(route,degrees,knots,performance.now()/1000);
     const log=atSea?degrees+'  ·  '+knots+' kn':'At the dock';
     if($('shipLog').textContent!==log)$('shipLog').textContent=log;
   }
   const {x,y,z}=camera.position;
   const near=x> -10&&x<.4&&z> -4.12&&z<1.4;
   const facing=camera.getWorldDirection(point).z>.42;
   showBoard(!ashore&&canBoard&&turn==null&&near&&facing);
 }
 function locate(full){
   mount.visible=full&&!!boat;
   if(!mount.visible)return;
   mount.matrix.copy(floats.lakeToHouse);
   mount.matrixWorldNeedsUpdate=true;
   if(gear.visible&&!below())gear.followDeck(boat,floats.houseToLake);
   if(below())cabin.prepareShadow(stations[station]);
   else boat.prepareShadow(boat.quaternion);
 }
 function aim(event,view){
   ray.setFromCamera(coords.set(2*event.clientX/innerWidth-1,1-2*event.clientY/innerHeight),view);
 }
 function hit(event,hover=false){
   if(board.hidden||!boat||!mount.visible)return false;
   aim(event,floats.roomView);
   // Keep the high-resolution hull out of the pointer-move hot path.
   local.copy(ray.ray).applyMatrix4(inverse.copy(boat.matrixWorld).invert());
   if(!local.intersectBox(hull,point))return false;
   const distance=hover?local.origin.distanceTo(point):ray.intersectObject(boat,false)[0]?.distance;
   if(distance==null)return false;
   ray.far=distance;
   const clear=!ray.intersectObjects(obstacles,false).length;
   ray.far=Infinity;
   return clear;
 }
 function atIgnition(event){
   if(!ashore||station!==0||!keyring.carried||atSea)return false;
   aim(event,floats.roomView);
   return ray.intersectObject(switchPanel.lock,true).length>0;
 }
 function tap(event){
   if(station===outside)return change(0);
   aim(event,floats.roomView);
   const model=below()?cabin:boat;
   if(!model)return;
   const hit=ray.intersectObject(model,false)[0];
   if(onHatch(hit,model.geometry.userData.hatch)){
     hatchGoal=hatchGoal===1?0:1;
     queue();return;
   }
   if(below()){
     // Keep tap-to-tour available inside, including a way back on deck.
     return change(station+1===outside?1:station+1);
   }
   if(station===compassView)return change(0);
   if(atIgnition(event))return trip(true);
   if(!hit)return;
   const v=boat.worldToLocal(hit.point);
   if(station===0&&Math.abs(v.z)<.343&&v.y>2.22&&v.x> -3.87&&v.x< -3.4)
     return change(compassView);
   // A tap through the open hatch can hit a tread well forward of the doors.
   const steps=v.x> -2.87&&v.x< -1.62&&Math.abs(v.z)<.41&&v.y<2.08;
   const next=v.x>1.9?3:v.x< -4.9?5:v.x< -3.66?0:
     steps?saloonView:v.x< -2.55?1:v.z<0?2:4;
   if(next!==station)change(next);
 }
 function key(e){
   if(e.key==='Escape'){e.preventDefault();leave();return}
   if(e.target===select||e.altKey||e.metaKey||e.ctrlKey)return;
   const k=e.key.toLowerCase();
   if(['arrowleft','arrowright','a','d'].includes(k)){
     e.preventDefault();look(k==='a'||k==='arrowleft'?.11:-.11,0);
   }else if(['arrowup','w','arrowdown','s'].includes(k)){
     e.preventDefault();if(!e.repeat)change(station+(k==='w'||k==='arrowup'?1:-1));
   }
 }
 board.onclick=boardBoat;
 $('stepOff').onclick=leave;
 castOff.onclick=()=>trip(!atSea);
 $('aftView').onclick=()=>change(station-1);
 $('nextView').onclick=()=>change(station+1);
 select.onchange=()=>{change(select.selectedIndex);select.blur()};
 return {turnAround,update,locate,reset,release,boardBoat,hit,atIgnition,tap,look,key,
   invalidateShadow(){cabin?.invalidateShadow()},
   stopTurn(){turn=null},
   get rocking(){return rocking},
   get aboard(){return !!ashore},get below(){return below()}};
}
