import http from 'node:http';
import fs from 'node:fs';
import { resolve, dirname, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)), 'public');
const mime={'.html':'text/html; charset=utf-8','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png',
  '.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.vtt':'text/vtt; charset=utf-8',
  '.webm':'video/webm','.mp4':'video/mp4'};
const port=Number(process.env.PORT||5177);
http.createServer((req,res)=>{
  try {
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const target=resolve(root,path==='/'?'index.html':'.'+path);
    if (!target.startsWith(root+sep)||!fs.statSync(target).isFile()) throw new Error();
    const size=fs.statSync(target).size, headers={'Content-Type':mime[extname(target)]||'application/octet-stream',
      'Cache-Control':'no-store','Accept-Ranges':'bytes'};
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
    const start=range?Number(range[1]):0,end=range?.[2]?Math.min(Number(range[2]),size-1):size-1;
    if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
    if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
    headers['Content-Length']=end-start+1;
    res.writeHead(range?206:200,headers);
    if(req.method==='HEAD')return res.end();
    fs.createReadStream(target,{start,end}).on('error',()=>res.destroy()).pipe(res);
  }catch{res.writeHead(404);res.end('Resource unavailable')}
}).listen(port,'127.0.0.1',()=>console.log('TRESLE8 preview at http://127.0.0.1:'+port+'/'));
