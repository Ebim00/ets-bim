import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { projectFiles } from './project-files.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
const context = { window: {} };
vm.runInNewContext(await fs.readFile(path.join(root, 'js/data.js'), 'utf8'), context);
const site = context.window.SITE;
const shell = await fs.readFile(path.join(root, 'index.html'), 'utf8');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const siteUrl = site.siteUrl ? new URL(site.siteUrl.replace(/\/?$/, '/')) : null;
if (siteUrl && siteUrl.protocol !== 'https:') throw Error('Die dauerhafte Domain muss HTTPS verwenden.');

function withCanonical(html, route) {
  if (!siteUrl) return html;
  const href = esc(new URL(route, siteUrl).href);
  return html.replace('</head>', `  <link rel="canonical" href="${href}" />\n</head>`);
}

const slug = value => { if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) throw Error('Ungültige feste Adresse: ' + value); return value; };
const routes = ['/', '/videos/', '/projekte/'];
const youtubeId = video => {
  if (!video.youtubeUrl) return '';
  const u = new URL(video.youtubeUrl);
  if (u.protocol !== 'https:') throw Error('YouTube-Links müssen HTTPS verwenden.');
  let id;
  if (u.hostname === 'youtu.be') id = u.pathname.slice(1);
  else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(u.hostname)) {
    id = u.pathname === '/watch' ? u.searchParams.get('v') : u.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)\/?$/)?.[1];
  }
  if (!/^[A-Za-z0-9_-]{11}$/.test(id || '')) throw Error('Ungültiger YouTube-Link bei ' + video.id);
  return id;
};
const collectionPath = c => 'videos/' + slug(c.slug) + '/';
const videoPath = (c, v) => collectionPath(c) + slug(v.id) + '/';
const projectPath = p => 'projekte/' + slug(p.slug) + '/';
const filesPath = p => projectPath(p) + 'dateien/';
const projectLabels = { bachelorarbeit: 'Bachelorarbeit', gruenbruecke: 'Grünbrücke' };
const filesByProject = new Map();
const available = c => c.videos.filter(v => youtubeId(v)).length;
const collectionCard = (c, i, base) => `<a class="collection-card" href="${base + collectionPath(c)}"><span class="eyebrow">V–0${i+1} / ${esc(c.kicker)}</span><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p><span class="collection-card__foot mono">${available(c) ? available(c) + ' Videos verfügbar' : 'Videos in Vorbereitung'}<span aria-hidden="true">↗</span></span></a>`;
const list = values => '<ul class="detail-list">' + values.map(v => '<li>' + esc(v) + '</li>').join('') + '</ul>';

// Vor dem Schreiben prüfen: Bereits veröffentlichte QR-Adressen müssen erhalten bleiben.
const planned = [...routes];
for (const p of site.projects) {
  planned.push('/' + projectPath(p), '/' + filesPath(p));
  filesByProject.set(p.slug, await projectFiles(root, p));
}
for (const c of site.videoCollections) {
  if (!site.projects.some(p => p.slug === c.project)) throw Error('Fehlendes Projekt: ' + c.project);
  planned.push('/' + collectionPath(c));
  for (const v of c.videos) { youtubeId(v); planned.push('/' + videoPath(c,v)); }
}
if (new Set(planned).size !== planned.length) throw Error('Doppelte dauerhafte Adresse.');
for (const redirect of site.redirects || []) {
  if (!/^(?:[a-z0-9-]+\/)+$/.test(redirect.from) || !planned.includes('/' + redirect.to) || planned.includes('/' + redirect.from)) throw Error('Ungültige Weiterleitung.');
  planned.push('/' + redirect.from);
}
const lockFile = path.join(root, 'permanent-routes.json');
let locked = [];
try { locked = JSON.parse(await fs.readFile(lockFile, 'utf8')); } catch(e) { if(e.code !== 'ENOENT') throw e; }
const missing = locked.filter(route => !planned.includes(route));
if (missing.length) throw Error('Dauerhafte Adressen dürfen nicht entfallen: ' + missing.join(', '));
await fs.mkdir(out, { recursive: true });
for (const name of ['CNAME', 'css', 'js']) await fs.cp(path.join(root, name), path.join(out, name), { recursive: true });
await fs.writeFile(path.join(out, 'index.html'), withCanonical(shell, ''));
await fs.cp(path.join(root, 'assets/images'), path.join(out, 'assets/images'), { recursive: true });
const outputAssets = path.resolve(out, 'assets/projekte');
if (out !== path.join(root, 'dist') || !outputAssets.startsWith(out + path.sep)) throw Error('Ungültiger Ausgabeordner für Projektdateien.');
await fs.rm(outputAssets, { recursive: true, force: true });
for (const [projectSlug, files] of filesByProject) for (const file of files) {
  const target = path.join(out, 'assets/projekte', projectSlug, file.filename);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.copyFile(file.source, target);
}
const used = new Set(routes);

