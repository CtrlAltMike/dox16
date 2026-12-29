// Bundle the same website renderer and tour into one locally openable file.
// Resolve binary objects with Blob URLs so file: needs no cross-origin requests.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const read=file=>readFileSync('docs/'+file,'utf8');
const encoded=file=>readFileSync('docs/'+file).toString('base64');
function embed(file){
   if(file.endsWith('.bin'))return 'binary("'+encoded(file)+'")';
   return JSON.stringify('data:image/'+(file.endsWith('.png')?'png':'jpeg')+';base64,'+encoded(file));
}
const scene=read('scene.js').replace(/"(assets\/[\w./-]+)"/g,(_,file)=>embed(file));
const payload=`<script>{
 function binary(data){
   const text=atob(data),bytes=new Uint8Array(text.length);
   for(let i=0;i<bytes.length;i++)bytes[i]=text.charCodeAt(i);
   return URL.createObjectURL(new Blob([bytes]));
 }
 window.roomAtlas=${embed("assets/rooms.jpg")};
 window.needleDetail=${embed("assets/textures/needle.png")};
 window.needleView=${embed("assets/views/space-needle.jpg")};
 window.parkDetail=${embed("assets/textures/gas-works.jpg")};
 window.parkView=${embed("assets/views/gas-works-park.jpg")};
 window.transferMap=${embed("assets/transfer.bin")};
 window.daylightMap=${embed("assets/daylight.bin")};
 ${scene}
}</script>`;
const html=read('index.html')
 .replace(/<(?:link rel="preload"|meta property="og:)[^>]*>\s*/g,'')
 .replace('url(assets/dock.jpg)',()=>`url(data:image/jpeg;base64,${encoded('assets/dock.jpg')})`)
 .replace('href="assets/views/lakefront.jpg"',()=>`href="data:image/jpeg;base64,${encoded('assets/views/lakefront.jpg')}"`)
 .replace('<script src="scene.js"></script>',()=>payload)
 .replace(/<script src="tour\.js[^"]*"><\/script>/,()=>'<script>'+read('tour.js')+'</script>');
if(html.includes('script src=')||!html.includes('window.compact='))throw Error('Incomplete page');
mkdirSync('output',{recursive:true});
writeFileSync('output/Dox 16.html',html);
