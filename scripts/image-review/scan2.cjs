const fs=require('fs'),path=require('path');
const pub='C:/Users/Admin/Desktop/MY JARVIS/jivadaya/public';
const EXT='jpe?g|png|webp|avif|gif|svg';
const RX=new RegExp('([A-Za-z0-9_@%./\\\\-]+\\.(?:'+EXT+'))','gi');
function walk(d,o=[]){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p,o);else if(/\.(html|css|js|json|mjs)$/i.test(e.name))o.push(p)}return o}
function refs(dir,extra=[]){
  const files=[...walk(path.join(pub,dir)),...extra.map(e=>path.join(pub,e))].filter(f=>fs.existsSync(f));
  const out={};
  for(const f of files){const t=fs.readFileSync(f,'utf8');t.split(/\r?\n/).forEach((l,i)=>{let m;RX.lastIndex=0;while((m=RX.exec(l))){let u=m[1].replace(/\\/g,'/');if(/^https?:/.test(u)&&false)continue;
    let abs;if(u.startsWith('/'))abs=path.join(pub,u);else abs=path.join(path.dirname(f),u);
    if(fs.existsSync(abs)&&fs.statSync(abs).isFile()){const rel='/'+path.relative(pub,abs).replace(/\\/g,'/');(out[rel]=out[rel]||[]).push(path.basename(f)+':'+(i+1))}}})}
  return out;
}
const r={
 hero:refs('hero',['_astro/main.DvmdR-aL.js']),
 emmaus:refs('emmaus'),
 trevorBooksTear:refs('trevor-books'),
 grayReel:refs('gray-reel'),
};
for(const[k,v]of Object.entries(r))console.log(k,Object.keys(v).length,Object.keys(v).slice(0,6).join(' | '));
fs.writeFileSync(process.argv[2],JSON.stringify(r,null,1));