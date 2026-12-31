import { readFileSync, writeFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';

const output = process.argv[2] ?? resolve(process.env.HOME, 'workspace/your_files/clinical-diagnosis-simulator-sandbox.html');
let html = readFileSync('dist-sandbox/index.html', 'utf8');

for (const href of html.matchAll(/<link[^>]+href="([^"]+\.css)"[^>]*>/g)) {
  let css = readFileSync(resolve('dist-sandbox', href[1].replace(/^\.\//, '')), 'utf8');
  css = css.replace(/url\(([^)]+)\)/g, (match, rawUrl) => {
    const url = rawUrl.trim().replace(/^['"]|['"]$/g, '');
    if (url.startsWith('data:')) return match;
    const assetPath = resolve('dist-sandbox/assets', basename(url));
    const mime = assetPath.endsWith('.woff2') ? 'font/woff2' : 'application/octet-stream';
    return `url(data:${mime};base64,${readFileSync(assetPath).toString('base64')})`;
  });
  html = html.replace(href[0], () => `<style>${css}</style>`);
}

for (const script of html.matchAll(/<script[^>]+src="([^"]+\.js)"[^>]*><\/script>/g)) {
  const js = readFileSync(resolve('dist-sandbox', script[1].replace(/^\.\//, '')), 'utf8')
    .replaceAll('</script', '<\\/script');
  html = html.replace(script[0], () => `<script type="module">${js}</script>`);
}

writeFileSync(output, html);
console.log(`${output} ${html.length} bytes`);
