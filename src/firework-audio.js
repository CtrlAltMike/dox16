import {needleSite,showDeck} from './landmarks.js';

// Still winter air, 5 °C. The fireworks' local +z points at the deck.
// Looking through the telephoto lens doesn't move the listener.
const speed=Math.sqrt(1.4*287.05*(273.15+5));
const site=needleSite(0);
const delta=showDeck.clone().sub(site);
const range=Math.hypot(delta.x,delta.z);
export function arrival({time,x,y,z}){
   return time+Math.hypot(x,y-delta.y,range-z)/speed;
}

// The stereo sample reel contains two launch reports, two aerial breaks
// and a distant crackle, with each attack trimmed to its cue. Render once
// at the reel's sample rate, sharing the same mix with the film export.
export function mixFireworks(reports,samples,rate){
   const length=Math.ceil((Math.max(...reports.map(arrival))+5)*rate);
   const channels=[new Float32Array(length),new Float32Array(length)];
   for(const [index,event] of reports.entries()){
      const {kind,size,x}=event;
      const seed=Math.sin((index+1)*123.45);
      const big=kind==='burst',curtain=kind==='curtain';
      const offset=curtain?9:big?(seed<0?3:6):(seed<0?0:1.5);
      const duration=curtain?2.5:big?3:1.5;
      const pitch=curtain?.86:big?.78-.009*(size-28)+.065*seed:.58+.14*seed;
      const level=curtain?.038:big?.32*(size/30):.052*(size/75);
      const pan=.14+x/range;
      const start=Math.round(arrival(event)*rate);
      for(let side=0;side<2;side++){
         const gain=level*(1+(side?pan:-pan));
         const input=samples[side],out=channels[side];
         const end=Math.round((offset+duration)*rate)-1;
         for(let i=start,s=offset*rate;s<end;i++,s+=pitch){
            const j=Math.floor(s);
            out[i]+=gain*(input[j]+(s-j)*(input[j+1]-input[j]));
         }
      }
   }
   for(const channel of channels){
      for(let i=0;i<length;i++)channel[i]=.84*Math.tanh(1.65*channel[i]);
   }
   return channels;
}

async function soundtrack(reports){
   const response=await fetch(window.fireworkSamples||'assets/fireworks.wav');
   if(!response.ok)throw Error('Missing firework samples');
   const rate=22050;
   const decoder=new OfflineAudioContext(2,1,rate);
   const reel=await decoder.decodeAudioData(await response.arrayBuffer());
   const mix=mixFireworks(reports,[reel.getChannelData(0),reel.getChannelData(1)],rate);
   const buffer=decoder.createBuffer(2,mix[0].length,rate);
   mix.forEach((channel,i)=>buffer.copyToChannel(channel,i));
   return buffer;
}

export function showAudio(button){
   let context,level,track,loading,voice,midnight,muted=false;
   let travel,pan,windowFilter,attenuation;
   const direction=site.clone(),right=site.clone();
   // Start the mixed reel early by this amount so that a listener moving
   // closer to the Needle can hear it sooner than on the reference deck.
   const lead=.4;
   function updateButton(){
      const on=!muted&&context.state==='running';
      button.querySelector('span').textContent=on?'Mute':'Enable sound';
      button.title=on?'Mute fireworks':'Hear the fireworks about 7½ seconds after each flash';
      button.setAttribute('aria-label',on?'Mute fireworks':'Enable firework sound');
      button.classList.toggle('audible',on);
   }
   function unlock(){
      if(context&&!muted&&context.state!=='running')context.resume().catch(updateButton);
   }
   function open(reports){
      try{
         if(!context){
            context=new AudioContext();
            level=context.createGain();
            pan=context.createStereoPanner();
            windowFilter=context.createBiquadFilter();
            windowFilter.type='lowpass';
            windowFilter.Q.value=-3;
            attenuation=context.createGain();
            pan.connect(windowFilter).connect(attenuation).connect(level);
            level.connect(context.destination);
            context.onstatechange=updateButton;
         }
         unlock();
         updateButton();
         button.hidden=false;
         if(!loading)loading=soundtrack(reports).then(buffer=>{track=buffer;}).catch(error=>{
            console.warn('Firework audio unavailable',error);
            loading=null;
            button.hidden=true;
         });
      }catch{
         // Keep the visual show usable in browsers without Web Audio.
         button.hidden=true;
      }
   }
   function stop(){
      if(!voice)return;
      voice.stop();
      voice.disconnect();
      travel.disconnect();
      voice=null;
   }
   function sync(t,view,inside){
      if(!track||context.state!=='running'||t>=track.duration)return;
      const now=context.currentTime;
      direction.subVectors(site,view.position);
      const delay=lead+(direction.length()-delta.length())/speed;
      right.set(1,0,0).applyQuaternion(view.quaternion);
      // Remove the reel's original deck bias and follow the listener's head.
      pan.pan.setTargetAtTime(.62*right.dot(direction.normalize())-.14,now,.065);
      windowFilter.frequency.setTargetAtTime(16000*(.105**inside),now,.13);
      attenuation.gain.setTargetAtTime(1-.32*inside,now,.13);
      t+=lead;
      // A suspended audio device can resume later than the visual clock.
      // Seek into the existing tail instead of playing overdue launches.
      if(voice&&Math.abs(now-midnight-t)<.15){
         travel.delayTime.setTargetAtTime(delay,now,.085);
         return;
      }
      stop();
      if(t>=track.duration)return;
      midnight=now-t;
      voice=context.createBufferSource();
      voice.buffer=track;
      travel=context.createDelay(1);
      travel.delayTime.value=delay;
      voice.connect(travel).connect(pan);
      voice.start(Math.max(now,midnight),Math.max(0,t));
   }
   button.onclick=()=>{
      muted=!muted&&context.state==='running';
      level.gain.setTargetAtTime(muted?0:1,context.currentTime,.012);
      unlock();
      updateButton();
   };
   return {open,sync,stop,unlock,close(){
      stop();
      if(context?.state==='running')context.suspend().catch(()=>{});
   }};
}
