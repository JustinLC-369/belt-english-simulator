// Bundles the Vite build into ONE self-contained HTML file (CSS and JS inlined).
// Output: dist/belt-simulator.html  -> can be opened by double-click, emailed, or hosted anywhere.
// Also writes dist/belt-simulator.artifact.html: the same page without the document wrapper,
// for hosts that wrap the content in their own <html>/<head>/<body> skeleton.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const indexPath = resolve(dist, 'index.html');
if (!existsSync(indexPath)) {
  console.error('dist/index.html not found. Run "npm run build" first.');
  process.exit(1);
}

let html = readFileSync(indexPath, 'utf8');

// Inline every stylesheet produced by the build.
html = html.replace(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/g, (_m, href) => {
  const css = readFileSync(resolve(dist, href.replace(/^\.?\//, '')), 'utf8');
  return `<style>\n${css}\n</style>`;
});

// Inline every script produced by the build (the bundle has no further imports).
html = html.replace(/<script([^>]*)src="([^"]+)"([^>]*)><\/script>/g, (_m, before, src, after) => {
  const js = readFileSync(resolve(dist, src.replace(/^\.?\//, '')), 'utf8');
  const attrs = `${before}${after}`.replace(/\s*crossorigin/g, '');
  return `<script${attrs}>\n${js.replace(/<\/script>/gi, '<\\/script>')}\n</script>`;
});

// Drop modulepreload hints that point at files we have inlined.
html = html.replace(/<link[^>]+rel="modulepreload"[^>]*>\s*/g, '');

writeFileSync(resolve(dist, 'belt-simulator.html'), html, 'utf8');

// Variant without <!doctype>/<html>/<head>/<body> wrappers.
const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
const bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/i);
const headInner = (headMatch ? headMatch[1] : '')
  .replace(/<meta charset[^>]*>\s*/i, '')
  .replace(/<meta name="viewport"[^>]*>\s*/i, '');
const fragment = `${headInner.trim()}\n${(bodyMatch ? bodyMatch[1] : '').trim()}\n`;
writeFileSync(resolve(dist, 'belt-simulator.artifact.html'), fragment, 'utf8');

const kb = (s) => `${Math.round(Buffer.byteLength(s, 'utf8') / 1024)} KB`;
console.log(`dist/belt-simulator.html (${kb(html)}) and dist/belt-simulator.artifact.html (${kb(fragment)}) written.`);
