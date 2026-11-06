import {copyFile,writeFile,readFile,mkdir} from 'node:fs/promises';
import {versionDemoAssets} from './version-demo-assets.mjs';
import {applyFlagshipMotion} from './apply-flagship-motion.mjs';
await copyFile('src/story-field.js','dist/price-demos/motion/story-field.js');
await copyFile('src/site-story.js','dist/price-demos/motion/site-story.js');
await copyFile('src/site-story.css','dist/price-demos/motion/site-story.css');
await applyFlagshipMotion('dist/price-demos');
const demoRelease=await versionDemoAssets();
await mkdir('dist/shared',{recursive:true});
await copyFile('shared/ai-models.js','dist/shared/ai-models.js');
await copyFile('shared/ai-usage.js','dist/shared/ai-usage.js');
await copyFile('shared/ai-request.js','dist/shared/ai-request.js');
await writeFile('dist/shared/price-demos.js',(await readFile('shared/price-demos.js','utf8')).replaceAll('canvas-demo-dev',demoRelease));
await writeFile('dist/_worker.js',(await readFile('functions/worker.js','utf8')).replace('../shared/ai-models.js','./shared/ai-models.js').replace('../shared/ai-usage.js','./shared/ai-usage.js').replace('../shared/ai-request.js','./shared/ai-request.js').replace('../shared/price-demos.js','./shared/price-demos.js'));
await writeFile('dist/_routes.json',JSON.stringify({version:1,include:['/*'],exclude:['/assets/*','/canvas-mark.png','/lumiix-preview.png','/favicon.ico','/robots.txt','/sitemap.xml']}));
await writeFile('dist/_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: script-src \'self\' \'unsafe-inline\' https://checkout.razorpay.com https://static.cloudflareinsights.com; connect-src \'self\' https://*.supabase.co wss://*.supabase.co https://*.razorpay.com https://canvas-files.tervixa.in https://www.googleapis.com https://raw.githack.com; img-src \'self\' data: https:; font-src \'self\' data: https:; style-src \'self\' \'unsafe-inline\' https://fonts.googleapis.com; frame-ancestors \'self\'; base-uri \'self\'; form-action \'self\'\n');
console.log('Canvas app and Cloudflare runtime built.');

