import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { localAssets } from './tools/local-assets.mjs';

await build({
  entryPoints: ['src/real.js'],
  outfile: 'docs/tour.js',
  bundle: true,
  loader: {'.glsl': 'text'},
  format: 'iife',
  minify: true,
  banner: {js: '/*' + readFileSync('node_modules/three/LICENSE', 'utf8') + '*/'}
});

// Even if an old viewer is still cached, a fresh page loads its matching shaders.
const path='docs/index.html';
const version=createHash('sha256').update(readFileSync('docs/tour.js')).digest('hex').slice(0,12);
const page=readFileSync(path,'utf8');
writeFileSync(path,page.replace(/src="tour\.js[^"]*"/,`src="tour.js?v=${version}"`));

// Keep this large, local-only companion out of the published docs directory.
mkdirSync('output',{recursive:true});
writeFileSync('output/local-assets.js',localAssets());
