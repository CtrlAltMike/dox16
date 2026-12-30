import * as T from 'three';
import {kenmore} from './lake-traffic.mjs';

// Match tools/lake/needle.hpp in the tour's coordinate system. The skyline
// shader places the tower beyond the scene's far plane, so a mesh raycast
// would miss it. Project its visible shaft and saucer in screen pixels.
const landmark=height=>new T.Vector3(2088.25-4.17,height-.5212,1376.70-4.46);
export {landmark as needleSite};
export const showDeck=new T.Vector3(-5.55,1.45,.28);
const lower=landmark(70),tip=landmark(220),deck=landmark(192);
const shaft=new T.Line3(),center=new T.Vector3(),point=new T.Vector3(),nearest=new T.Vector3();
const pixel=new Uint8Array(4);

// Metres above the Needle's base. A 41-second ride to 520 ft, with
// five seconds of acceleration and braking and a stop at each landing.
export function elevatorHeight(seconds){
   const ride=41,ramp=5,stop=4,half=ride+stop;
   const phase=seconds%(2*half);
   const t=phase<half?Math.min(ride,phase):Math.max(0,ride-(phase-half));
   const speed=520*.3048/(ride-ramp);
   if(t<ramp)return speed*t*t/(2*ramp);
   if(t>ride-ramp)return speed*(ride-ramp-(ride-t)**2/(2*ramp));
   return speed*(t-ramp/2);
}

// Keep the landmark just inside the right edge of the two downtown
// presets on narrow screens. Leave the lens and subsequent pans alone.
export function frameNeedle(camera){
   const aim=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ');
   const bearing=Math.atan2(camera.position.x-deck.x,camera.position.z-deck.z);
   const margin=Math.atan(.72*camera.aspect*Math.tan(T.MathUtils.degToRad(camera.getEffectiveFOV()/2)));
   if(aim.y>bearing+margin){
      aim.y=bearing+margin;
      camera.quaternion.setFromEuler(aim);
   }
}

function project(camera,location,out){
   out.copy(location).applyMatrix4(camera.matrixWorldInverse);
   if(out.z>=0)return false;
   out.applyMatrix4(camera.projectionMatrix);
   out.set((1+out.x)*innerWidth*.5,(1-out.y)*innerHeight*.5,0);
   return true;
}

function needleHit(e,camera){
   if(!project(camera,lower,shaft.start)||!project(camera,tip,shaft.end))return false;
   point.set(e.clientX,e.clientY,0);
   shaft.closestPointToPoint(point,true,nearest);
   const scale=shaft.distance()/150;
   const pad=e.pointerType==='touch'?21:8;
   if(point.distanceTo(nearest)>pad+22*scale)return false;
   project(camera,deck,center);
   if(point.distanceTo(nearest)>pad+6*scale &&
      Math.hypot((point.x-center.x)/(pad+22*scale),(point.y-center.y)/(pad+10*scale))>1)return false;

   return true;
}

// Match the range and angular coordinates of each reach in boat.glsl.
// Match the low mound, tall pair, shorter train and the south lawn separately.
const parkCenter=new T.Vector3(-652.3-4.17,15.5-.5212,288-4.46);
const texels=16384/(2*Math.PI);
// Same azimuth, range and angular elevation as the west shore atlas.
const shorePoint=(column,row,range)=>{
   const angle=(column-16384)/texels;
   return new T.Vector3(range*Math.sin(angle)-4.17,range*Math.tan(row/texels)-.5212,-range*Math.cos(angle)-4.46);
};
const homeCenter=shorePoint(8901,12,754);
export const homeName='Sleepless in Seattle';
export const westViews={
   'Queen Anne Hill':position=>deckView(position,shorePoint(7270,157,660),14.8),
   'Westlake marinas':position=>deckView(position,shorePoint(8650,99,704),10.6),
   [homeName]:position=>deckView(position,homeCenter,1.03)
};
const homeBands=[[8873,8919,13],[8887,8911,19],[8898,8909,24]];
const ray=new T.Vector3();
// Horizontal extents and height above the water in the 16K shoreline.
const parkBands=[
   [10665,11708,19], [10712,10947,57], [11100,11140,91],
   [11131,11196,109], [11158,11171,130], [11196,11284,75],
   [11228,11244,97], [11383,11438,53], [11533,11708,56]
];
// Project the deck, two cantilever arms and pier caps into shoreline
// coordinates. Leave the sky below the middle of the bridge unclickable.
const bridgeCenter=new T.Vector3(-803.3-4.17,29-.5212,1228.7-4.46);
const bridgeBands=[];
for(let i=-45;i<=65;i++){
   const station=i*7.62,n=Math.abs(i);
   const distance=Math.hypot(803.3+station,1228.7);
   const u=8192+texels*Math.atan2(803.3+station,1228.7);
   const road=52.1-.025*station;
   const arm=i<0?12:14;
   const curve=n<=16?(n-3)/13:1-(n-16)/arm;
   const depth=i>39?2:i< -36?6:(n<=16?7:9)+(n<=16?27.5:25.5)*Math.max(0,curve)**2;
   const v=z=>texels*Math.atan2(z,distance);
   bridgeBands.push([u-12,u+12,v(road+3.2),v(road-depth-1.2)]);
   if([-36,-28,-16,16,30,39].includes(i))
      bridgeBands.push([u-11,u+11,v(road-depth+3),v(n===16?1:10)]);
}
function shoreHit(e,camera){
   const w=innerWidth,h=innerHeight;
   ray.set(2*e.clientX/w-1,1-2*e.clientY/h,.5).unproject(camera).sub(camera.position).normalize();
   if(ray.x>=0||ray.z<=0)return false;
   const x=camera.position.x+4.17,z=camera.position.z+4.46;
   const length=Math.hypot(ray.x,ray.z),dx=ray.x/length,dz=ray.z/length;
   // Assign the three disjoint arcs to their respective shoreline ranges.
   const home=dz> -dx*2.85;
   const bridge=dz> -dx*.92;
   const radius=home?754:bridge?1468:705;
   const along=x*dx+z*dz,across=x*dz-z*dx;
   const run=Math.sqrt(radius*radius-across*across)-along;
   const column=16384+texels*Math.atan2(x+dx*run,-z-dz*run);
   const row=texels*Math.atan2(camera.position.y+.5212+run*ray.y/length,radius);
   const pad=(e.pointerType==='touch'?21:8)*2*texels/(h*camera.projectionMatrix.elements[5]);
   const bands=home?homeBands:bridge?bridgeBands:parkBands;
   if(column<bands[0][0]-pad||column>(home?8919:bands.at(-1)[1])+pad||row< -pad||row>132+pad)return false;
   let best=Infinity,u,v;
   for(const [left,right,top,bottom=1] of bands){
      const a=T.MathUtils.clamp(column,left,right),b=T.MathUtils.clamp(row,bottom,top);
      const gap=(column-a)**2+(row-b)**2;
      if(gap<best){best=gap;u=a;v=b;}
   }
   if(best>pad*pad)return false;
   point.set(e.clientX,e.clientY,0);
   // Check the landmark as well as the finger-sized padding around it.
   const az=(u-16384)/texels;
   const y=radius*Math.tan(v/texels);
   ray.set(radius*Math.sin(az)-4.17,y-.5212,-radius*Math.cos(az)-4.46);
   if(!project(camera,ray,nearest))return false;
   return home?homeName:bridge?'Aurora Bridge':'Gas Works Park';
}

