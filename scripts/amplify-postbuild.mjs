// Finishes the AWS Amplify build output (.amplify/) after `astro build` with the Amplify adapter.
// Runs as part of `npm run build:amplify`; the Vercel build does not use it.
//
// 1. @astrojs/sitemap writes its files after the adapter has copied dist/client into
//    .amplify/static, so copy any file the adapter missed (sitemap-index.xml, sitemap-0.xml).
// 2. With AMPLIFY_NOINDEX=1 (set only on the preview environment, i.e. the *.amplify.app test
//    address), send X-Robots-Tag: noindex on every response so the test copy stays out of search
//    engines. Prerendered pages never reach middleware, so this is done in the deployment manifest.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const clientDir = path.join(root, 'dist/client');
const outDir = path.join(root, '.amplify');
const staticDir = path.join(outDir, 'static');
const manifestPath = path.join(outDir, 'deployment-manifest.json');

if (!fs.existsSync(manifestPath)) {
  console.error('[amplify-postbuild] .amplify/deployment-manifest.json not found; run with DEPLOY_TARGET=amplify.');
  process.exit(1);
}

let copied = 0;
for (const entry of fs.readdirSync(clientDir, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const from = path.join(entry.parentPath ?? entry.path, entry.name);
  const rel = path.relative(clientDir, from);
  const to = path.join(staticDir, rel);
  if (fs.existsSync(to)) continue;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  copied++;
  console.log(`[amplify-postbuild] copied ${rel}`);
}
if (!fs.existsSync(path.join(staticDir, 'sitemap-index.xml'))) {
  throw new Error('[amplify-postbuild] sitemap-index.xml missing from .amplify/static');
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const noindex = process.env.AMPLIFY_NOINDEX === '1';
if (noindex) {
  manifest.routes.unshift({ source: '^/.*$', target: { kind: 'headers' }, headers: { 'X-Robots-Tag': 'noindex' } });
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
}
console.log(`[amplify-postbuild] ${copied} file(s) copied; noindex header ${noindex ? 'added' : 'not added'}.`);
