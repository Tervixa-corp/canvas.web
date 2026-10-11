import {copyFile,writeFile} from 'node:fs/promises';
await copyFile('functions/worker.js','dist/_worker.js');
await writeFile('dist/_routes.json',JSON.stringify({version:1,include:['/*'],exclude:['/assets/*','/canvas-mark.png','/lumiix-preview.png','/favicon.ico','/robots.txt','/sitemap.xml']}));
await writeFile('dist/_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n');
console.log('Canvas app and Cloudflare runtime built.');

