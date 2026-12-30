import {Vector3,CatmullRomCurve3} from 'three';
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
  let distance=0,elapsed=0;
  const state={position,heading,speed:0,spread:0,course:0};
  return function advance(dt,sailing){
    if(!sailing)distance=elapsed=0;
    else elapsed+=dt;
    const wind=1+.058*Math.sin(.43*elapsed)+.03*Math.cos(.26*elapsed);
    state.speed=(1.49*smooth(0,3,elapsed)+1.40*smooth(5,13,elapsed))*wind;
    distance+=dt*state.speed;
    const path=distance<run?departure:cruise;
    const t=path===departure?distance/run:(distance-run)%lap/lap;
    path.getPointAt(t,position);
    path.getTangentAt(t,heading);
    state.course=Math.atan2(heading.z,heading.x);
    state.spread=smooth(4,10,elapsed);
    return state;
  };
}
