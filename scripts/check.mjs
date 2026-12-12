import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import { projectFiles } from './project-files.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const routes = JSON.parse(await fs.readFile(path.join(root,'permanent-routes.json'),'utf8'));
let links = 0;
for (const route of routes) {
  const file = path.join(dist,route,'index.html');
  const html = await fs.readFile(file,'utf8');
  assert.match(html, /<html lang="de"/);
  assert.doesNotMatch(html,/fiktiv|Mock-Daten|Rheinkontor|Lindenhöfe|mail@elias-ter-schmitten/i);
  for(const [,raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if(/^(?:https?:|mailto:|tel:|#)/.test(raw)) continue;
    const [local, hash] = raw.split('#');
    let target = path.resolve(path.dirname(file),decodeURIComponent(local));
    if((await fs.stat(target)).isDirectory()) target = path.join(target,'index.html');
    assert.ok((await fs.stat(target)).isFile(), raw + ' fehlt in ' + route);
    if(hash) assert.match(await fs.readFile(target,'utf8'),new RegExp('id="'+hash+'"'));
    links++;
  }
  if(route !== '/') {
    assert.match(html,/<h1[^>]*id="page-title"/);
    assert.match(html,/js\/video-pages.js/);
    assert.doesNotMatch(html,/<iframe/); // YouTube wird erst bei bewusster Aktivierung geladen.
  }
}

for (const project of ['bachelorarbeit','gruenbruecke']) {
  const detail = await fs.readFile(path.join(dist,'projekte',project,'index.html'),'utf8');
  assert.match(detail,/Dateien zum Projekt →/);
  assert.match(detail,new RegExp('href="../../projekte/' + project + '/dateien/"'));
  const filePage = await fs.readFile(path.join(dist,'projekte',project,'dateien/index.html'),'utf8');
  assert.match(filePage,/Dateien ·/);
  assert.match(filePage,/Zur Projektbeschreibung/);
}

// Dateiverfügbarkeit, Umlaute und ungültige Downloadpfade prüfen.
const fixtureRoot = await fs.mkdtemp(path.join(os.tmpdir(),'ets-bim-files-'));
try {
  const folder = path.join(fixtureRoot,'assets/projekte/testprojekt');
  await fs.mkdir(folder,{recursive:true});
  await fs.writeFile(path.join(folder,'Übersicht Modell.txt'),'Testdokument');
  const file = {id:'uebersicht',title:'Übersicht',filename:'Übersicht Modell.txt'};
  const [result] = await projectFiles(fixtureRoot,{slug:'testprojekt',files:[file]});
  assert.equal(result.format,'TXT');
  assert.match(result.url,/%C3%9Cbersicht%20Modell.txt$/);
  assert.equal(result.size,'12 B');
  await assert.rejects(projectFiles(fixtureRoot,{slug:'testprojekt',files:[{...file,filename:'fehlt.pdf'}]}));
  await assert.rejects(projectFiles(fixtureRoot,{slug:'testprojekt',files:[{...file,filename:'../intern.pdf'}]}));
  await assert.rejects(projectFiles(fixtureRoot,{slug:'testprojekt',files:[file,file]}));
} finally {
  if(path.dirname(fixtureRoot) !== path.resolve(os.tmpdir()) || !path.basename(fixtureRoot).startsWith('ets-bim-files-')) throw Error('Ungültiger Testordner.');
  await fs.rm(fixtureRoot,{recursive:true,force:true});
}

// Zuordnung der echten Videos und unveränderte dauerhafte Adressen.
for (const [slug,id] of [['instandsetzung','PgGjz3wiZKM'],['umzugsmanagement','WpswdKZQ6ps'],['wiederkehrende-auftraege','c7BOuIe1IRg']]) {
  const html = await fs.readFile(path.join(dist,'videos/bachelorarbeit',slug,'index.html'),'utf8');
  assert.match(html,new RegExp('data-youtube-id="'+id+'"'));
  assert.match(html,/data-video-fullscreen/);
  assert.match(html,/data-seek="-10"/);
  assert.match(html,/data-seek="10"/);
  assert.ok(routes.includes('/videos/bachelorarbeit/'+slug+'/'));
}
const videoOverview = await fs.readFile(path.join(dist,'videos/index.html'),'utf8');
assert.match(videoOverview,/3 Videos verfügbar/);

// Einbettung, Spultasten, Vollbild und Querformat ohne externe Netzwerkaufrufe prüfen.
let click, replacement, playerEvents, currentTime = 25, seekTarget, fullscreenClick;
let fullscreenChanged, orientationType, unlocks = 0;
function seekButton(delta) {
  return { disabled:true, getAttribute:()=>String(delta), addEventListener(type,fn) { this.click = fn; } };
}
const seekButtons = [seekButton(-10),seekButton(10)];
const status = {textContent:''};
const fullscreen = {disabled:true,addEventListener(type,fn) { fullscreenClick=fn; }};
const controls = { hidden:true, querySelector:sel=>sel === '.video-player-status' ? status : fullscreen, querySelectorAll:()=>seekButtons };
let exitFullscreenClick;
const stage = {parentElement:{querySelector:()=>controls},closest:()=>stage,requestFullscreen:async()=>{document.fullscreenElement=stage;},appendChild(){}};
const button = {
  getAttribute: key => key === 'data-youtube-id' ? 'abcdefghijk' : 'Testvideo',
  addEventListener: (type,fn) => { if(type === 'click') click = fn; },
  replaceWith: frame => { replacement = frame; },
  closest:()=>stage
};
const document = {
  getElementById:()=>null,
  querySelectorAll:()=>[button],
  createElement: tag => ({ tag, setAttribute(){}, focus(){},closest:()=>stage,addEventListener:(type,fn)=>{if(tag==='button') exitFullscreenClick=fn;} }),
  addEventListener:(type,fn)=>{if(type === 'fullscreenchange') fullscreenChanged=fn;},
  fullscreenElement:null,exitFullscreen:async()=>{document.fullscreenElement=null;}
};
const window = {
  addEventListener(){},scrollY:0,location:{protocol:'http:',origin:'http://localhost:4173'},
  matchMedia:()=>({matches:true}),screen:{orientation:{lock:async type=>{orientationType=type;},unlock:()=>{unlocks++;}}},
  YT:{Player:function(frame,options) {playerEvents=options.events;}}
};
vm.runInNewContext(await fs.readFile(path.join(root,'js/video-pages.js'),'utf8'),{document,window,URLSearchParams});
assert.equal(replacement,undefined);
click();
assert.equal(replacement.tag,'iframe');
const embed = new URL(replacement.src);
assert.equal(embed.origin,'https://www.youtube-nocookie.com');
assert.equal(embed.pathname,'/embed/abcdefghijk');
for(const [key,value] of Object.entries({controls:'1',fs:'1',disablekb:'0',playsinline:'1',enablejsapi:'1',hl:'de',origin:'http://localhost:4173'})) assert.equal(embed.searchParams.get(key),value);
assert.equal(replacement.title,'Testvideo');
assert.equal(replacement.allowFullscreen,true);
assert.match(replacement.allow,/fullscreen/);
assert.equal(controls.hidden,false);
assert.equal(seekButtons[0].disabled,true);
await Promise.resolve();
playerEvents.onReady({target:{getCurrentTime:()=>currentTime,getDuration:()=>100,seekTo:time=>{seekTarget=time;}}});
assert.equal(seekButtons[0].disabled,false);
seekButtons[0].click(); assert.equal(seekTarget,15);
seekButtons[1].click(); assert.equal(seekTarget,35);
currentTime=3; seekButtons[0].click(); assert.equal(seekTarget,0);
currentTime=97; seekButtons[1].click(); assert.equal(seekTarget,100);
await fullscreenClick();
assert.equal(document.fullscreenElement,stage);
fullscreenChanged(); await new Promise(resolve=>setImmediate(resolve));
assert.equal(orientationType,'landscape');
exitFullscreenClick(); assert.equal(document.fullscreenElement,null);
fullscreenChanged(); assert.equal(unlocks,1);
playerEvents.onError(); assert.equal(seekButtons[0].disabled,true); assert.match(status.textContent,/nicht geladen/);
button.getAttribute = ()=>'invalid-id'; replacement=undefined; click();
assert.equal(replacement,undefined);
console.log(`${routes.length} feste Seiten und ${links} interne Verweise geprüft; Projektdateien und YouTube-Aktivierung erfolgreich.`);
