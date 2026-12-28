import { build } from 'esbuild';
import { readFileSync } from 'node:fs';

await build({
  entryPoints: ['src/real.js'],
  outfile: 'docs/tour.js',
  bundle: true,
  loader: {'.glsl': 'text'},
  format: 'iife',
  minify: true,
  banner: {js: '/*' + readFileSync('node_modules/three/LICENSE', 'utf8') + '*/'}
});
