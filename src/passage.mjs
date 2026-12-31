import {Vector3,CatmullRomCurve3} from 'three';
import {sailWind,sailResponse} from './lake-wind.mjs';
import {smooth} from './lake-traffic.mjs';

// X increases south, Z west. The fingers of the marina end at X=-59.
// Keep this outing inside Patrol's 66 m lane and east of the runway.
export const slip={x:-2.75,z:3.47};
function curve(points,closed=false){
  const path=new CatmullRomCurve3(points.map(([x,z])=>new Vector3(x,0,z)),closed);
  // Sample tightly enough to maintain speed through the two short bends.
  path.arcLengthDivisions=points.length*128;
  return path;
}
const departure=curve([[slip.x,slip.z],[-1.9,3.47],[.45,3.57],[4.2,3.97],[9.1,5.47],
  [18,14],[29,21],[43,23.5],[57,24]]);
const cruise=curve([[57,24],[83,25],[97,32],[98,43],[86,51],[58,52],
  [-22,51],[-44,47],[-48,36],[-37,26],[-16,24],[23,23.5]],true);
const run=departure.getLength(),lap=cruise.getLength();

export function passage(){
  const position=new Vector3(),heading=new Vector3();
  const respond=sailResponse();
  let distance=0,elapsed=0;
  const state={position,heading,speed:0,spread:0,course:0,heel:0,gustHeel:0,tack:1};
  return function advance(dt,sailing,lakeTime){
    if(!sailing)distance=elapsed=0;
    else elapsed+=dt;
    state.spread=smooth(4,10,elapsed);
    const wind=lakeTime===null||!state.spread?null:sailWind(lakeTime??elapsed,position);
    const intoWind=(heading.x+heading.z)*Math.SQRT1_2;
    const {drive,pressure}=respond(dt,wind,state.spread,intoWind);
    const cruiseSpeed=1.49*smooth(0,3,elapsed)+1.40*smooth(5,13,elapsed);
    state.speed=cruiseSpeed*(1+drive);
    distance+=dt*state.speed;
    const path=distance<run?departure:cruise;
    const t=path===departure?distance/run:(distance-run)%lap/lap;
    path.getPointAt(t,position);
    path.getTangentAt(t,heading);
    state.course=Math.atan2(heading.z,heading.x);
    // Project the southwest breeze onto the beam. Keep the boom on
    // its current side when pointing almost directly into the wind.
    const across=heading.x-heading.z;
    if(Math.abs(across)>.08)state.tack=Math.sign(across);
    state.heel=-.053*state.spread*across;
    state.gustHeel=state.heel*pressure;
    return state;
  };
}
