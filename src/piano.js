import * as T from 'three';
import {upright} from './upright.js';

const $=id=>document.getElementById(id);
const center=-3.532632,pitch=.025865,rail=-3.926;
const letters='AWSEDFTGYHUJK';
const names=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const noteName=n=>names[n%12]+(Math.floor(n/12)-1);
const keyX=u=>center+(u-26)*pitch;

// The model groups the whole keyboard by material. Bind vertices to
// individual levers without turning them into 88 separate draw calls.
function keyboard(meshes){
 const keys=[],white=[],black=[];
 for(let n=21;n<=108;n++){
   const sharp=names[n%12].includes('♯');
   const u=white.length+(sharp?0:.5);
   const key={n,sharp,u,x:keyX(u),vertices:[],down:false};
   keys[n]=key;
   if(sharp)black[u]=key;
   else white.push(key);
 }
 for(const mesh of meshes){
   if(mesh.name!=='Family | Keyboard')continue;
   const id=mesh.material.uniforms.id.value;
   if(id!==39&&id!==81)continue;
   const g=mesh.geometry,{position:p,normal}=g.attributes;
   p.setUsage(T.DynamicDrawUsage);
   // The export starts at the treble end on the player's left. Reflect
   // both key banks, including their normals, winding and baked shading.
   for(let i=0;i<g.index.count;i+=3){
     const v=g.index.getX(i);
     g.index.setX(i,g.index.getX(i+1));g.index.setX(i+1,v);
   }
   for(let i=0;i<p.count;i++){
     const x=2*center-p.getX(i),y=p.getY(i);
     p.setX(i,x);normal.setX(i,-normal.getX(i));
     if(id===39&&y<.73)continue; // Fixed bed below the black keys.
     const u=26+(x-center)/pitch;
     const key=id===39?black[Math.round(u)]:white[Math.floor(u)];
     key.p=p;
     key.vertices.push(i,y,Math.max(0,p.getZ(i)-rail)*(key.sharp?.087:.065));
   }
   g.computeBoundingSphere();
 }
 return {keys,white,black};
}

