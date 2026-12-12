# Dauerhafte Adressen und YouTube-Videos

Die Website übernimmt das Design des ZIP-Entwurfs. Profil, Kompetenzen, Projekte und wissenschaftliche Arbeiten bleiben auf der Startseite. Projekte und Videos erhalten zusätzlich eigene, direkt aufrufbare Seiten. Jede Adresse wird als echte HTML-Datei erzeugt. Ein Aufruf über QR-Code und das Neuladen einer Unterseite benötigen deshalb keine besondere Weiterleitung zum Startdokument.

## Öffentliche Struktur

| Adresse ab der eigenen Domain | Zweck |
| --- | --- |
| `/` | Persönliches Portfolio |
| `/projekte/` | Projektübersicht |
| `/projekte/bachelorarbeit/` | Aufgabe, Vorgehen und Ergebnisse der Bachelorarbeit |
| `/projekte/gruenbruecke/` | Modellprojekt Grünbrücke |
| `/projekte/bachelorarbeit/dateien/` | Dateien und Downloads zur Bachelorarbeit |
| `/projekte/gruenbruecke/dateien/` | Dateien und Downloads zur Grünbrücke |
| `/videos/` | Alle Videoprojekte; über den Reiter Videos erreichbar |
| `/videos/bachelorarbeit/` | Alle Erklärvideos zur Bachelorarbeit |
| `/videos/gruenbruecke/` | Videos zum Projekt Grünbrücke |
| `/videos/bachelorarbeit/fensterfamilie/` | Parametrische Fensterfamilie (in Vorbereitung) |
| `/videos/bachelorarbeit/instandsetzung/` | Instandsetzung in Dalux FM |
| `/videos/bachelorarbeit/umzugsmanagement/` | Umzugsmanagement |
| `/videos/bachelorarbeit/wiederkehrende-auftraege/` | Wiederkehrende Arbeitsaufträge |

## QR-Code auf dem Plakat

Für die gesamte Videoübersicht ist das feste Ziel **die eigene Domain mit `/videos/`**. Soll der QR-Code unmittelbar alle Erklärvideos zur Bachelorarbeit öffnen, ist **die eigene Domain mit `/videos/bachelorarbeit/`** das passendere Ziel. Beide Adressen sind dauerhaft vorgesehen. Es wird eine normale HTTPS-Adresse im QR-Code gespeichert; ein kostenpflichtiger QR-Weiterleitungsdienst ist nicht erforderlich.

Die vorgesehene Domain ist `ets-bim.de`. Vor dem Druck prüfen, ob der QR-Code auf die gewünschte Seite unter dieser Domain führt und die Seite erreichbar ist. Wenn ein bereits gedruckter QR-Code auf eine andere Adresse führt, dort eine dauerhafte Weiterleitung einrichten.

Die Domain sollte dauerhaft selbst verwaltet werden. Ein Hosting-Wechsel ändert dann lediglich die Zuordnung der Domain. Die Pfade bleiben bestehen. Die lokale Vorschau ist keine öffentliche QR-Adresse.

## YouTube-Links später ergänzen

In `js/data.js` unter `videoCollections` steht je Thema ein Datensatz. Der Wert `youtubeUrl` ist zunächst leer. Dort später den vollständigen YouTube-Link eintragen. Unterstützt werden normale Watch-Links, youtu.be sowie Shorts- und Live-Links. Titel und Beschreibung können jederzeit angepasst werden.

Danach `node scripts/build.mjs` und `node scripts/check.mjs` ausführen und den neuen Inhalt von `dist/` veröffentlichen. Es gibt weder eine Datenbank noch eine Abhängigkeit von einem Videodienst für die Seitenadressen. Ein YouTube-Video kann ausgetauscht werden, indem nur `youtubeUrl` ersetzt wird.

Die Videos müssen auf YouTube öffentlich oder nicht gelistet sein und Einbetten erlauben. Private Videos funktionieren für öffentliche Besucher nicht. Der Player wird nach einem Klick über youtube-nocookie.com geladen. Vorher gibt es keine YouTube-Einbettung und keine extern geladenen Vorschaubilder. Ein zusätzlicher Link öffnet das Video direkt auf YouTube. Nach Einbindung der echten Videos muss ihre Abspielbarkeit mit den tatsächlichen YouTube-Einstellungen geprüft werden.

