import * as T from 'three';
import {needleSite,showDeck} from './landmarks.js';
import {fireworks} from './fireworks.js';
import {showAudio} from './firework-audio.js';

const $=id=>document.getElementById(id);
const two=n=>String(n).padStart(2,'0');
const site=needleSite(0),aim=needleSite(152),span=441;
const bearing=Math.atan2(showDeck.x-site.x,showDeck.z-site.z);

// Only the direct link and an explicit view selection move the visitor.
export function showFraming(view,close){
   const distance=Math.hypot(view.position.x-site.x,view.position.z-site.z);
   const half=close?Math.max(span,304/view.aspect)*.5/distance:
      T.MathUtils.clamp(view.aspect*.358,.45,.72)/view.aspect;
   view.fov=T.MathUtils.radToDeg(2*Math.atan(half));
}
export function showPosition(view,close){
   view.position.copy(showDeck);
   if(close)view.lookAt(aim);
   else view.rotation.set(.012,bearing+.207,0,'YXZ');
   view.zoom=1;
   showFraming(view,close);
   view.updateProjectionMatrix();
}

function clock(t){
   const second=Math.floor(t);
   const before=second<0;
   $('showDate').textContent=before?'December 31':'January 1';
   const hour=Math.floor(second/3600)%12||12;
   $('showTime').textContent=before?'11:59:'+two(60+second):
      hour+':'+two(Math.floor(second/60)%60)+':'+two(second%60);
   $('meridiem').textContent=before?'PM':second%86400<43200?'AM':'PM';
   $('greeting').textContent=second>=0&&second<6?'Happy New Year!':'';
}

// The tour camera still draws the room, windows and waterfront. This
// offscreen camera only collects light from the world-space particles.
// Its eye follows the visitor while the launch sites stay on the Needle.
function emission(renderer,env){
   const {points,sample,reports,end}=fireworks();
   points.position.copy(site);
   points.rotation.y=bearing;
   const lens=new T.PerspectiveCamera(10,1,1,4000);
   const light=new T.WebGLRenderTarget(1,1,{
      generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false
   });
   const clear=new T.Color();
   function render(view,t,calm){
      env.calm.value=Number(calm);
      env.seconds.value=t;
      env.sparks.value=null;
      if(t<0||t>=end)return;
      const size=Math.min(1536,Math.max(768,renderer.domElement.height));
      light.setSize(size,size);
      lens.position.copy(view.position);
      lens.lookAt(aim);
      lens.fov=T.MathUtils.radToDeg(2*Math.atan(.5*span/lens.position.distanceTo(aim)));
      lens.updateProjectionMatrix();
      lens.updateMatrixWorld();
      env.sparkVP.value.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse);
      const pixels=size*lens.projectionMatrix.elements[5];
      env.focusLod.value=Math.log2(pixels/(renderer.domElement.height*view.projectionMatrix.elements[5]));
      env.lod.value=Math.log2(size/span*.5);
      sample(t,pixels*.5,calm);
      renderer.getClearColor(clear);
      const alpha=renderer.getClearAlpha();
      renderer.setRenderTarget(light);
      renderer.setClearColor(0,0);
      renderer.render(points,lens);
      renderer.setRenderTarget(null);
      renderer.setClearColor(clear,alpha);
      env.sparks.value=light.texture;
   }
   return {render,reports,dispose(){
      env.sparks.value=null;
      light.dispose();points.geometry.dispose();points.material.dispose();
   }};
}

export function newYear({renderer,env,reduce,changed}){
   Object.assign(env,{
      nye:{value:false},sparks:{value:null},seconds:{value:-15},calm:{value:0},
      extent:{value:new T.Vector2(span,span)},lod:{value:0},
      sparkVP:{value:new T.Matrix4()},focusLod:{value:0}
   });
   const sound=showAudio($('yearSound'));
   let show,start,hiddenAt,lastSecond,t;
   function replay(){
      sound.stop();
      start=null;hiddenAt=null;
      lastSecond=t=-15;
      clock(t);
   }
   function open(){
      if(show)return;
      show=emission(renderer,env);
      sound.open(show.reports);
      replay();
      env.nye.value=true;
      document.body.classList.add('celebrating');
      $('midnight').hidden=false;
      changed();
   }
   function close(){
      if(!show)return;
      sound.close();
      show.dispose();show=null;
      env.nye.value=false;
      $('midnight').hidden=true;
      $('greeting').textContent='';
      document.body.classList.remove('celebrating');
      changed();
   }
   // Keep time even during menu, room changes, pickups and guided walks.
   // Hiding the document and graphics interruptions pause audio and visuals together.
   function advance(now,view){
      if(start===null)start=now;
      t=Math.round((now-start-15000)*1000)/1e6;
      sound.sync(t,view,env.interior.value);
      if(Math.floor(t)!==lastSecond){
         clock(t);lastSecond=Math.floor(t);
      }
      if(t>=0&&t<6)$('greeting').style.opacity=Math.min(1,t*2,6-t);
   }
   function syncVisibility(){
      if(!show)return;
      if(document.hidden||renderer.getContext().isContextLost()){
         if(hiddenAt!==null)return;
         hiddenAt=performance.now();sound.stop();
      }else if(hiddenAt!==null){
         if(start!==null)start+=performance.now()-hiddenAt;
         hiddenAt=null;
      }
   }
   document.addEventListener('visibilitychange',syncVisibility);
   renderer.domElement.addEventListener('webglcontextlost',()=>{syncVisibility();show?.dispose()});
   renderer.domElement.addEventListener('webglcontextrestored',syncVisibility);
   $('replayYear').onclick=()=>{sound.unlock();replay();};
   $('endYear').onclick=close;
   return {open,close,advance,render(view){show.render(view,t,reduce.matches);},
      get active(){return !!show;}};
}
