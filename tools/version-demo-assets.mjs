import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,dirname,relative,sep} from 'node:path';

/** Version the whole static graph together, so a cached parent module cannot
 * retain an old child import after deployment. Authoring files stay untouched. */
export async function versionDemoAssets(root='dist/price-demos') {
  root=resolve(root); const files=[];
  async function walk(dir) { for (const item of await readdir(dir,{withFileTypes:true})) {
    const path=resolve(dir,item.name); if (item.isDirectory()) await walk(path); else files.push(path);
  }}
  await walk(root); files.sort(); const known=new Set(files), hash=createHash('sha256');
  const content=new Map();
  for (const path of files) { const bytes=await readFile(path); hash.update(relative(root,path));hash.update(bytes); if (/\.(?:html|css|js|gltf)$/.test(path)) content.set(path,bytes.toString('utf8')); }
  const release=hash.digest('hex').slice(0,16);
  for (const [path,source] of content) {
    const version=(url) => { if (/^(?:https?:|data:|blob:|\/\/)/.test(url)) return url;
      const clean=url.split(/[?#]/)[0]; const target=clean.startsWith('/price-demos/')?resolve(root,clean.slice('/price-demos/'.length)):resolve(dirname(path),clean);
      if (!target.startsWith(root+sep)||!known.has(target)) return url;
      const parsed=new URL(url,'https://demo.invalid/');parsed.searchParams.set('v',release);
      return clean+parsed.search+parsed.hash;
    };
    let output=source;
    if (path.endsWith('.gltf')) {
      const model=JSON.parse(source); for (const group of [model.buffers,model.images]) for (const item of group||[]) if (item.uri) item.uri=version(item.uri);
      output=JSON.stringify(model);
    } else output=source.replace(/(["'(])([^"'()\s<>]+\.(?:js|css|svg|webp|png|jpe?g|avif|woff2?|ttf|gltf|glb|bin)(?:\?[^"'()\s<>]*)?(?:#[^"'()\s<>]*)?)(["')])/g,(_,open,url,close)=>open+version(url)+close);
    if (output!==source) await writeFile(path,output);
  }
  console.log(`Static demo release: ${release}`); return release;
}