Die drei Anwendungsszenarien sind jetzt zugeordnet: Instandsetzung (`PgGjz3wiZKM`), Umzugsmanagement (`WpswdKZQ6ps`) und wiederkehrende Arbeitsaufträge (`c7BOuIe1IRg`). Sie stehen am Anfang der Sammlung. Die bisherigen Adressen bleiben erhalten; als einziges noch ausstehendes Thema bleibt die parametrische Fensterfamilie vorbereitet. Die entfernten Platzhalter für Modellierung und IFC-Attribute sind nicht mehr in der Übersicht oder der Videonavigation enthalten; ihre bisherigen Adressen führen zur Sammlung zurück.

Der eingebettete YouTube-Player bietet seine eigene Zeitleiste, Wiedergabesteuerung, Lautstärke, Einstellungen und Vollbildtaste. `controls=1`, `fs=1` und `disablekb=0` sind ausdrücklich aktiviert. Die IFrame Player API ergänzt außerhalb des Players Tasten für zehn Sekunden vor/zurück. Beim Vollbild versucht die Website auf Touchgeräten, die Bildschirmorientierung auf Querformat zu setzen; beim Verlassen wird eine selbst gesetzte Sperre wieder aufgehoben. Fehlende Unterstützung oder Ablehnung durch das Gerät wird abgefangen. Auf iPhone/iPad und in manchen eingebetteten Browsern entscheidet der native Player über Vollbild und Rotation. Doppelklick- und Doppeltipp-Gesten im Player werden durch YouTube und den Browser gesteuert; die zusätzlichen Spultasten sind unabhängig davon verfügbar, sobald der Player bereit ist.

Optional kann `transcript` einen Text zum Video enthalten. Ohne Link erscheint ein klar gekennzeichneter Vorbereitungszustand. Neue Videos werden innerhalb derselben Sammlung ergänzt, neue Projekte durch eine weitere Sammlung. Reihenfolge und sichtbare Überschriften beeinflussen die Adressen nicht.

## Adressen erhalten

### Dateien zum Projekt

Beide Projektbeschreibungen verlinken neben den Videos auch eine eigene Dateiseite. Die Dateien werden unter `assets/projekte/bachelorarbeit/` bzw. `assets/projekte/gruenbruecke/` abgelegt und im jeweiligen Projekt unter `files` in `js/data.js` mit `id`, `title`, `description` und `filename` eingetragen. Eine genaue Beispielstruktur steht in `assets/projekte/README.md`.

Nur eingetragene und tatsächlich vorhandene Dateien werden veröffentlicht. Dateigröße und Format werden automatisch ermittelt. Besucher können eine Datei öffnen oder herunterladen. Ohne Einträge erscheint ein Hinweis, dass noch keine Dateien veröffentlicht wurden. Die beiden Übersichtsadressen sind Teil des geschützten Adressvertrags.

### Bestehende Verweise schützen

`slug` einer Sammlung bzw. eines Projekts und `id` eines Videos sind feste Schlüssel. Sie dürfen nach Veröffentlichung nicht umbenannt, neu vergeben oder entfernt werden. `permanent-routes.json` enthält den Adressvertrag. Der Build bricht ab, wenn eine eingetragene Adresse nicht mehr erzeugt wird. Die Datei gehört zum Quellstand und darf nicht zur Umgehung dieses Schutzes gelöscht werden.

Wenn ein Inhalt entfällt, seine Seite als Hinweis-/Archivseite behalten. Bei einer später unvermeidbaren Umbenennung muss die alte Adresse durch eine dauerhafte 301-Weiterleitung beim Hoster erhalten bleiben. Bei einem zukünftigen Framework-Wechsel ist dieselbe Adressliste weiterzuverwenden.

## Inhaltliche Grundlage

Ergänzt wurden die anhand der vorhandenen Ausarbeitungen nachvollziehbaren Themen der Bachelorarbeit und des Grünbrückenprojekts: CAD/Revit, parametrische Fenster, TGA-Aufbereitung, Property Sets und IFC-Mapping, Dalux-FM-Abläufe sowie Dynamo, Revit und D5 Render bei der Grünbrücke. Die Hochschularbeiten werden als solche eingeordnet; es werden keine Auftraggeberleistungen behauptet.

Fiktive Referenzprojekte, Publikationen, Berufsjahre, Flächenkennzahlen und Platzhalter-Kontaktdaten des Entwurfs wurden ersetzt oder entfernt. Konkrete Berufsstationen, Hochschulbezeichnung, öffentliche Kontaktadresse und Profilfoto können nach bestätigten Angaben ergänzt werden. Die grafischen Baukörper sind als schematische Darstellungen markiert.
