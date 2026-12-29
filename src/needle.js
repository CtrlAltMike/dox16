import * as T from 'three';

// Match tools/lake/needle.hpp in the tour's coordinate system. The skyline
// shader places the tower beyond the scene's far plane, so a mesh raycast
// would miss it. Project its visible shaft and saucer in screen pixels.
const landmark=height=>new T.Vector3(2088.25-4.17,height-.5212,1376.70-4.46);
const lower=landmark(70),tip=landmark(220),deck=landmark(192);
const shaft=new T.Line3(),center=new T.Vector3(),point=new T.Vector3(),nearest=new T.Vector3();
const pixel=new Uint8Array(4);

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

export function needleHit(e,camera,renderer,front){
   if(!project(camera,lower,shaft.start)||!project(camera,tip,shaft.end))return false;
   point.set(e.clientX,e.clientY,0);
   shaft.closestPointToPoint(point,true,nearest);
   const scale=shaft.distance()/150;
   const pad=e.pointerType==='touch'?21:8;
   if(point.distanceTo(nearest)>pad+22*scale)return false;
   project(camera,deck,center);
   if(point.distanceTo(nearest)>pad+6*scale &&
      Math.hypot((point.x-center.x)/(pad+22*scale),(point.y-center.y)/(pad+10*scale))>1)return false;

   // Read the foreground only for plausible hits. Sky and windows transmit
   // the skyline, but walls and roofs must block even the padded hit area.
   function clear(p){
      const x=Math.floor(p.x*front.width/innerWidth),y=Math.floor(p.y*front.height/innerHeight);
      if(x<0||x>=front.width||y<0||y>=front.height)return false;
      renderer.readRenderTargetPixels(front,x,front.height-1-y,1,1,pixel);
      return pixel[3]<250;
   }
   return clear(point)&&clear(nearest);
}

// Turn towards the landmark before most of the magnification kicks in.
// A click from the existing telephoto preset frames the observation deck.
export function needleLens(camera){
   const start=camera.quaternion.clone(),initial=camera.getEffectiveFOV();
   const fov=Math.min(6.4,initial*.48);
   const height=T.MathUtils.lerp(192,145,T.MathUtils.smoothstep(fov,2.8,6.4));
   const look=new T.Matrix4().lookAt(camera.position,landmark(height),camera.up);
   const end=new T.Quaternion().setFromRotationMatrix(look);
   const initialZoom=Math.tan(T.MathUtils.degToRad(fov/2))/Math.tan(T.MathUtils.degToRad(initial/2));
   const began=performance.now();
   return time=>{
      const t=T.MathUtils.smoothstep(time-began,0,510);
      camera.quaternion.slerpQuaternions(start,end,1-(1-t)**2);
      camera.fov=fov;
      camera.zoom=initialZoom**(1-t);
      camera.updateProjectionMatrix();
      return t<1;
   };
}
