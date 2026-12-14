const fs=require('fs'),path=require('path');
const sp=process.argv[2];
const pub='C:/Users/Admin/Desktop/MY JARVIS/jivadaya/public';
const scan=JSON.parse(fs.readFileSync(sp+'/scan.json','utf8'));
const scan2=JSON.parse(fs.readFileSync(sp+'/scan2.json','utf8'));
const hero=JSON.parse(fs.readFileSync(sp+'/hero.json','utf8'));
function list(dir,filter){const o=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())w(p);else if(/\.(jpe?g|png|webp|avif|gif|svg)$/i.test(e.name)){const rel='/'+path.relative(pub,p).replace(/\\/g,'/');if(!filter||filter(rel,fs.statSync(p).size))o.push(rel)}}})(path.join(pub,dir));return o}
function codeText(dirs){let t='';for(const d of dirs){(function w(p){if(!fs.existsSync(p))return;const st=fs.statSync(p);if(st.isDirectory()){for(const e of fs.readdirSync(p))w(path.join(p,e))}else if(/\.(html|css|js|json|mjs)$/i.test(p)&&st.size<6e6)t+=fs.readFileSync(p,'utf8')+'\n'})(path.join(pub,d))}return t}
// only keep image files whose name is actually referenced by the replica's code (drops leftover unused files)
function usedOnly(urls,dirs){const t=codeText(dirs);const dt=decodeURIComponent;return urls.filter(u=>{const b=dt(u.split('/').pop());return t.includes(b)||t.includes(encodeURIComponent(b))||t.includes(b.replace(/-p-\d+(\.\w+)$/,'$1'))})}const replica={
 'Hero (logo intro + photo mosaic)':{page:'Home',items:usedOnly(list('intro/assets',r=>!/\.svg$/.test(r)),['hero','_astro']).map(u=>({url:u,note:'hero iframe /hero'}))},
 'Our Playbook':{page:'Home',items:(()=>{const t=fs.readFileSync('C:/Users/Admin/Desktop/MY JARVIS/jivadaya/src/data/playbook.ts','utf8');const o=new Set();let m;
   const rx=/['"`]([\w\-.]+\.(?:jpe?g|png|webp|avif))['"`]/gi;while((m=rx.exec(t))){const f=m[1];
    for(const p of ['/assets/images/'+f,'/playbook/img/'+f])if(fs.existsSync(pub+p)){o.add(p);break}}
   return [...o].map(u=>({url:u,note:'playbook.ts (in use)'}))})()},
 'Emmaus journey':{page:'Home',items:usedOnly(list('emmaus/images',r=>!/favicons|noise|paper-/.test(r)),['emmaus']).map(u=>({url:u,note:'public/emmaus'}))},
 'Books 3D / paper-tear artwork (Trevor replica)':{page:'Home',items:usedOnly(list('trevor-books/cdn.prod.website-files.com',(r,s)=>!/-p-\d+/.test(r)&&s>8000&&/\.(webp|png|jpe?g)$/i.test(r)),['trevor-books','paper-tear']).map(u=>({url:u,note:'public/trevor-books'}))},
 'Gray reel (organisation page)':{page:'Organisation / About',items:Object.keys(scan2.grayReel).filter(u=>!/favicon|apple-touch|cursor/.test(u)).map(u=>({url:u,note:'public/gray-reel'}))},
};
// merge into page structure
const pages={};
const order=['Header & Footer (all pages)','Home','Shop','Courses','Events','Bookings','Our Services','Organisation / About','Join Us','Blog','FAQ','Contact'];
for(const p of order)pages[p]=[];
for(const [pg,secs] of Object.entries(scan))for(const s of secs){
  const seen=new Map();for(const i of s.items){const k=i.url;if(!seen.has(k))seen.set(k,{url:k,note:i.file+':'+i.line});}
  pages[pg].push({section:s.section,items:[...seen.values()]});}
