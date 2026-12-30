import {resource} from './resources.js';

// The keys, bell and fireworks remain independent of the lake mix.
export function dockSound(button){
 let audio,mix,lap,tone,wood,creak,loading;
 let enabled=true,armed=true,lastCreak=-Infinity,nextMix=0;
 const set=(param,value,time=.32)=>param.setTargetAtTime(value,audio.currentTime,time);
 function label(){
   button.textContent=enabled?'Lake sounds on':'Lake sounds off';
   button.setAttribute('aria-pressed',String(enabled));
 }
 function unlock(e){
   if(!enabled||e?.target===button||document.hidden||(audio?.state==='running'&&loading))return;
   try{
     if(!audio){
       audio=new AudioContext();
       mix=audio.createGain();mix.gain.value=0;mix.connect(audio.destination);
       tone=audio.createBiquadFilter();tone.type='lowpass';tone.Q.value=-1;tone.connect(mix);
       lap=audio.createGain();lap.gain.value=0;lap.connect(tone);
       wood=audio.createStereoPanner();wood.connect(tone);
     }
     audio.resume().catch(()=>{});
     if(loading)return;
     loading=true;
     const decode=async name=>audio.decodeAudioData((await resource('assets/'+name+'.wav')).buffer);
     decode('lapping').then(buffer=>{
       const source=audio.createBufferSource();
       source.buffer=buffer;source.loop=true;
       source.connect(lap);source.start(0,Math.random()*buffer.duration);
     }).catch(()=>{
       loading=enabled=false;label();button.textContent='Retry lake sounds';
     });
     decode('dock-creak').then(buffer=>{creak=buffer}).catch(()=>{});
   }catch{
     enabled=false;label();button.textContent='Retry lake sounds';
   }
 }
 // Wait for a gesture so that the initial scene never depends on audio.
 for(const event of ['click','keydown','pointerup'])window.addEventListener(event,unlock,true);
 button.onclick=()=>{
   enabled=!enabled;label();
   if(enabled)unlock();
   else if(mix)set(mix.gain,0,.055);
 };
 document.addEventListener('visibilitychange',()=>{
   if(!audio)return;
   if(document.hidden)audio.suspend().catch(()=>{});
   else if(enabled)unlock();
 });
 label();
 function update(t,view,inside,{wind,wake},audible,quiet){
   if(!audio||!enabled||document.hidden||t<nextMix)return;
   nextMix=t+100;
   const {x,y,z}=view.position;
   const distance=Math.hypot(x-1.58,z+5.13);
   const near=1/(1+.065*distance);
   const upper=y>3;
   set(mix.gain,audible?(quiet ? .23 : 1)*(1-.64*inside)*(upper ? .74 : 1):0,.18);
   set(tone.frequency,10000-8260*inside);
   // The doorway blend reaches its midpoint at the sill. Fade out just
   // the water there, leaving the occasional muffled timber creak intact.
   if(inside>=.5)set(lap.gain,0,.09);
   else set(lap.gain,(.28+.12*near)*(.97+wind*.42+wake*.83));
   // One strain on the rising swell. A gust alone never triggers it.
   if(wake<.08)armed=true;
   if(!armed||wake<.44)return;
   armed=false;
   if(!creak||!audible||audio.state!=='running'||t-lastCreak<24000)return;
   lastCreak=t;
   const right=view.matrixWorld.elements;
   wood.pan.value=.75*((1.58-x)*right[0]+(-5.13-z)*right[2])/Math.max(1,distance);
   const joint=audio.createBufferSource(),gain=audio.createGain();
   gain.gain.value=(.37+.19*wake)*near;
   joint.buffer=creak;
   joint.playbackRate.value=.93+Math.random()*.27;
   joint.connect(gain).connect(wood);joint.start();
 }
 // A short starter spin, then a three-cylinder diesel picking up under
 // load. Fade into the lake as the sails fill. Use the lake mute control.
 let motor,throttle;
 update.stopEngine=()=>{
   if(!motor)return;
   set(throttle.gain,0,.045);
   motor.stop(audio.currentTime+.22);motor=null;
 };
 update.startEngine=()=>{
   if(!enabled||!audio||document.hidden)return;
   update.stopEngine();
   const rate=audio.sampleRate,buffer=audio.createBuffer(1,rate*9,rate);
   const out=buffer.getChannelData(0);
   let phase=0,air=0;
   for(let i=0;i<out.length;i++){
     const t=i/rate,fire=Math.min(1,Math.max(0,(t-.46)*8));
     const hz=5+fire*(16+10*Math.min(1,t/3)+.43*Math.sin(7*t));
     phase+=2*Math.PI*hz/rate;
     air=.88*air+.12*(Math.random()*2-1);
     const stroke=Math.pow(.5+.5*Math.cos(phase),4);
     const rumble=.34*Math.sin(phase*3)+.22*Math.sin(phase*4)+air*1.8;
     const starter=(1-fire)*(.13*Math.sin(phase*37)+.6*air);
     const fade=Math.min(1,t*50,(9-t)/5);
     out[i]=.115*fade*(starter+fire*rumble*(.42+stroke));
   }
   motor=audio.createBufferSource();motor.buffer=buffer;
   throttle=audio.createGain();
   motor.connect(throttle).connect(mix);motor.start();
 };
 update.stop=()=>{
   enabled=false;
   if(audio)audio.close().catch(()=>{});
 };
 return update;
}
