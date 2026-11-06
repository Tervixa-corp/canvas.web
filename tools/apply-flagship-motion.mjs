import {readdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
export async function applyFlagshipMotion(root='public/price-demos') {
  let count=0;
  for (const id of [5,6,7,8,9]) {
    const folder=resolve(root,String(id));
    for (const file of await readdir(folder)) {
      if (!file.endsWith('.html')) continue;
      const path=resolve(folder,file);let source=await readFile(path,'utf8');
      if (id===7) source=source.replace(/<script type="module" src="\.\/motion\.js"><\/script>/g,'');
      if(id===7&&file==='index.html'&&!source.includes('veloce-opening-meshopt.glb'))source=source.replace('</head>','<link rel="preload" as="fetch" type="model/gltf-binary" href="/price-demos/7/assets/car-optimized/veloce-opening-meshopt.glb" crossorigin="anonymous" fetchpriority="low" media="(prefers-reduced-motion: no-preference)"></head>');
      if (!source.includes('/price-demos/motion/choreography.css')) source=source.replace('</head>','<link rel="stylesheet" href="/price-demos/motion/choreography.css"></head>');
      if (id===9 && !source.includes('/price-demos/motion/orbital-gallery.css')) source=source.replace('</head>','<link rel="stylesheet" href="/price-demos/motion/orbital-gallery.css"></head>');
      const brand={5:'atlas',6:'auralis',7:'veloce',8:'ora',9:'aether'}[id];
      const brandStyle=`/price-demos/motion/${brand}-motion.css`;
      if(!source.includes(brandStyle))source=source.replace('</head>',`<link rel="stylesheet" href="${brandStyle}"></head>`);
      if(id>=8&&!source.includes('/price-demos/motion/luxury-narratives.css'))source=source.replace('</head>','<link rel="stylesheet" href="/price-demos/motion/luxury-narratives.css"></head>');
      if(id===5&&!source.includes('/price-demos/motion/atlas-application-motion.css'))source=source.replace('</head>','<link rel="stylesheet" href="/price-demos/motion/atlas-application-motion.css"></head>');
      source=source.replace(/<script type="module" src="\/price-demos\/motion\/flagship\.js"><\/script>/g,'');
      if (!source.includes('/price-demos/motion/boot.js')) source=source.replace('</head>','<script defer src="/price-demos/motion/boot.js"></script></head>');
      if (!source.includes('/price-demos/motion/premium-night.css')) {
        source=source.replace(/<body\b/i,`<body data-tx-flagship="${id}"`)
          .replace(/(<meta[^>]*name="theme-color"[^>]*content=")[^"]+/i,'$1#000000')
          .replace('</head>','<link rel="stylesheet" href="/price-demos/motion/site-story.css"><link rel="stylesheet" href="/price-demos/motion/premium-night.css"></head>');
      }
      await writeFile(path,source);count++;
    }
  }
  console.log(`Flagship scroll choreography included in ${count} HTML entry points.`);
}
if(process.argv.includes('--source')) await applyFlagshipMotion();
