const fs=require('fs'),path=require('path');
const root='C:/Users/Admin/Desktop/MY JARVIS/jivadaya';
const comp=root+'/src/components';
const IMG=/(["'`])((?:https?:\/\/[^"'`\s]+|\/[^"'`\s]+|\.{1,2}\/[^"'`\s]+)\.(?:jpe?g|png|webp|avif|gif|svg)(?:\?[^"'`\s]*)?)\1/gi;
const IMG2=/(https?:\/\/images\.unsplash\.com\/[^"'`\s)]+)/gi;
function read(f){try{return fs.readFileSync(f,'utf8')}catch{return null}}
function resolveComp(name){for(const e of ['.tsx','.ts']){const p=path.join(comp,name+e);if(fs.existsSync(p))return p}return null}
function scan(file,seen,out){
  if(seen.has(file))return;seen.add(file);
  const t=read(file);if(!t)return;
  const lines=t.split(/\r?\n/);
  lines.forEach((l,i)=>{let m;IMG.lastIndex=0;while((m=IMG.exec(l))){out.push({url:m[2],file:path.basename(file),line:i+1})}
    {const rx=/IMG\s*\+\s*'([^']+)'/g;let q;while((q=rx.exec(l)))out.push({url:'/jivadaya-official/'+q[1],file:path.basename(file),line:i+1})}
    IMG2.lastIndex=0;while((m=IMG2.exec(l))){ if(!out.some(o=>o.url===m[1]&&o.line===i+1&&o.file===path.basename(file)))out.push({url:m[1],file:path.basename(file),line:i+1})}});
  const imp=/from\s+['"]\.\/([A-Za-z0-9_\/]+)['"]/g;let m;
  while((m=imp.exec(t))){const p=resolveComp(m[1]);if(p)scan(p,seen,out)}
  const dimp=/from\s+['"]\.\.\/data\/([A-Za-z0-9_]+)['"]/g;
  while((m=dimp.exec(t))){const p=root+'/src/data/'+m[1]+'.ts';if(fs.existsSync(p))scan(p,seen,out)}
}
const pages={
 'Home':['HelloAssoHero','LetsWatchVideoSection','LetsWatchBooksTear','TrevorNoah3DBooks','TrevorNoahEpisodesCounter','EmmausJourney','TrevorNoahPaperTear','MandeloSelectedWork','MandeloMethodology','OurPlaybook','AboutTeaser','MeetOurTeam','JoyRushBenefits','JoyRushReviews'],
 'Shop':['FeaturedBooks'],
 'Courses':['CoursesSection'],
 'Events':['EventsSection'],
 'Bookings':['BookingsSection'],
 'Our Services':['OurServicesPage'],
 'Organisation / About':['GrayReelSection'],
 'Join Us':['SevaOpportunitiesSection','TeamSection'],
 'Blog':['NewsSection'],
 'FAQ':['FAQSection'],
 'Contact':['ContactSection'],
 'Header & Footer (all pages)':['Navbar','Footer'],
};
const res={};
const global=new Set();
for(const [pg,secs] of Object.entries(pages)){res[pg]=[];for(const s of secs){const p=resolveComp(s);if(!p){res[pg].push({section:s,missing:true,items:[]});continue}
 const out=[];scan(p,new Set(),out);res[pg].push({section:s,items:out})}}
fs.writeFileSync(process.argv[2],JSON.stringify(res,null,1));
for(const [pg,secs] of Object.entries(res)){console.log(pg);for(const s of secs)console.log('  ',s.section,s.missing?'MISSING':[...new Set(s.items.map(i=>i.url))].length)}