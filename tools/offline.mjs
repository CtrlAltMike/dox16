// Bundle the same website renderer and tour into one locally openable file.
import {localAssets} from './local-assets.mjs';
import {readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const read=file=>readFileSync('docs/'+file,'utf8');
const encoded=file=>readFileSync('docs/'+file).toString('base64');
const stamps=Object.fromEntries(readdirSync('docs/assets/stamps').filter(name=>name.endsWith('.webp'))
 .map(name=>[name.slice(0,-5),'data:image/webp;base64,'+encoded('assets/stamps/'+name)]));
const payload=`<script>
 ${localAssets(true)}
 window.stampScans=${JSON.stringify(stamps)};
 ${read("scene.js")}
</script>`;
const html=read('index.html')
 .replace(/<script id="sitePreload">[\s\S]*?<\/script>/,'')
 .replace(/<(?:link rel="preload"|meta property="og:)[^>]*>\s*/g,'')
 .replace('url(assets/dock.jpg)',()=>`url(data:image/jpeg;base64,${encoded('assets/dock.jpg')})`)
 .replace('href="assets/views/lakefront.jpg"',()=>`href="data:image/jpeg;base64,${encoded('assets/views/lakefront.jpg')}"`)
 .replace('<script src="scene.js"></script>',()=>payload)
 .replace(/<script src="tour\.js[^"]*"><\/script>/,()=>'<script>'+read('tour.js')+'</script>');
if(html.includes('script src=')||!html.includes('window.compact='))throw Error('Incomplete page');
mkdirSync('output',{recursive:true});
writeFileSync('output/Dox 16.html',html);