for(const[name,r]of Object.entries(replica)){const sec=pages[r.page].find(x=>x.section===name);
  const entry={section:name,items:r.items};
  // put iframe sections in place of the empty React wrapper where possible
  pages[r.page].push(entry)}
// drop empty sections
for(const p of order)pages[p]=pages[p].filter(s=>s.items.length);
const NAMES={
 LetsWatchVideoSection:'About / Founder video banner',
 TrevorNoahEpisodesCounter:'Impact numbers (centres, festivals, books)',
 MandeloSelectedWork:'Events (Home scrolling cards)',
 MandeloMethodology:'Our bookings (Home: Bhagavatam, Bus, Vehicle pūjā)',
 AboutTeaser:'About us short teaser',
 MeetOurTeam:'Meet our team (Home carousel)',
 JoyRushBenefits:'Sacred books cover animation',
 FeaturedBooks:'Book shop',
 CoursesSection:'Course cards',
 BookingsSection:'Booking cards',
 OurServicesPage:'Our Services cards',
 SevaOpportunitiesSection:'Volunteer openings',
 TeamSection:'Team page photos',
 NewsSection:'Blog articles',
 Navbar:'Header (top bar: logo)'
};const ids=new Map();let n=0;
const idOf=u=>{if(!ids.has(u))ids.set(u,++n);return ids.get(u)};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const src=u=>u.startsWith('http')?u:encodeURI(u).replace(/#/g,'%23');
// ---- change tracking: baseline.json = snapshot of images per section (created on first run, or with --reset)
const bpath=sp+'/baseline.json';const reset=process.argv.includes('--reset');
const current={};for(const p of order)for(const s of pages[p])current[p+'::'+(NAMES[s.section]||s.section)]=s.items.map(i=>i.url);
if(reset||!fs.existsSync(bpath))fs.writeFileSync(bpath,JSON.stringify({at:new Date().toISOString(),sections:current},null,1));
const base=JSON.parse(fs.readFileSync(bpath,'utf8'));
const exists=u=>u.startsWith('http')||fs.existsSync(pub+decodeURI(u));
let changedCount=0;
let body='';let toc='';
for(const p of order){if(!pages[p].length)continue;
 toc+=`<a href="#" data-p="${p.replace(/\W+/g,'')}" onclick="show(this.dataset.p);return false">${esc(p)}</a>`;
 body+=`<div class="page" data-page="${p.replace(/\W+/g,'')}"><h2>${esc(p)}</h2>`;
 for(const s of pages[p]){
  const key=p+'::'+(NAMES[s.section]||s.section);const old=base.sections[key];
  const cur=new Set(s.items.map(i=>i.url));
  const removed=old?old.filter(u=>!cur.has(u)):[];
  const nNew=old?s.items.filter(i=>!old.includes(i.url)).length:0;changedCount+=nNew;
  body+=`<h3>${esc(NAMES[s.section]||s.section)} <small>${s.items.length} images</small>${nNew?` <span class="chg">${nNew} changed</span>`:''}</h3><div class="grid">`;
  for(const i of s.items){const id=idOf(i.url);const name=decodeURIComponent(i.url.split('?')[0].split('/').pop());const isNew=old&&!old.includes(i.url);
   body+=`<label class="card${isNew?' new':''}" data-id="${id}"><input type="checkbox" value="${id}">${isNew?'<span class="badge">CHANGED</span>':''}<div class="im"><img loading="lazy" src="${src(i.url)}" alt=""></div><div class="meta"><b>#${id}</b> <span title="${esc(i.url)}">${esc(name.length>34?name.slice(0,31)+'…':name)}</span><em>${esc(i.note||'')}</em></div></label>`}
  body+='</div>';
  if(removed.length){body+=`<div class="old"><b>Replaced (old images no longer used here):</b> `+removed.map(u=>`<span class="oldi">${exists(u)?`<img src="${src(u)}" alt="">`:''}<s>${esc(decodeURIComponent(u.split('/').pop()))}</s></span>`).join('')+'</div>'}
 }; body+='</div>'}
const html=`<!doctype html><html><head><meta charset="utf-8"><title>Image review</title><style>
body{font-family:system-ui,sans-serif;margin:0;background:#faf5eb;color:#2c1a12}
header{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid #ecdcc4;padding:10px 20px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
header nav{display:flex;gap:10px;flex-wrap:wrap;font-size:13px}header nav a{color:#c2570c;text-decoration:none;padding:5px 12px;border-radius:99px;border:1px solid #ecdcc4}header nav a.on{background:#c2570c;color:#fff;border-color:#c2570c}.page{display:none}.page.on{display:block}
#sel{font-weight:600;color:#c2570c}button{background:#c2570c;color:#fff;border:0;border-radius:99px;padding:7px 14px;cursor:pointer}
main{padding:10px 20px 80px}h2{margin:36px 0 6px;font-size:26px;border-bottom:3px solid #e17726;padding-bottom:6px}h3{margin:22px 0 10px;font-size:17px}h3 small{color:#999;font-weight:400}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px}
.card{background:#fff;border:2px solid #ecdcc4;border-radius:12px;overflow:hidden;cursor:pointer;position:relative;display:block}
.card input{position:absolute;top:8px;left:8px;width:20px;height:20px;z-index:2}
.card:has(input:checked){border-color:#c2570c;box-shadow:0 0 0 3px rgba(194,87,12,.25)}
.im{height:130px;background:#eee repeating-conic-gradient(#e5e5e5 0 25%,#f5f5f5 0 50%) 0 0/16px 16px;display:flex;align-items:center;justify-content:center}
.im img{max-width:100%;max-height:100%;object-fit:contain}.meta{padding:7px 9px;font-size:12px;line-height:1.35}.meta b{color:#c2570c;font-size:14px}.meta em{display:block;color:#999;font-style:normal}
.badge{position:absolute;top:8px;right:8px;z-index:2;background:#16a34a;color:#fff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px}.card.new{border-color:#16a34a}.chg{background:#16a34a;color:#fff;font-size:11px;padding:2px 9px;border-radius:99px;font-weight:600;margin-left:6px}
.old{margin:10px 0;font-size:12px;color:#777}.oldi{display:inline-flex;align-items:center;gap:5px;margin:4px 10px 0 0}.oldi img{height:34px;border-radius:4px;opacity:.6}body.only .card:not(.new){display:none}
</style></head><body><header><strong>Image review (${n} unique images)</strong><span class="chg" style="margin:0">${changedCount} changed since ${esc(base.at.slice(0,16).replace('T',' '))}</span><button onclick="document.body.classList.toggle('only')">Show changed only</button><span id="sel">Selected: none</span><button onclick="navigator.clipboard.writeText(sel())">Copy IDs</button><button onclick="document.querySelectorAll('input:checked').forEach(i=>i.checked=false);u()">Clear</button><nav>${toc}</nav></header><main>${body}</main>
<script>const sel=()=>[...document.querySelectorAll('input:checked')].map(i=>'#'+i.value).filter((v,i,a)=>a.indexOf(v)===i).join(', ');const u=()=>document.getElementById('sel').textContent='Selected: '+(sel()||'none');document.addEventListener('change',u);function show(p){document.querySelectorAll('.page').forEach(e=>e.classList.toggle('on',e.dataset.page===p));document.querySelectorAll('header nav a').forEach(a=>a.classList.toggle('on',a.dataset.p===p));scrollTo(0,0);location.hash=p}let L0=null;setInterval(async()=>{try{const t=(await (await fetch(location.pathname,{cache:'no-store'})).text()).length;if(L0===null)L0=t;else if(t!==L0)location.reload()}catch{}},4000);show((location.hash||'').slice(1)||document.querySelector('.page').dataset.page);</script></body></html>`;
fs.writeFileSync(pub+'/_image-review.html',html);
console.log('unique',n);for(const p of order)console.log(p,pages[p].map(s=>s.section+':'+s.items.length).join(' | '));
