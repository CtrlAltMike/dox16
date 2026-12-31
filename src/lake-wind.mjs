import {smooth} from './lake-traffic.mjs';

// Follow the same 24-second patches moving NE at 2.8 m/s as lakeBreeze.
// Average over the footprint rather than responding to individual ripples.
export function breeze(t,p){
 const clock=t+1.2+(p.x+p.z)*Math.SQRT1_2/2.8;
 const event=Math.floor((clock+2)/24);
 const fract=x=>x-Math.floor(x);
 const a=fract(71.4*.1031),b=fract(event*.1031);
 const dot=a*(b+33.33)+b*(a+33.33)+a*(a+33.33);
 const seed=fract((a+b+2*dot)*(a+dot));
 const age=clock-event*24-4.7*seed;
 return {age,power:.42+.39*seed,seed,clock};
}

// Relative wind speed at the sails. Match the front and trailing edge
// in swell.glsl. Smaller variations travel through the gaps between gusts.
export function sailWind(t,p){
 const {age,seed,clock}=breeze(t,p);
 const front=smooth(.7,3.8,age)*(1-smooth(5.4+seed,10.9+2*seed,age));
 const variation=.055*Math.sin(.61*clock+.31*t)+.043*Math.sin(1.12*clock-.16*t);
 return .93+variation+(.31+.14*seed)*front;
}

// Each sailing boat carries its own momentum. Pressure rises with wind
// speed squared. The keel rights the boat on a damped spring, while the
// hull takes several seconds to accelerate and longer to coast down.
export function sailResponse(){
 const state={pressure:0,drive:0};
 let rate=0,thrust=0;
 return function advance(dt,wind,spread,intoWind=0){
   if(!spread||wind===null){
     state.pressure=rate=thrust=state.drive=0;
     return state;
   }
   const pressure=wind*wind-1;
   // Carry way through a tack. As the bow comes into the wind the
   // sails lose drive, even if a stronger gust is crossing the boat.
   const luff=smooth(.8,.995,intoWind);
   const target=spread*((1-luff)*.105*Math.tanh(3.8*(wind-1))-.16*luff);
   // Short steps keep the spring stable on slow displays.
   const steps=Math.max(1,Math.ceil(dt*60)),h=dt/steps;
   for(let i=0;i<steps;i++){
     rate+=(6*(pressure-state.pressure)-3.1*rate)*h;
     state.pressure+=rate*h;
     thrust+=(target-thrust)*(1-Math.exp(-h/.7));
     const inertia=thrust>state.drive?2.6:4;
     state.drive+=(thrust-state.drive)*(1-Math.exp(-h/inertia));
   }
   return state;
 };
}

// The shore camera follows a straight pass on the traffic timetable.
// Integrate only the extra distance sailed, leaving all other lanes alone.
export function sailingPass(){
 const respond=sailResponse();
 let offset=0;
 return function adjust(track,dt,t){
   if(!track.visibility)offset=0;
   const wind=t===null?null:sailWind(t,{x:track.x+offset,z:track.z});
   const {pressure,drive}=respond(dt,wind,track.visibility);
   offset+=dt*track.v*drive;
   track.x+=offset*track.visibility;
   track.v*=1+drive;
   track.power*=1+drive;
   track.pressure=pressure;
 };
}
