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
// Textured surfaces need their average linear reflectance, taken here
// from the scene finishes. Fallback for distant decoration is neutral.
const day=process.argv.includes('--daylight');
if(day){
  const average={
    10:[.41,.235,.112],13:[.177,.056,.028],16:[.6,.36,.16],17:[.105,.107,.12],
    26:[.225,.178,.139],32:[.27,.19,.139],35:[.46,.34,.23],37:[.52,.296,.13],
    42:[.065,.154,.11],47:[.32,.292,.26],48:[.025,.107,.125],49:[.53,.46,.38],
    50:[.805,.743,.65],69:[.145,.16,.194],77:[.37,.157,.05],78:[.028,.146,.088],
    99:[.212,.104,.075],113:[.545,.466,.39]
  };
  const palette=window.compact.mats.flatMap(({pbrMetallicRoughness:p},i)=>{
    const color=average[i]||(!p.baseColorTexture && p.baseColorFactor?.slice(0,3))||[.2,.18,.16];
    return color.map(c=>Math.max(.015,Math.min(.8,c*.92)));
  });
  writeFileSync(dir+'/reflectance.raw',Buffer.from(new Float32Array(palette).buffer));
}
const name=day?'daylight':'bounce';
execFileSync('clang++',['-std=c++17','-O3','-ffast-math','-mcpu=native','tools/'+name+'.cpp','-o',dir+'/'+name]);
execFileSync('./'+name,[],{cwd:dir,stdio:'inherit'});
const key=day?'daylight':'transfer';
const data=readFileSync(dir+'/'+key+'.raw');
if(data.length!==(day?56*36*60*6*4:1024*2048*2))throw Error('Partial bake');
writeFileSync('docs/assets/'+key+'.bin',gzipSync(data,{level:9}));
