import * as T from 'three';
import {needleSite,showDeck} from './landmarks.js';
import {fireworks} from './fireworks.js';
import {showAudio} from './firework-audio.js';
import common from './boat.glsl';
import wakes from './swell.glsl';
import lake from './water.glsl';
import night from './midnight.glsl';

const $=id=>document.getElementById(id);
const two=n=>String(n).padStart(2,'0');

// The readout and every launch share the same elapsed time, including
// across a slow frame, a replay, a screen rotation or a background tab.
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

function lakeView(renderer,env,skyline,cacheDeck){
   // Stand on the planks between the living room windows and swim ladder.
   // The close-up doubles as a high-resolution light map for the wide view.
   const deck=new T.PerspectiveCamera(40,1,.025,800);
   deck.position.copy(showDeck);
   const camera=new T.PerspectiveCamera(10,1,1,4000);
   camera.position.copy(deck.position);
   const site=needleSite(0),delta=camera.position.clone().sub(site);
   const distance=Math.hypot(delta.x,delta.z);
   const {points,sample,reports}=fireworks();
   points.position.copy(site);
   points.rotation.y=Math.atan2(delta.x,delta.z);
   const light=new T.WebGLRenderTarget(1,1,{
      generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false
   });
   const uniforms={
      ...env,isNight:{value:1},blueHour:{value:0},horizon:{value:skyline},
      elevatorHeight:{value:0},secondary:{value:0},interior:{value:0},
      sparks:{value:light.texture},seconds:{value:-15},calm:{value:0},
      rayTransform:{value:new T.Matrix4()},extent:{value:new T.Vector2()},
      horizonUV:{value:new T.Vector2()},lod:{value:0},timer:{value:0},
      sparkVP:{value:new T.Matrix4()},focusLod:{value:0}
   };
   const program=(defines,fragmentShader)=>new T.ShaderMaterial({
      uniforms,depthWrite:false,depthTest:false,defines,
      vertexShader:`
         uniform mat4 rayTransform;
         varying vec3 wp;
         varying vec2 coords;
         void main(){
            coords=uv;
            wp=(rayTransform*vec4(position.xy,0.,1.)).xyz;
            gl_Position=vec4(position.xy,0.,1.);
         }`,
      fragmentShader
   });
   const wide=program({NEW_YEAR:1,DECK_SHOW:1},common+wakes+night+lake);
   const tight=program({NEW_YEAR:1},common+night);
   const background=new T.Mesh(new T.PlaneGeometry(2,2),wide);
   background.frustumCulled=false;
   let closeup=false;
   const size=new T.Vector2();
   function resize(){
      renderer.getDrawingBufferSize(size);
      const ratio=Math.min(1,Math.sqrt(2350000/(size.x*size.y)));
      light.setSize(Math.ceil(size.x*ratio),Math.ceil(size.y*ratio));
      camera.aspect=size.x/size.y;
      const span=Math.max(441,304/camera.aspect);
      camera.fov=T.MathUtils.radToDeg(2*Math.atan(.5*span/distance));
      camera.lookAt(needleSite(span*.345));
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      uniforms.extent.value.set(span*camera.aspect,span);
      const center=site.clone().project(camera);
      uniforms.horizonUV.value.set(.5+.5*center.x,.5+.5*center.y);
      uniforms.lod.value=Math.log2(light.height/span*.5);
      uniforms.sparkVP.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);

      // Keep the deck at the left edge on phones and leave open water
      // under the Needle for the reflections, including in landscape.
      deck.aspect=camera.aspect;
      const halfWidth=T.MathUtils.clamp(deck.aspect*.358,.45,.72);
      deck.fov=T.MathUtils.radToDeg(2*Math.atan(halfWidth/deck.aspect));
      deck.rotation.set(.012,Math.atan2(delta.x,delta.z)+.207,0,'YXZ');
      deck.updateProjectionMatrix();
      deck.updateMatrixWorld();
      uniforms.focusLod.value=Math.log2(light.height*camera.projectionMatrix.elements[5]/
         (size.y*deck.projectionMatrix.elements[5]));
      cacheDeck(deck);
   }
   const clear=new T.Color();
   function render(seconds,calm){
      if(size.x!==renderer.domElement.width||size.y!==renderer.domElement.height)resize();
      uniforms.seconds.value=seconds;
      uniforms.timer.value=calm?0:seconds+15;
      uniforms.calm.value=calm?1:0;
      sample(seconds,light.height*.5*camera.projectionMatrix.elements[5],calm);
      renderer.getClearColor(clear);
      const alpha=renderer.getClearAlpha();
      renderer.setRenderTarget(light);
      renderer.setClearColor(0,0);
      renderer.render(points,camera);
      renderer.setRenderTarget(null);
      renderer.setClearColor(clear,alpha);
      const view=closeup?camera:deck;
      uniforms.rayTransform.value.extractRotation(view.matrixWorld).multiply(view.projectionMatrixInverse);
      background.material=closeup?tight:wide;
      renderer.render(background,view);
   }
   return {render,reports,toggle(){closeup=!closeup;return closeup;},dispose(){
      light.dispose();background.geometry.dispose();wide.dispose();tight.dispose();
      points.geometry.dispose();points.material.dispose();
   }};
}

export function newYear({renderer,env,skyline,cacheDeck,reduce,resume}){
   const dialog=$('midnight');
   const sound=showAudio($('yearSound'));
   let view,start,hiddenAt,lastSecond;
   function replay(){
      sound.stop();
      start=null;
      hiddenAt=null;
      lastSecond=-15;
      clock(-15);
   }
   function open(){
      if(!view){
         view=lakeView(renderer,env,skyline,cacheDeck);
         sound.open(view.reports);
         $('yearLens').textContent='Close-up';
         document.body.classList.add('celebrating');
         dialog.showModal();
      }
      replay();
   }
   function close(){
      if(!view)return;
      sound.close();
      dialog.close();
      document.body.classList.remove('celebrating');
      view.dispose();view=null;
      resume();
   }
   function paint(now){
      if(start===null)start=now;
      // Subtract the deadline before converting to seconds. Round out
      // floating-point noise in the browser's millisecond timestamps.
      const t=Math.round((now-start-15000)*1000)/1e6;
      sound.sync(t);
      if(Math.floor(t)!==lastSecond){
         clock(t);lastSecond=Math.floor(t);
      }
      if(t>=0&&t<6)$('greeting').style.opacity=Math.min(1,t*2,6-t);
      view.render(t,reduce.matches);
   }
   document.addEventListener('visibilitychange',()=>{
      if(!view)return;
      if(document.hidden){
         hiddenAt=performance.now();
         sound.stop();
      }
      else if(start!==null&&hiddenAt!=null)start+=performance.now()-hiddenAt;
   });
   $('replayYear').onclick=()=>{sound.unlock();replay();};
   $('yearLens').onclick=()=>{$('yearLens').textContent=view.toggle()?'Deck view':'Close-up';};
   $('endYear').onclick=close;
   dialog.oncancel=e=>{e.preventDefault();close();};
   return {open,close,paint,get active(){return !!view;}};
}
