// Regenerates public/_image-review.html. Usage: node scripts/image-review/run.js [--reset]
const {execFileSync}=require('child_process'),path=require('path'),fs=require('fs');
const d=__dirname;
for(const [s,o] of [['scan.cjs','scan.json'],['scan2.cjs','scan2.json']])execFileSync('node',[path.join(d,s),path.join(d,o)],{stdio:'inherit'});
execFileSync('node',[path.join(d,'gen.cjs'),d,...process.argv.slice(2)],{stdio:'inherit'});