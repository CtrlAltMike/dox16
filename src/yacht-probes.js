import * as T from 'three';
import {resource} from './resources.js';

// Match the sample centres in tools/yacht-light.cpp. The hull uses broader
// spacing than the cabin, where small fittings can cast much tighter shadows.
export const probeGrid={
  cabin:{low:[-4.9,-.15,-1.6],span:[10,2.2,3.5],dim:[200,44,70]},
  deck:{low:[-6.3,-.1,-2.3],span:[12.6,3.5,4.6],dim:[168,46,62]}
};
export function lightField(name,queue){
 const {low,span,dim}=probeGrid[name];
 const cabin=name==='cabin';
 // A neutral probe keeps the vessel usable before the detailed field arrives.
 function texture(data,size){
   const t=new T.Data3DTexture(data,...size);
   t.minFilter=t.magFilter=T.LinearFilter;
   t.needsUpdate=true;
   return t;
 }
 const probes={value:texture(new Uint8Array(cabin?[64,67,69,183]:[125,135,141,209]),[1,1,1])};
 // Keep cached light fields paired with the geometry and grid they were baked for.
 const version=cabin?'d21d8c7db1c3':'0c8af4520577';
 resource('assets/tinuviel-'+name+'.bin?v='+version,true).then(bytes=>{
   if(bytes.length!==dim.reduce((n,k)=>n*k,4))return;
   probes.value.dispose();
   probes.value=texture(bytes,dim);queue();
 }).catch(err=>console.warn('Using ambient light for '+name,err));
 return {probes,gridLow:{value:new T.Vector3(...low)},gridSpan:{value:new T.Vector3(...span)}};
}
