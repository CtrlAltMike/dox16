// Decode the published, quantized mesh so its contact points match the viewer.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
global.window={};
await import('../docs/scene.js');
const {verts:N,mesh,indices,lists}=window.compact;
const packed=gunzipSync(readFileSync('docs/'+mesh));
function decode(Type,n,size,start){
  const out=new Type(n*size), bytes=new Uint8Array(out.buffer);
  for(let i=0;i<bytes.length/n;i++)
    for(let j=i;j<bytes.length;j+=bytes.length/n)bytes[j]=packed[start++];
  for(let i=size;i<out.length;i++)out[i]+=out[i-size];
  return out;
}
const coords=decode(Int16Array,N,3,0),faces=decode(Uint32Array,indices,1,20*N);
const positions=new Float32Array(3*N),materials=new Int32Array(N);
let begin=0,at=0;
for(const [,,id,n,m,x,y,z,k] of lists){
  for(let i=begin*3;i<3*(begin+n);i+=3){
    positions[i]=coords[i]/k+x;
    positions[i+1]=coords[i+1]/k+y;
    positions[i+2]=coords[i+2]/k+z;
  }
  materials.fill(id,begin,begin+n);
  for(let j=0;j<m;j++)faces[at++]+=begin;
  begin+=n;
}
if(at!==indices||begin!==N)throw Error('Unexpected mesh layout');
const dir='output/bake';
mkdirSync(dir,{recursive:true});
writeFileSync(dir+'/surface.raw',Buffer.concat([new Uint32Array([N,indices/3]),positions,materials,faces].map(x=>Buffer.from(x.buffer))));
execFileSync('clang++',['-std=c++17','-O3','-ffast-math','-mcpu=native','tools/bounce.cpp','-o',dir+'/bounce']);
execFileSync('./bounce',[],{cwd:dir,stdio:'inherit'});
const data=readFileSync(dir+'/transfer.raw');
if(data.length!==1024*2048*2)throw Error('Partial bake');
writeFileSync('docs/assets/transfer.bin',gzipSync(data,{level:9}));
