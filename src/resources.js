// The static host serves .bin files verbatim. The meshes are already compressed.
export async function resource(path,gzip=false){
 const response=await fetch(path);
 if(!response.ok) throw Error('Could not load '+path+' ('+response.status+')');
 const source=gzip?new Response(response.body.pipeThrough(new DecompressionStream('gzip'))):response;
 return new Uint8Array(await source.arrayBuffer());
}