async function page(route, title, lead, body, active, crumbs = []) {
  if (used.has('/' + route) && !['videos/', 'projekte/'].includes(route)) throw Error('Doppelte Adresse: ' + route);
  used.add('/' + route);
  if (!routes.includes('/' + route)) routes.push('/' + route);
  const base = '../'.repeat(route.split('/').filter(Boolean).length);
  const nav = site.sections.map(s => `<a class="nav-link${s.id === active ? ' is-active' : ''}" ${s.id === active ? 'aria-current="page"' : ''} href="${base + (s.id === 'videos' ? 'videos/' : s.id === 'projects' ? 'projekte/' : '#' + s.id)}">${esc(s.nav)}</a>`).join('');
  const breadcrumbs = `<nav class="breadcrumbs mono" aria-label="Brotkrümelnavigation"><a href="${base}">Start</a>${crumbs.map(c => ' <span aria-hidden="true">/</span> ' + (c.href ? `<a href="${base + c.href}">${esc(c.label)}</a>` : `<span aria-current="page">${esc(c.label)}</span>`)).join('')}</nav>`;
  const html = shell.replace(/<title>.*?<\/title>/, `<title>${esc(title)} — ${esc(site.persona.name)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, '$1' + esc(lead))
    .replace('href="css/styles.css"', `href="${base}css/styles.css"`)
    .replace('href="css/videos.css"', `href="${base}css/videos.css"`)
    .replace('href="#hero" aria-label="Startseite"', `href="${base}" aria-label="Startseite"`)
    .replace('href="#hero">Zum Inhalt', 'href="#page-title">Zum Inhalt')
    .replace(/<nav class="header__nav"[^>]*><\/nav>/, `<nav class="header__nav" id="nav" aria-label="Seitennavigation">${nav}</nav>`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, '')
    .replace(/<main id="main">[\s\S]*?<\/main>/, `<main id="main"><section class="section page-section"><div class="container">${breadcrumbs}<div class="section__head"><p class="eyebrow">${active === 'videos' ? 'Videoarchiv / Wissen teilen' : 'Projekte / Modell & Information'}</p><h1 id="page-title" class="section__title" tabindex="-1">${esc(title)}</h1><p class="section__lead">${esc(lead)}</p></div>${body(base)}</div></section></main>`)
    .replace(/<footer class="plankopf"[^>]*><\/footer>/, `<footer class="plankopf"><div class="plankopf__base"><span>© ${new Date().getFullYear()} ${esc(site.persona.name)}</span><span>Modell · Information · Betrieb</span><a href="${base}videos/">Videos &amp; Erklärungen →</a></div></footer>`)
    .replace(/<script src="js\/data.js"><\/script>\s*<script src="js\/app.js"><\/script>/, `<script src="${base}js/video-pages.js"></script>`);
  const target = path.join(out, route, 'index.html');
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, withCanonical(html, route));
}

await page('videos/', 'Videos & Erklärungen', 'BIM-Projekte zum Ansehen und Nachvollziehen. Wähle ein Projekt und entdecke die zugehörigen Erklärvideos.', base => `<div class="video-collections">${site.videoCollections.map((c, i) => collectionCard(c, i, base)).join('')}</div>`, 'videos', [{label:'Videos'}]);

for (const c of site.videoCollections) {
  await page(collectionPath(c), c.title, c.description, base => {
    const cards = c.videos.map((v, i) => `<article class="video-card"><a class="video-card__link" href="${base + videoPath(c,v)}"><div class="video-card__plate"><span class="eyebrow">${String(i+1).padStart(2,'0')} / ${esc(c.project)}</span><span class="video-play" aria-hidden="true">▷</span><span class="mono video-status">${youtubeId(v) ? 'Video ansehen' : 'Noch nicht veröffentlicht'}</span></div><div class="video-card__body"><h2>${esc(v.title)}</h2><p>${esc(v.description)}</p><span class="text-link mono">${youtubeId(v) ? 'Zum Video' : 'Zum Thema'} →</span></div></a></article>`).join('');
    return `<div class="page-actions"><a class="text-link mono" href="${base}videos/">← Alle Videoprojekte</a><a class="text-link mono" href="${base}projekte/${esc(c.project)}/">Projektbeschreibung →</a></div>${c.videos.length ? `<div class="video-grid">${cards}</div>` : '<div class="empty-state"><span class="eyebrow">Projekteinblicke</span><h2>Hier entsteht der Videobereich zur Grünbrücke.</h2><p>Sobald die Videos veröffentlicht sind, findest du sie auf dieser Seite.</p></div>'}<aside class="video-note"><h2>Begleitmaterial zum Projekt</h2><p>${c.slug === 'bachelorarbeit' ? 'Diese Seite bündelt die Erklärvideos zur Bachelorarbeit. Du kannst sie über den QR-Code auf dem Plakat jederzeit wieder aufrufen.' : 'Die Projektbeschreibung erläutert bereits die Modellierung mit Dynamo und Revit sowie die Attribuierung der Grünbrücke.'}</p></aside>`;
  }, 'videos', [{label:'Videos',href:'videos/'},{label:c.slug === 'bachelorarbeit' ? 'Bachelorarbeit' : 'Grünbrücke'}]);
  for (const [i,v] of c.videos.entries()) {
    const id = youtubeId(v);
    await page(videoPath(c,v), v.title, v.description, base => `<div class="watch-layout"><div><div class="video-stage">${id ? `<button class="youtube-load" type="button" data-youtube-id="${esc(id)}" data-video-title="${esc(v.title)}"><span class="video-play" aria-hidden="true">▷</span><span>Video von YouTube laden</span><small>Beim Laden wird eine Verbindung zu YouTube hergestellt.</small></button>` : '<div class="video-placeholder"><span class="eyebrow">Erklärvideo / In Vorbereitung</span><span class="video-play" aria-hidden="true">▷</span><h2>Das Video folgt.</h2><p>Dieses Erklärvideo wurde noch nicht veröffentlicht. Die Projektbeschreibung ist bereits verfügbar.</p></div>'}</div>${id ? `<div class="video-controls" data-video-controls hidden><div class="video-controls__buttons"><button class="text-link mono" type="button" data-seek="-10" disabled aria-label="10 Sekunden zurück">−10 s</button><button class="text-link mono" type="button" data-seek="10" disabled aria-label="10 Sekunden vor">+10 s</button><button class="text-link mono" type="button" data-video-fullscreen disabled aria-label="Video im Vollbild ansehen">Vollbild ⛶</button></div><p class="video-player-status" role="status" aria-live="polite"></p></div><p class="video-external"><a class="text-link mono" href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener noreferrer">Direkt auf YouTube ansehen ↗</a></p><noscript><p>Das Video kann über den YouTube-Link geöffnet werden.</p></noscript>` : ''}${v.transcript ? `<details class="transcript"><summary>Video als Text nachlesen</summary><p>${esc(v.transcript)}</p></details>` : ''}</div><aside class="watch-aside"><span class="eyebrow">${String(i+1).padStart(2,'0')} / ${String(c.videos.length).padStart(2,'0')}</span><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p><a class="text-link mono" href="${base + collectionPath(c)}">← Alle Videos zum Projekt</a><a class="text-link mono" href="${base}projekte/${esc(c.project)}/">Projektbeschreibung →</a></aside></div><nav class="video-sequence" aria-label="Weitere Videos">${i ? `<a class="text-link" href="${base + videoPath(c,c.videos[i-1])}">← ${esc(c.videos[i-1].title)}</a>` : '<span></span>'}${i+1 < c.videos.length ? `<a class="text-link" href="${base + videoPath(c,c.videos[i+1])}">${esc(c.videos[i+1].title)} →</a>` : `<a class="text-link" href="${base + collectionPath(c)}">Zur Videoübersicht →</a>`}</nav>`, 'videos', [{label:'Videos',href:'videos/'},{label:c.slug === 'bachelorarbeit' ? 'Bachelorarbeit' : 'Grünbrücke',href:collectionPath(c)},{label:v.title}]);
  }
}

await page('projekte/', 'Ausgewählte Projekte', 'BIM vom Bauwerk bis zum Betrieb: dokumentierte Hochschul- und Abschlussprojekte.', base => `<div class="video-collections">${site.projects.map(p => `<a class="collection-card" href="${base + projectPath(p)}"><img class="project-collection-image" src="${base + esc(p.image.src)}" alt="${esc(p.image.alt)}" width="${p.image.width}" height="${p.image.height}" loading="lazy" decoding="async"><span class="eyebrow">${esc(p.year)} / ${esc(p.status)}</span><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p><span class="text-link mono">Projekt ansehen →</span></a>`).join('')}</div>`, 'projects', [{label:'Projekte'}]);
for (const p of site.projects) {
  await page(projectPath(p), p.title, p.summary, base => `<figure class="project-page-image"><img src="${base + esc(p.image.src)}" alt="${esc(p.image.alt)}" width="${p.image.width}" height="${p.image.height}" decoding="async"></figure><div class="project-page-grid"><div><div class="detail-block"><h2>Aufgabe & Vorgehen</h2>${list(p.contributions)}</div><div class="detail-block"><h2>Ergebnisse</h2>${list(p.outcomes)}</div><div class="project__tools">${p.tools.map(t => `<span class="tag mono">${esc(t)}</span>`).join('')}</div></div><aside class="specsheet"><div class="specsheet__head">Projektsteckbrief</div><dl>${[['Kontext',p.client],['Rolle',p.role],['Zeitraum',p.year],['Einordnung',p.type]].map(([k,v])=>`<div class="specrow"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><a class="project-video-cta mono" href="${base}videos/${esc(p.videoCollection)}/">Videos zum Projekt →</a><a class="project-video-cta mono" href="${base + filesPath(p)}">Dateien zum Projekt →</a></aside></div><div class="page-actions"><a class="text-link mono" href="${base}projekte/">← Alle Projekte</a><a class="text-link mono" href="${base}videos/${esc(p.videoCollection)}/">Videos zum Projekt →</a><a class="text-link mono" href="${base + filesPath(p)}">Dateien zum Projekt →</a></div>`, 'projects', [{label:'Projekte',href:'projekte/'},{label:p.slug === 'bachelorarbeit' ? 'Bachelorarbeit' : 'Grünbrücke'}]);

  const projectLabel = projectLabels[p.slug] || p.title;
  const files = filesByProject.get(p.slug);
  await page(filesPath(p), 'Dateien · ' + projectLabel,
    'Unterlagen und Arbeitsergebnisse zum Projekt „' + p.title + '“. Hier findest du die bereitgestellten Dateien zum Öffnen und Herunterladen.',
    base => '<div class="page-actions"><a class="text-link mono" href="' + base + projectPath(p) + '">← Zur Projektbeschreibung</a><a class="text-link mono" href="' + base + 'videos/' + esc(p.videoCollection) + '/">Videos zum Projekt →</a></div>' +
      (files.length ? '<div class="file-register">' + files.map((file, i) =>
        '<article class="file-card" id="datei-' + esc(file.id) + '"><div class="file-card__number mono">' + String(i+1).padStart(2,'0') + '</div><div class="file-card__body"><span class="eyebrow">' + esc(file.format) + ' / ' + esc(file.size) + '</span><h2>' + esc(file.title) + '</h2>' + (file.description ? '<p>' + esc(file.description) + '</p>' : '') + '<div class="file-card__actions"><a class="text-link mono" href="' + base + esc(file.url) + '" target="_blank" rel="noopener">Datei öffnen ↗</a><a class="text-link mono" href="' + base + esc(file.url) + '" download="' + esc(file.filename) + '">Herunterladen ↓</a></div></div></article>'
      ).join('') + '</div>' : '<div class="empty-state"><span class="eyebrow">Projektunterlagen</span><h2>Noch keine Dateien veröffentlicht.</h2><p>Hier werden die Unterlagen und Arbeitsergebnisse zum Projekt bereitgestellt, sobald sie verfügbar sind.</p></div>'),
    'projects', [{label:'Projekte',href:'projekte/'},{label:projectLabel,href:projectPath(p)},{label:'Dateien'}]);

}

// Entfernte Platzhalter aus Übersichten nehmen und bestehende Verweise erhalten.
for (const redirect of site.redirects || []) {
  const base = '../'.repeat(redirect.from.split('/').filter(Boolean).length);
  const href = base + redirect.to;
  await page(redirect.from, 'Zur Videoübersicht', 'Die Erklärvideos findest du in der Projektübersicht.', () => `<a class="text-link mono" href="${esc(href)}">Videos zur Bachelorarbeit öffnen →</a>`, 'videos');
  const target = path.join(out, redirect.from, 'index.html');
  const html = await fs.readFile(target, 'utf8');
  await fs.writeFile(target, html.replace('</head>', `<meta name="robots" content="noindex" /><meta http-equiv="refresh" content="0;url=${esc(href)}" /></head>`));
}

// Der Adressvertrag schützt gedruckte QR-Codes auch bei späteren Inhaltsänderungen.
await fs.writeFile(lockFile, JSON.stringify([...new Set([...locked, ...routes])], null, 2) + '\n');
await fs.writeFile(path.join(out, '404.html'), '<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Seite nicht gefunden</title><h1>Diese Seite wurde nicht gefunden.</h1><p>Bitte prüfe die Adresse oder öffne die <a href="/videos/">Videoübersicht</a>.</p></html>');
console.log('Website erstellt: ' + routes.length + ' feste Seiten in ' + out);
