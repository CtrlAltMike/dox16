import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {fitHome} from '../src/home-fit.mjs';

global.window={};
await import('../docs/scene.js');
const {mesh,lists,verts,mats}=window.compact;
const packed=gunzipSync(readFileSync('docs/'+mesh));
const coords=new Int16Array(3*verts),bytes=new Uint8Array(coords.buffer);
for(let i=0;i<6;i++)for(let j=0;j<verts;j++)bytes[6*j+i]=packed[verts*i+j];
for(let i=3;i<coords.length;i++)coords[i]+=coords[i-3];
const ps=fitHome(coords,lists);
function part(name,id,select=()=>true){
  let start=0;
  const points=[];
  for(const [,key,mat,n] of lists){
    if(name===key&&mat===id)for(let i=start;i<start+n;i++){
      const p=new T.Vector3().fromArray(ps,3*i);
      if(select(p))points.push(p);
    }
    start+=n;
  }
  assert.ok(points.length,name);
  return new T.Box3().setFromPoints(points);
}

export {lists,mats,ps,part,packed};
