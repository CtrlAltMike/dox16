// Rebuild the two small irradiance fields after changing the yacht geometry.
import {build} from 'esbuild';
import {writeFileSync,readFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
const dir='output/yacht-light';
mkdirSync(dir,{recursive:true});
await build({stdin:{contents:`
  export {cabinGeometry} from './src/saloon.js';
  export {marineBatch} from './src/lake-models.js';
  export {tinuviel} from './src/tinuviel.js';
  export {probeGrid} from './src/yacht-probes.js';`,resolveDir:process.cwd()},
  outfile:dir+'/geometry.mjs',bundle:true,format:'esm',loader:{'.glsl':'text'}});
const {marineBatch,cabinGeometry,tinuviel,probeGrid}=await import('../'+dir+'/geometry.mjs');
execFileSync('clang++',['-std=c++17','-O3','-ffast-math','-mcpu=native','tools/yacht-light.cpp','-o',dir+'/trace']);
for(const name of ['cabin','deck']){
 if(process.argv[2]&&process.argv[2]!==name)continue;
 const cabin=name==='cabin',b=marineBatch();
 // Omit the transparent windows, sails, flags and crew from ambient occlusion.
 const range=cabin?null:tinuviel(b,marineBatch(),()=>{},()=>{});
 const {position:p,color:c}=(cabin?cabinGeometry():b.geometry()).attributes;
 const count=range?.cloth??p.count,faces=new Float32Array(count*4);
 if(count%3)throw Error('Partial triangle');
 for(let i=0;i<count;i+=3){
   faces.set(p.array.subarray(i*3,i*3+9),4*i);
   faces.set(c.array.subarray(i*3,i*3+3),4*i+9);
 }
 if(!faces.every(Number.isFinite))throw Error('Invalid '+name+' geometry');
 const {dim,low,span}=probeGrid[name];
 const header=[new Int32Array([...dim,count/3]),new Float32Array([...low,...span])];
 writeFileSync(dir+'/yacht.raw',Buffer.concat([...header,faces].map(t=>Buffer.from(t.buffer))));
 execFileSync('./trace',cabin?[name]:[],{cwd:dir,stdio:'inherit'});
 const result=readFileSync(dir+'/yacht-light.raw');
 if(result.length!==dim.reduce((a,v)=>a*v,4))throw Error('Incomplete lighting');
 writeFileSync('docs/assets/tinuviel-'+name+'.bin',gzipSync(result,{level:9}));
}
