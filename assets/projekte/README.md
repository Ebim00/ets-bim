# Projektdateien bereitstellen

Dateien für die Bachelorarbeit in `bachelorarbeit/`, Dateien für die Grünbrücke in `gruenbruecke/` ablegen. Die Unterordner bei Bedarf anlegen.

Jede sichtbare Datei wird in `js/data.js` im zugehörigen Projekt unter `files` eingetragen. Beispielstruktur:

```js
files: [
  {
    id: 'ausarbeitung',
    title: 'Schriftliche Ausarbeitung',
    description: 'Dokumentation der Aufgabe, des Vorgehens und der Ergebnisse.',
    filename: 'ausarbeitung.pdf'
  }
]
```

`filename` muss exakt einer vorhandenen Datei im Projektordner entsprechen. Keine Ordnerpfade oder externen URLs eintragen. Dateien mit Leerzeichen und Umlauten werden unterstützt. Die Dateigröße und das Format ermittelt die Website automatisch.

Nur ausdrücklich eingetragene Dateien werden beim Build übernommen. Dieses README wird nicht veröffentlicht. Ohne vorhandene Datei bricht der Build ab, damit keine defekten Downloadlinks entstehen. Nach Änderungen `node scripts/build.mjs` und `node scripts/check.mjs` ausführen.

Die Übersichten behalten die festen Adressen `/projekte/bachelorarbeit/dateien/` und `/projekte/gruenbruecke/dateien/`. Datei-IDs und Dateinamen nach Veröffentlichung beibehalten, wenn bereits direkt darauf verwiesen wird. Der Dateiinhalt kann unter demselben Namen aktualisiert werden.
