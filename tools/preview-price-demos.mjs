import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {priceDemoResponse} from '../shared/price-demos.js';
const root=fileURLToPath(new URL('../public/',import.meta.url));
const port=Number(process.env.CANVAS_DEMO_PREVIEW_PORT||4208);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.json':'application/json','.ico':'image/x-icon'};
async function asset(request){const pathname=decodeURIComponent(new URL(request.url).pathname);let file=resolve(root,'.'+pathname);if(file!==resolve(root)&&!file.startsWith(resolve(root)+sep))return new Response('Not found',{status:404});try{const info=await stat(file);if(info.isDirectory())file=resolve(file,'index.html');}catch{if(!extname(file))file+='.html';}try{return new Response(await readFile(file),{headers:{'Content-Type':mime[extname(file)]||'application/octet-stream'}});}catch{return new Response('Not found',{status:404});}}
const server=createServer(async(req,res)=>{try{const request=new Request(`http://127.0.0.1:${port}${req.url}`,{method:req.method||'GET'});const path=new URL(request.url).pathname;let response;if(path==='/'||path==='/index.html')response=Response.redirect(`http://127.0.0.1:${port}/demo`,302);else if(path.startsWith('/demo'))response=await priceDemoResponse(request,{ASSETS:{fetch:asset}});else response=await asset(request);response??=new Response('Not found',{status:404});res.writeHead(response.status,Object.fromEntries(response.headers));if(req.method==='HEAD')res.end();else res.end(Buffer.from(await response.arrayBuffer()));}catch{res.writeHead(500,{'Content-Type':'text/plain'});res.end('Preview unavailable.');}});
server.listen(port,'127.0.0.1',()=>console.log(`Canvas demo preview: http://127.0.0.1:${port}/demo`));
process.on('SIGINT',()=>server.close(()=>process.exit(0)));
