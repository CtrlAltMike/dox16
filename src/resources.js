export class AssetError extends Error {
 constructor(path,cause){
   super('Could not load '+path,{cause});
   this.file=path.split('?')[0].split('/').pop();
 }
}

// The single-file export already has the same table inline. For a double-click
// on docs/index.html, use the companion generated alongside the local build.
export async function prepareLocalFiles(){
 if(location.protocol!=='file:'||window.tourFiles)return;
 const script=document.createElement('script');
 script.src='../output/local-assets.js';
 await new Promise((resolve,reject)=>{
   script.onload=()=>window.tourFiles?resolve():reject(new AssetError('local-assets.js'));
   script.onerror=()=>reject(new AssetError('local-assets.js'));
   document.head.append(script);
 });
}

// A single interrupted request should not discard the rest of the scene.
export async function loadAsset(path,read){
 const local=window.tourFiles;
 const key=path.split('?')[0];
 if(local&&!local[key])throw new AssetError(path);
 for(let attempt=0;;attempt++){
   try{
     return await read(local?local[key]:path);
   }catch(cause){
     if(local||attempt===2)throw new AssetError(path,cause);
     await new Promise(resolve=>setTimeout(resolve,attempt?1000:250));
   }
 }
}

function unpack(encoded){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(encoded);
 const text=atob(encoded),bytes=new Uint8Array(text.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=text.charCodeAt(i);
 return bytes;
}

// The static host serves .bin files verbatim. The meshes are already compressed.
export function resource(path,gzip=false){
 return loadAsset(path,async source=>{
   const response=window.tourFiles?new Response(unpack(source)):await fetch(source);
   if(!response.ok)throw Error('HTTP '+response.status);
   const decoded=gzip?new Response(response.body.pipeThrough(new DecompressionStream('gzip'))):response;
   return new Uint8Array(await decoded.arrayBuffer());
 });
}
