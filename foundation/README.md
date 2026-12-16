# Tankothek – Fundament

Erster implementierter Phase-1-Stand vom 16.12.2026. **Entwicklungsvorschau, kein produktiver Domain-Launch.** Die bisherigen Chat-Prototypen V0.3/V0.5/V0.1 wurden nicht als Quelldateien übernommen: Die alten Sandbox-Links sind belegt, die Dateien in diesem Arbeitsbestand nicht verfügbar.

Die bestehende Escape-Files-Anwendung im Repository-Root bleibt unverändert. Dieses Verzeichnis ist ein isoliertes, später in ein eigenes Plattform-Repository übertragbares Paket. Kein zusätzlicher Worker, keine KI-Anfrage, keine Wallet und kein kostenpflichtiger Dienst.

## Struktur

- `apps/home/`: gemeinsame responsive Oberfläche und explizite Geplant-Seiten
- `packages/i18n/`: zehn vollständige Sprachkataloge, Auswahl und Archiv-Sprachadapter
- `packages/design/`: verbindliche Farb- und Layout-Tokens
- `assets/`: unverändert übernommenes vorhandenes Tankothek-T
- `scripts/build.mjs`: statischer Build, ohne externe Abhängigkeiten
- `tests/`: Sprach-, Pfad-, Integritäts- und Bestandsprüfungen
- `docs/`: Masterplan, Aufgabenliste, Bestand und Migration

## Lokal ausführen

Mit Node.js (getestet mit der lokal vorhandenen Version):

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

`/escape-files/` ist zunächst eine ehrlich beschriftete Einstiegsseite zum Originalarchiv. Keine Kopie mit veralteten Inhalten und keine neue Redaktion. Ein `#file-NNN` wird am Archiv-Link erhalten. Archiv, Wochenartikel, Glossar und Fragen sind direkt verlinkt. Der Build enthält außerdem eine lokalisierte Fehlerseite und temporäre Weiterleitungen für File-Pfade. Die fünf zukünftigen Module sind Informationsseiten ohne vorgetäuschte Aktionen.

## Veröffentlichung

Der Entwicklungsstand bleibt bis zur Hosting- und DNS-Prüfung unveröffentlicht. `noindex` und `robots.txt` blockieren die Indexierung der Vorschau; sie sind **kein Zugriffsschutz**. Nicht als öffentliche Produktionsfreigabe verstehen. Vor dem Launch: geprüfte Domain konfigurieren, Impressum/Datenschutz klären, kanonische URLs und sprachspezifische SEO ausarbeiten, Vorschau-Sperren bewusst entfernen. Statische HTML-Grundfassung ist Englisch; JavaScript aktiviert die vollständige Sprachauswahl.

Die Datei `_headers` ist für kompatible statische Hosts vorbereitet. Ob der gewählte Host sie auswertet, muss beim Deployment geprüft werden; GitHub Pages setzt diese Regeln nicht automatisch um.
