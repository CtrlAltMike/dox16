import * as T from 'three';
import {macCode} from './fridge-note.js';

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

 const mail=$('macMail');
 let timer,shake,attempt='';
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
   attempt='';guess.value='';result.textContent='';shake?.cancel();
 }
 function open(){
   if(panel.open)return;
   holdView();clear();
   mail.hidden=true;view.hidden=false;
   panel.setAttribute('aria-label','Dox 16 iMac · Simulated login');
   // Show the desk texture immediately while the full-screen photo loads.
   const layers=['assets/imac-wallpaper.jpg','assets/textures/176.jpg'];
   $('macWallpaper').style.backgroundImage=layers.map(file=>'url("'+(window.tourFiles?.[file]||file)+'")').join(',');
   clock();timer=setInterval(clock,1000);
   panel.showModal();guess.focus({preventScroll:true});fit();
   window.visualViewport?.addEventListener('resize',fit);
 }
 panel.onclose=()=>{
   clearInterval(timer);window.visualViewport?.removeEventListener('resize',fit);
   clear();mail.hidden=true;queue();
 };
 // The field only retains dots. Splice a keyboard edit between the untouched
 // dots on each side, discarding anything outside the puzzle alphabet.
 guess.oninput=()=>{
   const value=guess.value,end=guess.selectionStart;
   const start=value.slice(0,end).match(/^•*/)[0].length;
   const edit=value.slice(start,end).split('').map(c=>macCode.includes(c)?c:'?').join('');
   attempt=attempt.slice(0,start)+edit+attempt.slice(attempt.length-(value.length-end));
   guess.value='•'.repeat(attempt.length);
   guess.setSelectionRange(end,end);
   result.textContent='';
 };
 function unlock(){
   if(attempt===macCode){
     clear();clearInterval(timer);
     view.hidden=true;mail.hidden=false;
     panel.setAttribute('aria-label','Mail · Inbox · 1 message');
     $('santaMessage').scrollTop=0;
     $('santaMessage').focus({preventScroll:true});
     return;
   }
   clear();guess.focus({preventScroll:true});
   result.textContent='Try again. Look for a handwritten clue downstairs.';
   if(!reduce.matches)shake=$('macEntry').animate(
     [0,-14,13,-10,8,-5,3,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:360});
 }
 guess.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(!e.repeat)unlock()}
 };
 panel.onkeydown=panel.onkeyup=e=>e.stopPropagation();
 $('macBack').onclick=()=>panel.close();
 $('mailClose').onclick=()=>panel.close();
 $('macTry').onclick=unlock;
 $('useMac').onclick=open;
 return {open,hit,photoHit,close:()=>panel.close(),get active(){return panel.open}};
}
