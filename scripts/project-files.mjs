import fs from 'node:fs/promises';
import path from 'node:path';

// Nur explizit in data.js eingetragene Projektdateien gelangen in die Website.
export async function projectFiles(root, project) {
  const assetRoot = path.resolve(root, 'assets/projekte', project.slug);
  const ids = new Set();
  return Promise.all((project.files || []).map(async file => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(file.id) || ids.has(file.id)) throw Error('Ungültige oder doppelte Datei-ID: ' + file.id);
    ids.add(file.id);
    if (!file.title || typeof file.filename !== 'string' || !file.filename || /[\\/#?]/.test(file.filename) || file.filename === '..') throw Error('Ungültige Projektdatei: ' + file.id);
    const source = path.resolve(assetRoot, file.filename);
    const realRoot = await fs.realpath(assetRoot);
    const realSource = await fs.realpath(source);
    if (!realSource.startsWith(realRoot + path.sep)) throw Error('Datei außerhalb des Projektordners: ' + file.id);
    const stat = await fs.stat(realSource);
    if (!stat.isFile()) throw Error('Projektdatei fehlt: ' + file.filename);
    const size = stat.size < 1024 ? stat.size + ' B' : stat.size < 1024 * 1024 ? (stat.size / 1024).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' KB' : (stat.size / (1024 * 1024)).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' MB';
    return { ...file, source: realSource, size, format: path.extname(file.filename).slice(1).toUpperCase() || 'DATEI', url: 'assets/projekte/' + project.slug + '/' + encodeURIComponent(file.filename) };
  }));
}
