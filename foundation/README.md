# Tankothek – Fundament

Stand vom 17.12.2026. **Entwicklungsvorschau, kein produktiver Domain-Launch.** Die bisherigen Chat-Prototypen V0.3/V0.5/V0.1 wurden nicht als Quelldateien übernommen: Die alten Sandbox-Links sind belegt, die Dateien in diesem Arbeitsbestand nicht verfügbar.

Die bestehende Escape-Files-Anwendung im Repository-Root bleibt unverändert. Der Build benötigt das vollständige Repository. Er liest Magazin und Artikeldaten aus dem übergeordneten Verzeichnis und schreibt ausschließlich in `foundation/dist/`. Kein zusätzlicher Worker, keine KI-Anfrage, keine Wallet und kein kostenpflichtiger Dienst.

## Struktur

- `apps/home/`: gemeinsame responsive Oberfläche und explizite Geplant-Seiten
- `packages/i18n/`: zehn vollständige Sprachkataloge, Auswahl und Archiv-Sprachadapter
- `packages/design/`: verbindliche Farb- und Layout-Tokens
- `assets/`: unverändert übernommenes vorhandenes Tankothek-T
- `scripts/build.mjs`: statischer Build, ohne externe Abhängigkeiten
- `tests/`: Sprach-, Pfad-, Integritäts- und Bestandsprüfungen
- [Masterplan 1.8](docs/MASTERPLAN-1.8.md), [Aufgabenliste und Bestandsaufnahme](docs/STATUS.md), [Migration](docs/MIGRATION.md)

## Lokal ausführen

Mit Node.js im vollständigen Checkout starten.

```sh
cd foundation
npm test
npm run build
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Dann `http://127.0.0.1:8765/?lang=de` öffnen. Build-Ausgabe `dist/` ist nicht versioniert. Die erzeugten Dateien lassen sich auf einem statischen Host veröffentlichen. Keine Installation oder Build-Abhängigkeiten erforderlich.

## Pfade und Sprachen

`/`, `/escape-files/`, `/creator/`, `/website/`, `/marketing/`, `/knowledge/`, `/gallery/`.

EN DE ES FR PT TR RU ZH JA KO. Auswahl: gültiger `?lang=`-Parameter → gespeicherte Wahl → Browsersprachen → Englisch. Speicherung unter `tankothek-language`, Zugriff ausfallsicher. Archiv-Link übergibt die Sprache explizit; Chinesisch wird für das bestehende Archiv auf `zh-CN` abgebildet. Neue Module verwenden dieses gemeinsame Paket. Die bestehende Magazin-i18n wird in diesem Schritt nicht umgebaut.

Unter `/escape-files/` läuft das Magazin mit allen veröffentlichten Files, Originalbildern, Suche, Wochenübersicht, Glossar und Fragen direkt auf dem neuen Host. Die Artikel auf Paragraph und externe Quellen bleiben externe Originale. Die Startseite ermittelt bei jedem Build die drei jüngsten Ausgaben nach Datum und ID. Die fünf zukünftigen Module sind Informationsseiten ohne vorgetäuschte Aktionen.

`scripts/archive.mjs` übernimmt die Originaldaten aus demselben Checkout. Die Vorschau entfernt externe Statistik und Webfonts, bindet die gemeinsamen Farbwerte ein und erzeugt eigene Teilungsseiten unter `/escape-files/file/NNN/`. Für die absoluten Vorschau-Metadaten wird zuerst `SITE_ORIGIN`, danach `CF_PAGES_URL` verwendet. Ohne Konfiguration ist die künftige Zieladresse https://tankothek.com hinterlegt. Diese Adresse ist noch nicht freigeschaltet.

Ein Build ist eine Momentaufnahme. Cloudflare baut die [Vorschau](docs/PAGES.md) automatisch bei Änderungen an main mit der festgelegten Plattformversion neu. Der Entwicklungszweig wird derzeit nicht automatisch mit dem Hauptzweig abgeglichen.

## Veröffentlichung

Die [Vorschau](https://tankothek-vorschau.pages.dev/?lang=de) ist öffentlich erreichbar. Die Hauptdomain bleibt unberührt. `noindex` und `robots.txt` blockieren die Indexierung der Vorschau; sie sind **kein Zugriffsschutz**. Nicht als öffentliche Produktionsfreigabe verstehen. Vor dem Launch: geprüfte Domain konfigurieren, Impressum/Datenschutz klären, kanonische URLs und sprachspezifische SEO ausarbeiten, Vorschau-Sperren bewusst entfernen. Statische HTML-Grundfassung ist Englisch; JavaScript aktiviert die vollständige Sprachauswahl.

Die Datei `_headers` ist für kompatible statische Hosts vorbereitet. Die direkt abgerufene Cloudflare-Antwort enthielt die vorgesehenen Sicherheitsheader. Für die spätere Hauptdomain erneut prüfen.
