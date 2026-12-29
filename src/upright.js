// A small acoustic upright. Tuning belongs to each string, not to the
// keystroke. The soundboard and room are shared by all the hammers.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
function variation(i){
 const x=Math.sin(i*12.9898+56.39)*43758.5453;
 return 2*(x-Math.floor(x))-1;
}
function tuning(note){
 const register=(note-66)/44;
 const cents=-3.5+5.7*variation(note)+7*register**3;
 return 440*2**((note-69+cents/100)/12);
}

export function upright(){
 let audio,bus,felt;
 const voices=new Set();
 function prepare(){
   if(!audio){
     audio=new AudioContext({latencyHint:'interactive'});
     const limiter=audio.createDynamicsCompressor();
     limiter.threshold.value=-12;
     limiter.knee.value=9;
     limiter.ratio.value=5;
     limiter.attack.value=.003;
     limiter.release.value=.21;
     limiter.connect(audio.destination);
     bus=audio.createGain();
     bus.gain.value=.224;
     bus.connect(limiter);

     // A short, soft stereo return. No samples or network requests.
     const room=audio.createConvolver(),rate=audio.sampleRate;
     const impulse=audio.createBuffer(2,Math.floor(rate*.82),rate);
     for(let c=0;c<2;c++){
       const data=impulse.getChannelData(c);
       let v=0;
       for(let i=Math.floor(rate*.011);i<data.length;i++){
         v=.78*v+.22*(2*Math.random()-1);
         data[i]=v*Math.exp(-8*i/data.length);
       }
     }
     room.buffer=impulse;
     const send=audio.createGain();
     send.gain.value=.95;
     bus.connect(room).connect(send).connect(limiter);
     felt=audio.createBuffer(1,Math.floor(rate*.09),rate);
     const noise=felt.getChannelData(0);
     for(let i=0;i<noise.length;i++)noise[i]=(2*Math.random()-1)*Math.exp(-6*i/noise.length);
   }
   if(audio.state!=='running')return audio.resume();
 }
 function hammer(out,at,frequency,strength){
   const tap=audio.createBufferSource(),filter=audio.createBiquadFilter(),level=audio.createGain();
   tap.buffer=felt;
   filter.type='lowpass';filter.frequency.value=frequency;
   level.gain.value=strength;
   tap.connect(filter).connect(level).connect(out);
   tap.start(at);
 }
 function strike(note,strength){
   if(!bus)return;
   const now=audio.currentTime;
   // Fade the previous strike on a repeat. Limit the number of
   // ringing strings during long, sustained glissandi.
   for(const v of voices)if(v.note===note)v.stop(.023);
   if(voices.size>=16)voices.values().next().value.stop(.018);
   const out=audio.createStereoPanner(),damper=audio.createGain();
   out.pan.value=(note-64)*.009;
   damper.connect(out).connect(bus);
   const freq=tuning(note),high=clamp((note-29)/74,0,1);
   const decay=2.2*2**(-(note-42)/29);
   const start=now+.002, end=start+Math.min(13,decay*7);
   const strings=[];
   const voice={note,stop(time){
     if(!voices.delete(voice))return;
     const release=Math.max(audio.currentTime,start+.04);
     damper.gain.setTargetAtTime(0,release,time);
     for(const s of strings)s.stop(release+time*7);
   }};
   voices.add(voice);
   hammer(out,start,1060+high*1250,1.7*strength);
   // Short soundboard resonances excited by the hammer impact.
   for(const f of [118,272,520,974]){
     const mode=audio.createOscillator(),gain=audio.createGain();
     mode.frequency.value=f+12*variation(note+f);
     gain.gain.setValueAtTime(.0001,start);
     gain.gain.exponentialRampToValueAtTime(.196*strength,start+.003);
     gain.gain.exponentialRampToValueAtTime(.0001,start+.128);
     mode.connect(gain).connect(damper);
     mode.start(start);mode.stop(start+.14);
   }

   // One wound bass string, then pairs and treble trichords. The
   // fundamental and low partials beat slowly against their neighbours.
   const width=(2.55+1.05*variation(note+37))*(1.55-high);
   const offsets=note<32?[0]:note<45?[0,width]:[0,-width,width*.84];
   const stiffness=.00028+.00065*(1-high)**6+.0031*high**6;
   const brightness=.8+strength*.81;
   const volume=strength*(.80+.22*high);
   for(let k=1;k<=22;k++){
     const hz=freq*k*Math.sqrt((1+stiffness*k*k)/(1+stiffness));
     if(hz>=Math.min(12800,audio.sampleRate*.45))break;
     // Hammer position suppresses every eighth mode. Keep the wound
     // bass rich in overtones even on small speakers.
     const mode=Math.abs(Math.sin(k*Math.PI/8.16));
     const power=k===1?.51+.55*high:
       2*mode*(1+.24*variation(note*61+k))*Math.exp(-hz/(3850*brightness))/k**(.76+.42*high);
     if(power<.002)continue;
     const life=decay/(1+.115*(k-1)**1.34);
     const count=k<=7?offsets.length:1;
     for(let j=0;j<count;j++){
       const osc=audio.createOscillator(),env=audio.createGain();
       osc.frequency.value=hz*2**(offsets[j]/1200);
       const peak=volume*power*(j===0?1:.35)/(1+.35*(count-1));
       const t=start+j*.000062+.0005*(1+variation(k*143+note)),attack=t+.001+(.0031-.002*high)/k;
       const knee=attack+Math.min(.135,.9*life,.54/k);
       const tail=Math.min(end,knee+life*6);
       env.gain.setValueAtTime(0,t);
       env.gain.linearRampToValueAtTime(peak,attack);
       env.gain.exponentialRampToValueAtTime(peak*(k===1?.64:k===2?.5:.59/k**.4),knee);
       env.gain.exponentialRampToValueAtTime(peak*.00045,tail);
       osc.connect(env).connect(damper);
       if(strings.length===0)osc.onended=()=>voices.delete(voice);
       strings.push(osc);
       osc.start(t);osc.stop(tail);
     }
   }
 }
 function damp(note){
   // The top of an upright has no felt dampers.
   for(const voice of voices)if(voice.note===note&&note<89)
     voice.stop(.041+.057*clamp((63-note)/42,0,1));
 }
 return {prepare,strike,damp,quiet(){for(const voice of voices)voice.stop(.022)}};
}
