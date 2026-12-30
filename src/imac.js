import * as T from 'three';

const $=id=>document.getElementById(id);
const seattle={timeZone:'America/Los_Angeles'};
const day=new Intl.DateTimeFormat('en-US',{...seattle,weekday:'long',month:'long',day:'numeric'});
const time=new Intl.DateTimeFormat('en-US',{...seattle,hour:'numeric',minute:'2-digit',hour12:true});

export function iMac(camera,meshes,holdView,queue,reduce){
 const panel=$('mac'),view=$('macView'),guess=$('macGuess'),result=$('macResult');
 let screen;
 const ray=new T.Raycaster(),point=new T.Vector2();
 function hit(e){
   const {x,y,z}=camera.position;
   if(y<2.8||x< -2.67||x>0||z< -8.69||z> -4.45)return false;
   screen??=meshes.find(m=>m.name==='Office bedroom | iMac enclosure'&&m.material.uniforms.id.value===176);
   if(!screen?.visible)return false;
   ray.setFromCamera(point.set(e.clientX/innerWidth*2-1,1-2*e.clientY/innerHeight),camera);
   ray.far=5;
   const target=ray.intersectObject(screen,false)[0];
   if(!target)return false;
   // The desk chair and sculpture can obscure part of the display.
   ray.far=target.distance-.002;
   return !meshes.some(m=>m.visible&&m.userData.group===10&&m!==screen&&ray.intersectObject(m,false).length);
 }
 function photoHit(e){
   // Normalized display bounds in the saved 3:2 desk view, inside any letterbox.
   const rect=$('photo').getBoundingClientRect(),h=Math.min(rect.height,rect.width/1.5);
   const u=.5+(e.clientX-rect.left-rect.width/2)/(1.5*h);
   const v=.5+(e.clientY-rect.top-rect.height/2)/h;
   return u>.397&&u<.55&&v>.32&&v<.45;
 }

 let timer,shake;
 function clock(){
   const now=new Date();
   $('macDay').textContent=day.format(now);
   $('macTime').textContent=time.formatToParts(now).filter(p=>p.type!=='dayPeriod').map(p=>p.value).join('').trim();
 }
 function fit(){
   const h=window.visualViewport?.height||innerHeight;
   view.style.height=h+'px';
   view.classList.toggle('compact',h<530);
 }
 function clear(){
   guess.value='';result.textContent='';shake?.cancel();
 }
 function open(){
   if(panel.open)return;
   holdView();clear();
   // Show the desk texture immediately while the full-screen photo loads.
   const layers=['assets/imac-wallpaper.jpg','assets/textures/176.jpg'];
   $('macWallpaper').style.backgroundImage=layers.map(file=>'url("'+(window.tourFiles?.[file]||file)+'")').join(',');
   clock();timer=setInterval(clock,1000);
   panel.showModal();guess.focus({preventScroll:true});fit();
   window.visualViewport?.addEventListener('resize',fit);
 }
 panel.onclose=()=>{
   clearInterval(timer);window.visualViewport?.removeEventListener('resize',fit);
   clear();queue();
 };
 // A prop, with no form, identity or credential check. Insert only dots,
 // including when a phone keyboard commits a whole word in one event.
 guess.onbeforeinput=e=>{
   if(!e.inputType?.startsWith('insert')||!e.cancelable)return;
   e.preventDefault();
   const room=64-guess.value.length+guess.selectionEnd-guess.selectionStart;
   guess.setRangeText('•'.repeat(Math.min(room,e.data?.length||1)),guess.selectionStart,guess.selectionEnd,'end');
   result.textContent='';
 };
 guess.oninput=()=>{
   if(/[^•]/.test(guess.value))guess.value='•'.repeat(Math.min(64,guess.value.length));
   result.textContent='';
 };
 guess.onpaste=guess.ondrop=e=>e.preventDefault();
 function reject(){
   clear();guess.focus({preventScroll:true});
   result.textContent='Incorrect password. Try again.';
   if(!reduce.matches)shake=$('macEntry').animate(
     [0,-14,13,-10,8,-5,3,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:360});
 }
 guess.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(!e.repeat)reject()}
 };
 panel.onkeydown=panel.onkeyup=e=>e.stopPropagation();
 $('macBack').onclick=()=>panel.close();
 $('macTry').onclick=reject;
 $('useMac').onclick=open;
 return {open,hit,photoHit,close:()=>panel.close(),get active(){return panel.open}};
}
