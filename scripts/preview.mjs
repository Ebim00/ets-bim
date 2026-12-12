import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const port = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.json':'application/json; charset=utf-8','.pdf':'application/pdf','.zip':'application/zip','.txt':'text/plain; charset=utf-8','.ifc':'application/octet-stream','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document','.pptx':'application/vnd.openxmlformats-officedocument.presentationml.presentation'};
http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url,'http://localhost');
    let name = decodeURIComponent(url.pathname);
    let target = path.resolve(root, '.' + name);
    if (target !== root && !target.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    const stat = await fs.stat(target);
    if(stat.isDirectory()) {
      if(!name.endsWith('/')) { res.writeHead(301,{Location:name+'/'+url.search}).end(); return; }
      target = path.join(target,'index.html');
    }
    const body = await fs.readFile(target);
    res.writeHead(200,{'Content-Type':types[path.extname(target)] || 'application/octet-stream','Cache-Control':'no-cache'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch { res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'}).end(await fs.readFile(path.join(root,'404.html'))); }
}).listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port));
