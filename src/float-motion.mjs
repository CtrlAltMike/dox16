import * as T from 'three';
import {mooringWeights} from './mooring-fit.mjs';
import {smooth,tinuvielIndex} from './lake-traffic.mjs';

// Metres in the lake scene. Both pivots sit at the waterline.
const home=new T.Vector3(-4.34,-.5212,-4.17);
const pier=new T.Vector3(1.58,-.5212,-5.13);
const tau=2*Math.PI;
const bridge=x=>smooth(.03,.66,x);
const ramp=z=>smooth(77.26,83.4,-z);

// Each pair gives the influence of the pier (vs shore) and the house
// (vs pier). The camera crosses the same joints as the planks below it.
export function dockTethers(geometry,group,name,mat){
 const painter=name==='Tender | Painter and spring line';
 const dock=group===13&&name!=='Dock | Piles';
 const lines=group===14&&!name.startsWith('Waterfront |');
 // The white guide piles are fixed. The white insulators and service
 // panels on the utility poles use the same finish but ride the pier.
 const walk=group===15&&(mat!==19||name==='Pier | Shore leads and conduit');
 const mooring=name==='Mooring | Cleats, spring lines and hawsers';
 const nearby=group>=16&&group<=18&&[20,32,119,124].includes(mat);
 if(!dock&&!lines&&!walk&&!painter&&!nearby)return false;
 const link=name==='Dock | Approach bridge'||name==='Dock | Stringers, floats and bridge pins'||
    (lines&&!name.startsWith('Utility | Shore trunks'));
 const pos=geometry.attributes.position;
 const weights=new T.BufferAttribute(new Uint8Array(pos.count*2),2,true);
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getZ(i);
   if(mooring){
     weights.setXY(i,...mooringWeights(mat,i,x));
     continue;
   }
   if(nearby||name==='Pier | Shore leads and conduit'&&(mat===39||mat===127)){
     // The approach boards, tie-downs and service lines on both sides
     // hinge at the moving pier. Keep the house ends in the lake frame.
     const low=nearby?1-smooth(.095,.37,pos.getY(i)):1;
     const atPier=low*smooth(.30,.65,x)*(1-smooth(2.50,2.89,x));
     weights.setXY(i,atPier*(1-ramp(z)),0);
     continue;
   }
   let house=painter?smooth(-9.13,-8.81,x):link?1-bridge(x):0;
   // Keep the fenders rigid between the two hulls. Only the short
   // section of cord outboard of the deck needs to flex.
   if(painter&&mat===19)house=.5;
   if(painter&&mat===56)house=.5+.5*smooth(-8.986,-8.929,x);
   weights.setXY(i,painter?0:1-ramp(z),house);
 }
 geometry.setAttribute('tether',weights);
 return true;
}

// The water shader's Kelvin wedge keeps travelling after the hull disappears.
// Return the time since the centre of that wave train crossed this float.
export function wakeAge({x,z,v},point){
 const aft=(x-point.x)*Math.sign(v);
 return (aft+3-Math.sqrt(8)*Math.abs(z-point.z))/Math.abs(v);
}

// Follow the same 24-second patches moving NE at 2.8 m/s as lakeBreeze.
// Average over the footprint rather than responding to individual ripples.
function breeze(t,p){
 const clock=t+1.2+(p.x+p.z)*Math.SQRT1_2/2.8;
 const event=Math.floor((clock+2)/24);
 const fract=x=>x-Math.floor(x);
 const a=fract(71.4*.1031),b=fract(event*.1031);
 const dot=a*(b+33.33)+b*(a+33.33)+a*(a+33.33);
 const seed=fract((a+b+2*dot)*(a+dot));
 const age=clock-event*24-4.7*seed;
 return [age,.42+.39*seed];
}

// Sample at each hull's current position. The wave normal (dx,dz) lets
// a turning boat take the same crest on the beam or over the bow.
function waveTrains(p,t,traffic,night,train,wash,exclude){
 const [age,power]=breeze(t,p);
 const wind=train({age,strength:power,period:4.65+.53*power,wind:true,
   dx:-Math.SQRT1_2,dz:-Math.SQRT1_2,direction:1});
 let wake=0;
 if(!night){
   for(const boat of traffic.boats){
     if(boat===exclude||!boat.power)continue;
     const fade=1-smooth(460,690,Math.abs(boat.x-p.x));
     const direction=Math.sign(boat.v);
     wake+=train({age:wakeAge(boat,p),strength:boat.power*fade,period:boat.power>.9?3.85:4.35,
       dx:direction/3,dz:Math.sign(p.z-boat.z)*Math.sqrt(8)/3,direction});
   }
   // Match airplaneSwell's 2.6 m/s expanding front from the water runway.
   const x=p.x-T.MathUtils.clamp(p.x,-6,137),z=p.z-315;
   const distance=Math.hypot(x,z),normal=distance||1;
   for(const age of [traffic.swellAge,traffic.lastContact])
     wake+=train({age:age-distance/2.6,strength:.61,period:4.1,
       dx:x/normal,dz:z/normal,direction:-.4});
 }
 // Share the envelope with the sound mix, including the dock's response lag.
 if(wash){wash.wind=wind;wash.wake=Math.min(1,wake)}
}

