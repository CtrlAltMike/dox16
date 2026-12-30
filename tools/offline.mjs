// Bundle the same website renderer and tour into one locally openable file.
// Resolve binary objects with Blob URLs so file: needs no cross-origin requests.
import {readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const read=file=>readFileSync('docs/'+file,'utf8');
const encoded=file=>readFileSync('docs/'+file).toString('base64');
function embed(file){
 if(file.endsWith('.bin')||file.endsWith('.wav'))return 'binary("'+encoded(file)+'")';
   return JSON.stringify('data:image/'+(file.endsWith('.png')?'png':'jpeg')+';base64,'+encoded(file));
}
const stamps=Object.fromEntries(readdirSync('docs/assets/stamps').filter(name=>name.endsWith('.webp'))
 .map(name=>[name.slice(0,-5),'data:image/webp;base64,'+encoded('assets/stamps/'+name)]));
const scene=read('scene.js').replace(/"(assets\/[\w./-]+)"/g,(_,file)=>embed(file));
const payload=`<script>{
 function binary(data){
   const text=atob(data),bytes=new Uint8Array(text.length);
   for(let i=0;i<bytes.length;i++)bytes[i]=text.charCodeAt(i);
   return URL.createObjectURL(new Blob([bytes]));
 }
 window.stampScans=${JSON.stringify(stamps)};
 window.fireworkSamples=${embed("assets/fireworks.wav")};
 window.albumView=${embed("assets/views/stamp-albums.jpg")};
 window.harborView=${embed("assets/views/union-harbor-close-up.jpg")};
 window.fridgeView=${embed("assets/views/refrigerator-magnets.jpg")};
 window.magnetFaces=${embed("assets/textures/magnets.jpg")};
 window.bellView=${embed("assets/views/ships-bell.jpg")};
 window.homeworkView=${embed("assets/views/homework-note.jpg")};
 window.dishView=${embed("assets/views/candy-dish.jpg")};
 window.dishMesh=${embed("assets/hawaii.bin")};
 window.dishWood=${embed("assets/hawaii.jpg")};
 window.belizeView=${embed("assets/views/belize-keepsake.jpg")};
 window.belizeMesh=${embed("assets/belize.bin")};
 window.belizeWood=${embed("assets/belize.jpg")};
 window.schoolView=${embed("assets/views/school-project.jpg")};
 window.schoolMesh=${embed("assets/school-project.bin")};
 window.schoolPaint=${embed("assets/school-project.jpg")};
 window.grinchView=${embed("assets/views/grinch.jpg")};
 window.roomAtlas=${embed("assets/rooms.jpg")};
 window.needleDetail=${embed("assets/textures/needle.png")};
 window.needleView=${embed("assets/views/space-needle.jpg")};
 window.auroraDetail=${embed("assets/textures/aurora.jpg")};
 window.auroraView=${embed("assets/views/aurora-bridge.jpg")};
 window.westDetail=${embed("assets/textures/westlake.jpg")};
 window.kenmoreDetail=${embed("assets/textures/kenmore.jpg")};
 window.tinuvielView=${embed("assets/views/tinuviel.jpg")};
 window.patrolView=${embed("assets/views/harbor-patrol.jpg")};
 window.kenmoreView=${embed("assets/views/kenmore-air.jpg")};
 window.trafficView=${embed("assets/views/lake-traffic.jpg")};
 window.westFrames={
    "Queen Anne Hill":${embed("assets/views/queen-anne-hill.jpg")},
    "Westlake marinas":${embed("assets/views/westlake-marinas.jpg")},
    "Sleepless in Seattle":${embed("assets/views/sleepless-in-seattle.jpg")}
 };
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
