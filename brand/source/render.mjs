// Draws every frame of the banner into the folder given as the first argument.
import {chromium} from 'playwright';import fs from 'fs';
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch(),p=await b.newPage({viewport:{width:820,height:460},deviceScaleFactor:2});
p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});
await p.goto(new URL('draw.html',import.meta.url).href);
const tl=await p.evaluate(()=>load()),list=[];
for(const [k,[scene,ticks]] of tl.entries()){await p.evaluate(k=>draw(k),k);const f=`${out}/${String(k).padStart(3,'0')}.png`;await p.locator('#bn').screenshot({path:f,omitBackground:true});list.push([f,ticks,scene])}
fs.writeFileSync(`${out}/list.json`,JSON.stringify(list));await b.close();
