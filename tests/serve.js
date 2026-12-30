// خادم صغير لتجربة التطبيق على الكمبيوتر: npm start
const http=require('http'),fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..');
const T={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',webmanifest:'application/manifest+json',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2'};
const serve=(port,base='/Kalori/',patch=(p,b)=>b)=>new Promise(ok=>{const s=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);
  if(!p.startsWith(base)||p.includes('..')){r.writeHead(404);return r.end()}p=p.slice(base.length)||'index.html';
  fs.readFile(path.join(ROOT,p),(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[p.split('.').pop()]||'text/plain','cache-control':'no-store'});r.end(patch(p,b))})}).listen(port,()=>ok(s))});
module.exports={serve};
if(require.main===module)serve(8090).then(()=>console.log('http://localhost:8090/Kalori/'));
