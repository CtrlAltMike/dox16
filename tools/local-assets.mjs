import {readdirSync,readFileSync} from 'node:fs';

// Chrome permits local classic scripts, but blocks fetch() and WebGL reads
// from sibling files on file: pages. Keep the original paths as lookup keys.
// Only the standalone export needs to carry the entire saved-view gallery.
export function localAssets(standalone=false){
 const entries=[];
 const files=dir=>readdirSync('docs/assets/'+dir).map(name=>'assets/'+dir+name);
 const gallery=standalone?[...files('views/'),...files('photos/')]:['assets/photos/kitchen.jpg'];
 for(const file of [...files(''),...files('textures/'),...gallery].sort()){
   if(!/\.(png|jpg|bin|wav)$/.test(file)||file==='assets/dock.jpg')continue;
   const data=readFileSync('docs/'+file).toString('base64');
   const prefix=file.endsWith('.jpg')?'data:image/jpeg;base64,':file.endsWith('.png')?'data:image/png;base64,':'';
   entries.push(JSON.stringify(file)+':"'+prefix+data+'"');
 }
 return 'window.tourFiles={\n'+entries.join(',\n')+'\n};';
}
