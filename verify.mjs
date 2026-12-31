/* The release includes only the public marketing experience. Node 18+ and its built-ins suffice. */
import { readFileSync, statSync, readdirSync } from 'node:fs';
import { join, resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';
import { spawnSync } from 'node:child_process';
const root = dirname(fileURLToPath(import.meta.url));
const dir = resolve(process.argv[2] || join(root, 'public'));
const load = name => readFileSync(join(dir, name));
const asset = name => assert(statSync(join(dir, name)).size > 0, 'Missing ' + name);
const text = name => load(name).toString();
const html = text('index.html'), css = text('styles/main.css') + text('styles/workspace.css'), js = text('scripts/main.js') + text('scripts/workspace.js');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'Duplicate ID');
for (const [, uri] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (uri.startsWith('#')) assert(ids.includes(uri.slice(1)), uri);
  else if (uri.startsWith('https:')) assert.equal(new URL(uri).hostname,'app.tresle8.com');
  else asset(uri);
}
for (const [,uri] of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) asset('styles/'+uri);
assert.equal(css.split('{').length, css.split('}').length);
assert.equal((html.match(/<section /g)||[]).length, 6);
assert.equal((html.match(/<h1 /g)||[]).length, 1);
assert(html.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').includes('Building systems that leverage the best parts of AI for your business.'));
assert(!html.includes('<script>'));
assert(!/mailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(html+js+text('scripts/modules-data.js')));
assert(!/calculator|follow-up cost|approve it|[0-9] 000 signature/i.test(html+js));
assert(html.includes('https://app.tresle8.com/#/book/agri-pilot-demo'));
for (const name of ['opening','evidence']) {
  for (const ext of ['mp4','webm','vtt']) asset('assets/films/'+name+'.'+ext);
  assert(text('assets/films/'+name+'.vtt').startsWith('WEBVTT'));
}
for (const name of ['main','sculpture','modules-data','workspace']) {
  const check=spawnSync(process.execPath,['--check',join(dir,'scripts/'+name+'.js')]);
  assert.equal(check.status,0,check.stderr.toString());
}
const win={};
runInNewContext(text('scripts/modules-data.js'),{window:win});
const screens=win.TRESLE8_SCREENS, modules=screens.filter(m=>m.category!=='Platform');
assert.equal(screens.length,20);
assert.equal(modules.length,18);
assert.equal(new Set(screens.map(m=>m.id)).size,20);
for (const s of screens) {
  asset(s.screenshot);
  const image=load(s.screenshot);
  assert.equal(image.readUInt32BE(16),1024);
  assert.equal(image.readUInt32BE(20),s.id==='core-hub'?640:837);
}
for (const [,id] of html.matchAll(/data-screen="([^"]+)"/g)) assert(screens.find(m=>m.id===id));
for (const [group,n] of Object.entries({all:18,operations:8,workforce:5,governance:5,growth:4,'bundle-a':5})) {
  assert.equal(modules.filter(m=>m.filterGroups.includes(group)).length,n);
}

const workspace=text('scripts/workspace.js');
for (const name of ['machine','play-demo','platform-screen','screen-scroll','screen-nav','os-expand','fit-screen','all-apps','module-picker','tour-cursor','picker-list','search-modules','group-modules']) {
  assert(ids.includes(name),name);
}
assert(html.indexOf('scripts/workspace.js')<html.indexOf('scripts/main.js'));
assert(!/\bfetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon/.test(workspace));
assert(!/launchpad|osbar|id="windows"|product\.html|preview-shot|Sample data/.test(html+workspace));
assert(!/personal-ops\.png/.test(html+css+js+text('scripts/modules-data.js')));
for (const name of ['studio','evidence','claim','signature','namib']) asset('assets/motion/'+name+'.webp');
const main=text('scripts/main.js');
const markup=main.match(/const metallic = (\{[\s\S]+?\n  \});/);
assert(markup,'Missing platform icon map');
const names=JSON.parse(markup[1]);
assert.equal(new Set(Object.values(names)).size,20);
assert.deepEqual(Object.keys(names).sort(),Array.from(screens,m=>m.id).sort());
for(const m of screens){
  const icon='assets/metallic/'+names[m.id]+'.png';
  asset(icon);
  assert.equal(load(icon).readUInt32BE(16),256);
  assert.equal(load(icon).readUInt32BE(20),256);
}
for (const [,id] of html.matchAll(/data-module="([^"]+)"/g)) assert(names[id],id);
const scope={window:{}};
runInNewContext(workspace,scope);
assert.equal(typeof scope.window.mountWorkspace,'function');

// Check each destination and its image-relative position without a browser or network.
const extract=(src,first,last)=>src.slice(src.indexOf(first),src.indexOf(last,src.indexOf(first)));
const context={
  byId:new Map(screens.map(m=>[m.id,m])),
  document:{createElement(){
    return {dataset:{},style:{},classList:{add(v){this.name=v}},setAttribute(){},addEventListener(name,fn){this.click=fn}};
  }}
};
const helpers=extract(main,'const railIDs =','const changes =')+
  extract(main,'function mapScreen(','function inspect(')+
  extract(workspace,'const route =','function stop(')+';({mapScreen,railIDs,route})';
const {mapScreen,railIDs,route}=runInNewContext(helpers,context);
assert.equal(railIDs.length,17);
assert.equal(railIDs[7],'compliance-management-system');
assert.equal(railIDs[10],'operational-resilience');
const all={};
for(const s of screens){
  let target;
  const links=[];
  const container={replaceChildren(){links.length=0},append(key){links.push(key)}};
  mapScreen(s,container,id=>{target=id},()=>{target='picker'});
  const isHome=s.id==='core-hub';
  const rail=links.filter(a=>a.classList.name==='rail-key');
  assert.equal(rail.length,isHome?15:17);
  assert.deepEqual(rail.map(k=>k.dataset.open),Array.from(isHome?railIDs.slice(1,16):railIDs));
  all[s.id]=new Set();
  for (const l of links) {
    const [x,y,w,h]=Array.from(l.style.cssText.matchAll(/:([\d.]+)%/g),m=>Number(m[1]));
    assert(w>0&&h>0&&x+w<=100&&y+h<=100,'Invalid bounds '+s.id);
    target=undefined;
    l.click();
    assert.equal(target,l.dataset.open||'picker');
    if(target!=='picker') assert(context.byId.has(target),target);
    all[s.id].add(target);
  }
}
for(let i=1;i<route.length;i++) assert(all[route[i-1]].has(route[i]),'Missing tour link to '+route[i]);
assert(all['core-hub'].has('personal-ops'));
assert(all.marketplace.has('tresle8-live'));
assert.equal(createHash('sha256').update(load('assets/screenshots/personal-ops-public.png')).digest('hex'),
  '7991cb3fcacacacdb01ef8d560115a31260b086e0b840397d72c75745a4b5d1d','Unexpected calendar image');
console.log('Validated 20 product screen layouts, matching dashboard icons, sidebar shortcuts, tour route and redacted public calendar.');
const mod={exports:{}};
runInNewContext(text('scripts/sculpture.js'),{module:mod});
const mesh=mod.exports.shape();
assert.equal(mesh.groups.length,9);
assert.equal(mesh.groups[8].name,'Surround');
assert(mesh.data.every(Number.isFinite));
assert(mesh.faces.every(index=>index<mesh.data.length/9));
assert.equal(mesh.faces.length%3,0);
console.log('Checked 6 views, the interactive workspace, 18 modules, 2 system screens, 6 filters, 2 films, 8 pieces and the outer ring.');
function entries(folder){
  return readdirSync(folder,{withFileTypes:true}).flatMap(f=>f.isDirectory()?entries(join(folder,f.name)):[relative(dir,join(folder,f.name)).replaceAll('\\','/')]);
}
const ledger=JSON.parse(readFileSync(join(root,'verified-files.json'),'utf8'));
assert.deepEqual(entries(dir).sort(),Object.keys(ledger).sort(),'Missing or unexpected files in public folder');
for (const [name,digest] of Object.entries(ledger)) assert.equal(createHash('sha256').update(load(name)).digest('hex'),digest,name);
console.log('All '+Object.keys(ledger).length+' marketing files match the release.');
