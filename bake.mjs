// Optional offline lighting tool. Only the atlas is used at runtime.
import {build} from 'esbuild';
import {readFileSync,writeFileSync} from 'node:fs';

const entry = readFileSync('src/real.js','utf8').replace('ready=true;routeFromURL();',
  'await capture({scene,sky,renderer,env,textures});return;');
await build({
  stdin:{contents:"import {capture} from './capture.js';\n"+entry, resolveDir:process.cwd()+'/src'},
  outfile:'docs/bake.js',bundle:true,loader:{'.glsl':'text'},define:{CAPTURE:'true'}
});
writeFileSync('docs/bake.html', readFileSync('docs/index.html','utf8')
  .replace(/src="tour\.js[^"]*"/,`src="bake.js?v=${Date.now()}"`));
