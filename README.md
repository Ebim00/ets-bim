# Elias ter Schmitten – BIM, CAFM und digitales Bauen

Die vorhandene Website aus ets-bim.zip wurde im bestehenden Elementstil erweitert. Raster, Farben, Schriften, Hell-/Dunkelmodus und das Planmotiv bleiben erhalten. Neu sind belegte Projektinhalte und ein dauerhaft adressierbarer Videobereich für YouTube.

## Vorschau starten

Node.js genügt. Es gibt keine zu installierenden Pakete.

```text
node scripts/build.mjs
node scripts/check.mjs
node scripts/preview.mjs
```

Danach http://localhost:4173/ öffnen. Der Videoreiter liegt unter http://localhost:4173/videos/.

## Inhalte pflegen

- js/data.js: Profil, Kompetenzen, Projekte, Arbeiten und Video-Links.
- index.html und js/app.js: bestehendes Portfolio.
- css/styles.css: unverändertes ursprüngliches Design-System.
- css/videos.css: ergänzende Komponenten im selben Stil.
- scripts/build.mjs: erzeugt die fertige Website in dist/.
- js/video-pages.js: Bedienung der Unterseiten und YouTube-Player.
- assets/projekte/: ausdrücklich zu veröffentlichende Projektdateien; Anleitung im dortigen README.
- scripts/project-files.mjs: prüft vorhandene Projektdateien und bereitet Downloads vor.
- permanent-routes.json: feste Adressen zum Schutz gedruckter QR-Codes.
- ARCHITEKTUR.md: Adressstruktur, QR-Ziele und Anleitung für YouTube.

## Veröffentlichung auf GitHub Pages

`.github/workflows/pages.yml` baut und prüft die Website bei jedem Push auf `main` und veröffentlicht `dist/`. In den Repository-Einstellungen unter **Pages** als Quelle **GitHub Actions** wählen und `ets-bim.de` als **Custom domain** hinterlegen. Die Domain steht auch in `CNAME`.

Adressen wie `/videos/` und `/projekte/bachelorarbeit/` werden jeweils durch eine `index.html` in ihrem Verzeichnis bedient. Änderungen an den Quellen vornehmen. Der Build legt die fertigen Seiten in `dist/` ab.
