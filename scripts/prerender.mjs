import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const indexHtmlPath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

const template = fs.readFileSync(indexHtmlPath, 'utf-8');
const target = '<div id="root"></div>';

if (!template.includes(target)) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

const prerenderedHtml = template.replace(
  target,
  `<div id="root">${appHtml}</div>`
);

fs.writeFileSync(indexHtmlPath, prerenderedHtml, 'utf-8');
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(
  `Pre-rendered dist/index.html (${Buffer.byteLength(prerenderedHtml, 'utf-8')} bytes)`
);