export function piano({camera,roomView,meshes,queue,sit,resize}){
 const {keys,white,black}=keyboard(meshes);
 const panel=$('instrument'),stage=$('keybed'),pedal=$('sustain'),sound=upright();
 const held=new Map(),ringing=new Set();
 const ray=new T.Raycaster(),pt=new T.Vector3();
 const bounds=new T.Box3(new T.Vector3(-4.3,.02,-4.36),new T.Vector3(-2.76,1.13,-3.54));
 const nearby=meshes.filter(m=>m.isMesh&&m.userData.group<=10&&!m.material.transparent);
 const player=/^Family \| (Upright case|Keyboard|Lattice music desk|Piano bench)$/;
 let previous,octave=4,latched=false,space=false;
 const base=()=>12*(octave+1);
 function point(e){
   ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},roomView);
 }
 function hit(e){
   const {x,y,z}=camera.position;
   if(y>2.65||z< -3.78||z>0||x< -5.8||x>0)return false;
   point(e);
   if(!ray.ray.intersectsBox(bounds))return false;
   const first=ray.intersectObjects(nearby,false)[0];
   return !!first&&player.test(first.object.name)&&first.point.y<1.13;
 }
 function keyAt(e){
   // Intersect the raised ebony tops first. Keep the target stable
   // while the lever moves down, including its short vertical front.
   point(e);
   const {origin,direction}=ray.ray;
   function at(y){
     ray.ray.at((y-origin.y)/direction.y,pt);
     return (pt.x-center)/pitch+26;
   }
   const u=at(.76066),b=black[Math.round(u)];
   if(b&&Math.abs(u-b.u)<.282&&pt.z>=rail&&pt.z<=-3.823)return b;
   const v=at(.743);
   if(pt.z>=rail-.004&&pt.z<=-3.761)return white[Math.floor(v)];
 }
 function mark(key){
   if(!key.tag)return;
   const {sharp,down,x,tag}=key;
   pt.set(x,(sharp?.76066:.743)-(down?.008:0),sharp?-3.854:-3.793).project(camera);
   tag.style.left=((1+pt.x)*50)+'%';
   tag.style.top=((1-pt.y)*50)+'%';
   tag.classList.toggle('pressed',down);
 }
 function frame(){
   // Keep an octave touchable in portrait, and more of the adjacent
   // octaves visible on a wide display. Move along the actual bench.
   const span=Math.max(octave===1?11.4:9.4,Math.min(25,innerWidth/57),camera.aspect*11);
   // The near ends project slightly wider. Leave the whole of A0 and
   // C8 in frame, including the two bass notes before the first C.
   const half=span*.5,margin=Math.min(26,half*.92-.18);
   const mid=octave===1?margin:T.MathUtils.clamp(keys[base()].u+3.5,margin,52-margin);
   const x=keyX(mid);
   camera.position.set(x,1.26,-3.57);
   camera.lookAt(x,.743,-3.845);
   camera.zoom=1;
   const distance=camera.position.distanceTo(pt.set(x,.743,-3.845));
   camera.fov=T.MathUtils.radToDeg(2*Math.atan(pitch*half/(distance*camera.aspect)));
   camera.updateProjectionMatrix();camera.updateMatrixWorld();
   $('octave').textContent=noteName(base())+' – '+noteName(base()+12);
   $('lower').disabled=octave===1;$('higher').disabled=octave===7;
   stage.replaceChildren();
   stage.style.setProperty('--key-size',Math.min(15,innerWidth/span*.37)+'px');
   for(const key of keys){
     if(!key)continue;
     key.tag=null;
     if(Math.abs(key.u-mid)>half+1)continue;
     const tag=document.createElement('span');
     tag.className=key.sharp?'ebony':'natural';
     tag.textContent=letters[key.n-base()]||'';
     tag.dataset.note=noteName(key.n);
     tag.setAttribute('aria-hidden','true');
     stage.append(tag);key.tag=tag;mark(key);
   }
   queue();
 }
 function move(key,down){
   key.down=down;
   const {vertices:v,p}=key;
   for(let i=0;i<v.length;i+=3)p.setY(v[i],v[i+1]-(down?v[i+2]:0));
   p.needsUpdate=true;
   mark(key);queue();
 }
 function prepare(){
   const warn=()=>{$('playHint').textContent='Sound unavailable. Check your browser’s audio settings.'};
   try{sound.prepare()?.catch(warn)}catch{warn()}
 }
 function release(id){
   const key=held.get(id);
   if(!key)return;
   held.delete(id);
   for(const other of held.values())if(other===key)return;
   move(key,false);
   if(space||latched)ringing.add(key.n);
   else sound.damp(key.n);
 }
 function play(id,key,strength=.78){
   if(held.get(id)===key)return;
   release(id);
   if(!key)return;
   held.set(id,key);
   if(key.down)return;
   ringing.delete(key.n);
   prepare();sound.strike(key.n,strength);
   move(key,true);
 }
 function sustain(){
   pedal.setAttribute('aria-pressed',String(space||latched));
   if(space||latched)return;
   for(const n of ringing)sound.damp(n);
   ringing.clear();
 }
 function quiet(){
   for(const id of held.keys())release(id);
   latched=space=false;sustain();sound.quiet();
 }
 function shift(step){
   const next=T.MathUtils.clamp(octave+step,1,7);
   if(next===octave)return;
   for(const id of held.keys())release(id);
   octave=next;frame();
 }
 function open(){
   if(panel.open)return;
   sit();
   previous={position:camera.position.clone(),rotation:camera.quaternion.clone(),fov:camera.fov,zoom:camera.zoom,aspect:camera.aspect};
   document.body.classList.add('playing');
   panel.showModal();stage.focus();
   prepare();frame();
 }
 function close(){
   if(!panel.open)return;
   quiet();
   camera.position.copy(previous.position);camera.quaternion.copy(previous.rotation);
   camera.fov=previous.fov;camera.zoom=previous.zoom;camera.updateProjectionMatrix();
   document.body.classList.remove('playing');panel.close();
   if(camera.aspect!==previous.aspect)resize();
   queue();
 }
 $('playPiano').onclick=open;
 $('leavePiano').onclick=close;
 panel.oncancel=e=>{e.preventDefault();close()};
 $('lower').onclick=()=>{shift(-1);stage.focus()};
 $('higher').onclick=()=>{shift(1);stage.focus()};
 pedal.onclick=()=>{latched=!latched;sustain();stage.focus()};
 stage.onpointerdown=e=>{
   if(e.button!==0)return;
   e.preventDefault();stage.focus();stage.setPointerCapture(e.pointerId);
   play(e.pointerId,keyAt(e),e.pointerType==='pen'?.47+.52*e.pressure:.79);
 };
 stage.onpointermove=e=>{
   if(stage.hasPointerCapture(e.pointerId))play(e.pointerId,keyAt(e),.65);
   else if(e.pointerType==='mouse')stage.style.cursor=keyAt(e)?'pointer':'default';
 };
 stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>release(e.pointerId);
 stage.oncontextmenu=e=>e.preventDefault();
 panel.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return;
   const index=letters.indexOf(e.key.toUpperCase());
   if(e.key==='Escape'){e.preventDefault();close();return}
   // Tabbed controls retain their native Space action. Pointer clicks
   // restore focus to the keys, so Space works as a momentary pedal.
   if(e.code==='Space'&&e.target.tagName==='BUTTON')return;
   const step=['z','ArrowLeft'].includes(e.key)?-1:['x','ArrowRight'].includes(e.key)?1:0;
   if(index<0&&!step&&e.code!=='Space')return;
   e.preventDefault();
   if(e.repeat)return;
   if(step)shift(step);
   else if(index>=0)play(e.code,keys[base()+index],e.shiftKey?.98:.77);
   else {space=true;sustain()}
 };
 panel.onkeyup=e=>{
   if(e.code==='Space'){space=false;sustain()}
   release(e.code);
 };
 window.addEventListener('blur',quiet);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});
 return {hit,open,close,resize(){if(panel.open)frame()},get active(){return panel.open}};
}