// Tinuviel responds sooner than the timber floats and keeps rolling for
// a few cycles after a gust. Only the encounter angle depends on course.
// At the dock a passing wake still lifts the hull at zero boat speed.
export function yachtMotion(p,course,t,traffic,night){
 let roll=0,pitch=0,heave=0;
 const x=Math.cos(course),z=Math.sin(course);
 function train({age,strength,period,wind,dx,dz}){
   const u=age-.38;
   const duration=wind?16.7:13;
   if(u<=0||u>=duration)return 0;
   const gain=strength*smooth(0,1.8,u)*(1-smooth(wind?5:3,duration,u));
   const phase=tau*u/(period*.86);
   const beam=x*dz-z*dx,bow=x*dx+z*dz;
   roll+=gain*beam*.047*Math.cos(phase-.45);
   pitch-=gain*bow*.021*Math.cos(phase+.18);
   heave+=gain*.057*Math.sin(phase);
   return gain;
 }
 if(traffic)waveTrains(p,t,traffic,night,train,null,traffic.boats[tinuvielIndex]);
 // Keep combined wakes comfortable aboard, even when crests coincide.
 return {roll:.06*Math.tanh(roll/.06),pitch:.032*Math.tanh(pitch/.032),heave:.09*Math.tanh(heave/.09)};
}

// The camera stays at a fixed point on the hull. A standing observer
// balances out part of each wave, keeping all the heading and sailing heel.
const steady=new T.Euler();
export function yachtAttitude(hull,course,heel,{roll,pitch},gaze){
 hull.rotation.set(heel+roll,-course,pitch,'YZX');
 if(gaze)gaze.setFromEuler(steady.set(heel,-course,0,'YZX')).slerp(hull.quaternion,.56);
}

// A short run of swell, followed by two or three progressively smaller
// oscillations. The broad timber float filters out the faster waves.
function response(p,t,traffic,night,out,wash){
 const dock=p===pier;
 out.set(0,0,0);
 function train({age,strength,direction,period,wind}){
   const duration=wind?9:13;
   const lag=dock ? .32 : .92;
   const u=age-lag;
   if(u<=0||u>=duration)return 0;
   const phase=tau*u/(period*(dock ? .78 : 1));
   const gain=strength*smooth(0,2.6,u)*(1-smooth(3,duration,u));
   out.y+=gain*(dock ? .028 : .017)*Math.sin(phase);
   out.x+=gain*(dock ? .00052 : .0035)*Math.cos(phase-.35);
   out.z+=gain*direction*(dock ? .008 : .0022)*Math.cos(.88*phase+.55);
   return gain;
 }
 waveTrains(p,t,traffic,night,train,dock?wash:null);
}

export function floatMotion(){
 const houseToLake=new T.Matrix4(),lakeToHouse=new T.Matrix4(),dockToLake=new T.Matrix4(),dockToHouse=new T.Matrix4();
 const roomView=new T.PerspectiveCamera(),lakeView=new T.PerspectiveCamera();
 const motion=new T.Vector3(),offset=new T.Vector3(),angles=new T.Euler();
 const turn=new T.Quaternion(),dockTurn=new T.Quaternion(),identity=new T.Quaternion();
 const wash={wind:0,wake:0};
 let moving=false;
 function pose(p,matrix,t,traffic,night){
   if(traffic)response(p,t,traffic,night,motion,wash);
   else motion.set(0,0,0);
   if(!motion.lengthSq()){matrix.identity();return false}
   matrix.makeRotationFromEuler(angles.set(motion.x,0,motion.z));
   offset.copy(p).applyMatrix4(matrix).negate().add(p);
   offset.y+=motion.y;
   matrix.setPosition(offset);
   return true;
 }
 function update(t,traffic,night){
   const wasMoving=moving;
   wash.wind=wash.wake=0;
   const rocking=pose(home,houseToLake,t,traffic,night);
   const bobbing=pose(pier,dockToLake,t,traffic,night);
   moving=rocking||bobbing;
   lakeToHouse.copy(houseToLake).invert();
   dockToHouse.multiplyMatrices(lakeToHouse,dockToLake);
   // One last redraw restores the perfectly still pose between waves.
   return moving||wasMoving;
 }
 function views(camera,orbit,steady){
   lakeView.copy(camera);
   if(moving&&!orbit){
     // Walk in plan coordinates. Transfer weight across the short bridge,
     // then ease onto dry land at the end of the long gangway.
     const {x,z}=camera.position;
     const dock=bridge(x),shore=ramp(z);
     const eye=lakeView.position;
     eye.applyMatrix4(houseToLake).lerp(offset.copy(camera.position).applyMatrix4(dockToLake),dock);
     eye.lerp(camera.position,shore);
     turn.setFromRotationMatrix(houseToLake).slerp(dockTurn.setFromRotationMatrix(dockToLake),dock);
     // A standing visitor compensates for some tilt. Hold long lenses
     // steady, and stay locked to the keys while playing the piano.
     const follow=steady?1:.64*smooth(5,30,camera.getEffectiveFOV());
     turn.slerp(identity,1-follow*(1-shore));
     lakeView.quaternion.premultiply(turn);
   }
   lakeView.updateMatrixWorld();
   roomView.copy(lakeView).applyMatrix4(lakeToHouse);
   roomView.updateMatrixWorld();
 }
 return {update,views,wash,get moving(){return moving},houseToLake,lakeToHouse,dockToLake,dockToHouse,roomView,lakeView};
}
