import assert from 'node:assert/strict';
import {readFileSync,statSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
const walk=(p)=>readdirSync(p,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(join(p,d.name)):d.name.endsWith('.html')?[join(p,d.name)]:[]);
const all=walk('dist');assert.ok(all.length>50);
for(const f of all) {
 const html=readFileSync(f,'utf8');
 assert.ok(!/href="https:\/\/fonts\.googleapis\.com|href="https:\/\/fonts\.gstatic\.com/.test(html),f);
}
for(const f of ['ma-shan-zheng-labels','cormorant-garamond-italic-latin']){
 const p='dist/fonts/'+f+'.woff2';
 assert.ok(existsSync(p) && readFileSync(p).subarray(0,4).toString()==='wOF2' && statSync(p).size<32*1024);
}
assert.ok(statSync('dist/illustrations/seal-red-120.webp').size<4*1024);
assert.ok(existsSync('dist/illustrations/divider-bamboo.svg'));
assert.ok(/fetchpriority="high"/.test(readFileSync('dist/index.html','utf8')));
console.log('Blog performance guardrails pass for '+all.length+' built pages');