export function landmarkHit(e,camera,renderer,front){
   const name=needleHit(e,camera)?'Space Needle':shoreHit(e,camera);
   if(!name)return null;
   // Read the foreground only for plausible hits. Sky and windows transmit
   // the skyline, but walls and roofs must block even the padded hit area.
   function clear(p){
      const x=Math.floor(p.x*front.width/innerWidth),y=Math.floor(p.y*front.height/innerHeight);
      if(x<0||x>=front.width||y<0||y>=front.height)return false;
      renderer.readRenderTargetPixels(front,x,front.height-1-y,1,1,pixel);
      return pixel[3]<250;
   }
   return clear(point)&&(point.distanceToSquared(nearest)<.25||clear(nearest))?name:null;
}

function deckView(position,target,fov){
   const rot=new T.Matrix4().lookAt(new T.Vector3().fromArray(position),target,new T.Vector3(0,1,0));
   return [position,new T.Quaternion().setFromRotationMatrix(rot).toArray(),T.MathUtils.degToRad(fov)];
}

export const kenmoreView=position=>deckView(position,new T.Vector3(kenmore.x,3,kenmore.z+11),2.8);
export const trafficView=position=>deckView(position,new T.Vector3(27,2,300),23);
export const parkView=position=>deckView(position,parkCenter,12.8);
export const bridgeView=position=>deckView(position,bridgeCenter,12.4);

// Turn towards the landmark before most of the magnification kicks in.
// A click from the existing telephoto preset frames the observation deck.
export function landmarkLens(camera,name){
   const initial=camera.getEffectiveFOV();
   const park=name==='Gas Works Park';
   const bridge=name==='Aurora Bridge';
   const home=name===homeName;
   const fit=home?Math.min(1,camera.aspect/1.25):1;
   const fov=home?1.03:
             bridge?Math.min(Math.max(4.55,9.85/camera.aspect),initial*.51):
             park?Math.min(Math.max(4.35,4.55/camera.aspect),initial*.64):Math.min(6.4,initial*.48);
   // Keep the visible elevator run above the bottom of the close-up.
   const height=Math.min(69+2501.22*Math.tan(T.MathUtils.degToRad(fov/2)),
      T.MathUtils.lerp(192,145,T.MathUtils.smoothstep(fov,2.8,6.4)));
   return zoomLens(camera,home?homeCenter:bridge?bridgeCenter:park?parkCenter:landmark(height),fov,fit);
}

export function zoomLens(camera,target,fov,fit){
   const start=camera.quaternion.clone(),initial=camera.getEffectiveFOV();
   const look=new T.Matrix4().lookAt(camera.position,target,camera.up);
   const end=new T.Quaternion().setFromRotationMatrix(look);
   const initialZoom=Math.tan(T.MathUtils.degToRad(fov/2))/Math.tan(T.MathUtils.degToRad(initial/2));
   const began=performance.now();
   return time=>{
      const t=T.MathUtils.smoothstep(time-began,0,510);
      camera.quaternion.slerpQuaternions(start,end,1-(1-t)**2);
      camera.fov=fov;
      camera.zoom=initialZoom**(1-t)*fit**t;
      camera.updateProjectionMatrix();
      return t<1;
   };
}
