# Ist-Zustand und Aufgaben – 17.12.2026

## GitHub und tatsächlicher Code

Erstaufnahme am 16.12.2026. Die Angaben zum Konto und zur Domain beziehen sich auf diese Prüfung.

Das verbundene GitHub-Konto zeigt sechs Repositories. Tankothek/the-escape-files ist das bestehende Magazin. Für die drei Prototypen gab es in dieser Liste keine eigenen Repositories.

Bestandsbasis: `18c3f7bc7aad51a9f29fc0bb92b3c22530eb921b` in Tankothek/the-escape-files. Vollständiger Clone und verifiziertes Git-Bundle mit Historie außerhalb des Repositories erstellt. Bundle SHA-256: `81a22533e35bbc1e7893b5c78a12d56019b263ea5485eb6d547d2e5152f72a71`. Ein Bundle sichert Git-Code und Assets, nicht Account-Einstellungen, Secrets oder Cloudflare-Konfiguration.

Haupthomepage V0.3, Token Creator V0.5 und Website Creator V0.1 sind im referenzierten Planungschat als Sandbox-Downloads belegt. Ihre tatsächlichen HTML-/ZIP-Dateien wurden weder im verfügbaren Repository noch bei der Dateisuche unter Documents/Codex und in den Downloads gefunden. Deshalb nicht als importierte, geprüfte oder bereitgestellte Anwendungen bezeichnet.

## Logo

Unveränderte Kopie von `favicon-tankothek.png` am Basiscommit, nun `foundation/assets/tankothek-original.png`. Goldenes T ohne Ecklicht visuell geprüft; Hash-Gleichheit automatisiert geprüft. Das ebenfalls vorhandene kleine `brand-t.webp` wird nicht verwendet, da es visuell einen störenden rechteckigen Bereich zeigt. Die vorhandene Datei `tankothek-sign-original.jpg` enthält einen leuchtenden Kreis und dient nicht als neues Homepage-Logo. Kein Logo neu generiert.

## Bestehende Veröffentlichung

- Öffentliche Startseite: HTTP 200 bei direkter Prüfung am 16.12.2026.
- Pages-Deployment erfolgreich für den Basiscommit: https://github.com/Tankothek/the-escape-files/actions/runs/49855383003
- Archivprüfung erfolgreich: https://github.com/Tankothek/the-escape-files/actions/runs/49855385866
- Lokale Bestandsprüfung: 53 Files, 11 Wochen, 10 Sprachen, 63 Begriffe und passende Aktivitäten.
- Auswahl der drei neuesten veröffentlichten Files ist in `home.js` nach Datum/ID mit `slice(0, 3)` vorhanden.
- Original-Automatisierung „Tankothek-Homepage aktualisieren“ ist aktiv; RRULE Mo–Sa, DTSTART Europe/Vienna 18:05. Letzter ausgewiesener Lauf 16.12.2026 17:11:51 UTC. Aufträge für Werktage und Samstag sind im bestehenden Prompt getrennt. Laufzeitpunkt allein ist kein Nachweis jedes einzelnen Laufergebnisses.
- Zeitplan und Prompt wurden nicht verändert.

## Domain und Cloudflare

Öffentliche DNS-Abfrage: Nameserver `rory.ns.cloudflare.com` und `romina.ns.cloudflare.com`; tankothek.com A und AAAA: NOERROR, jeweils keine Antwort. www.tankothek.com CNAME: NXDOMAIN beim verwendeten Resolver. HTTPS tankothek.com scheitert an fehlender Auflösung. Das bestätigt keine vollständige Abwesenheit anderer DNS-Einträge.

Die angemeldete Cloudflare-Ansicht bestätigt eine aktive Zone im Free-Tarif mit vollständiger DNS-Verwaltung. Vor der Migration waren 0 von 200 Einträgen belegt und keine Worker-Routen für die Zone eingerichtet. Jede der drei vorhandenen Worker-Übersichten zeigte 0 Bindungen, keine eigenen Domains und keine Routen. Die angezeigten Versionskürzel sind im lokalen Bestandsprotokoll gesichert. Dies ist kein Export des Worker-Codes. Kein Worker wurde bearbeitet.

Die Suche nach „tankothek“ unter den 66 angezeigten Anwendungen ergab keinen Treffer. Cloudflare Pages bot für GitHub nur „Connect GitHub“ an. Der funktionierende GitHub-Zugriff für die Entwicklung bestätigt keine GitHub-Integration aufseiten des Hosters. Bei einem separaten Direkt-Upload wird ausschließlich das statische Verzeichnis dist veröffentlicht. Ein späterer Wechsel zur nativen Git-Integration benötigt laut [Cloudflare](https://developers.cloudflare.com/pages/get-started/direct-upload/) ein neues Projekt.

## Ergänzung vom 17.12.2026

Die gesonderte [Cloudflare-Vorschau](PAGES.md) läuft mit Git-Integration. Die ursprüngliche Bestandsaufnahme beschreibt den Zustand vor der Installation. Die bestehende Website blieb über HTTPS erreichbar.

## Abgleich mit Masterplan 1.8 am 17.12.2026

Der [Masterplan 1.8](MASTERPLAN-1.8.md) hält die aktuellen Projektentscheidungen und die Aufgaben T01–T12 fest. Die nachfolgenden historischen Prüfpunkte bleiben als Nachweis erhalten.

Der [Versionsnachweis der Cloudflare-Vorschau](https://tankothek-vorschau.pages.dev/release.json) meldete Hauptzweig-Commit `e39ed6a331e18d20793db0714f999e4359ebd84a` mit 54 Files und 054, 053, 052 im Fokus. Die erste echte Werktagsübernahme ist bestätigt. Die jüngste veröffentlichte Wochenanalyse stammt aus Woche 10. Die erste echte Samstagsübernahme nach der Einrichtung bleibt offen.

## Aufgabenliste

- [x] Planungskontext und belegte Prototyp-Links prüfen.
- [x] Sichtbare GitHub-Repositories inventarisieren.
- [x] Escape-Files-Code vollständig sichern und Bundle validieren.
- [x] Live-HTTP, letzte Pages-Veröffentlichung und Bestandsprüfung prüfen.
- [x] Automatisierung und Auswahl der drei neuesten Files lesend prüfen.
- [x] Vorhandenes goldenes T finden, visuell prüfen und unverändert übernehmen.
- [x] Isolierte Struktur mit gemeinsamen Design-Tokens und zehn Sprachkatalogen anlegen.
- [x] Homepage und sechs Einstiegspfade implementieren; zukünftige Module kennzeichnen.
- [x] Sprachwahl, ungültige Sprachen, Fragment-Erhalt und Logo-Integrität testen.
- [x] Erste Vorschau vom 16.12.2026 vor der Archivübernahme. Desktop-Sichtprüfung, mobiles Menü, Sprachwechsel in zehn Sprachen bei 320, 390, 768, 1024 und 1440 px ohne horizontalen Überlauf. Archiv-Einstieg zusätzlich bei 320, 768 und 1024 px geprüft.
- [x] Bisheriges Live-Magazin separat geprüft. Files 053, 052 und 051 sowie der Paragraph-Wochenartikel waren verlinkt.
- [x] Masterplan, Ist-Zustand, Migrations- und Rückweg dokumentieren.
- [ ] Historische Prototyp-Dateien wiederherstellen und mit der Umsetzung abgleichen.
- [x] Zone, DNS und Zuordnung der drei Worker im angemeldeten Konto prüfen und Ausgangswerte lokal erfassen.
- [x] Alle 53 Files aus 11 Wochen lokal integrieren. Texte, Übersetzungen, Vorschaubilder, Originalcover und Freigabebilder mit der Quelle vergleichen. Acht lokale Tests bestanden.
- [x] 053, 052 und 051 auf der Homepage anzeigen. File 053 am Desktop, File 001 und 053 bei 390 Pixeln sowie Sortierung und Rückkehr zur japanischen Homepage getestet.
- [x] Separates Hostingziel mit beschränktem Git-Zugriff einrichten. Den jeweils aktuellen Redaktionsstand aus derselben Quelle bauen.
- [x] Erste tatsächliche Werktagsübernahme in der Cloudflare-Vorschau für File 054 bestätigt.
- [ ] Erste tatsächliche Samstagsübernahme in der Cloudflare-Vorschau prüfen. Beide Abläufe nach dem späteren Livegang erneut prüfen.
- [ ] Nach stabilem Livegang und Wechsel des angehefteten X-Links GitHub Pages in einem eigenen Schritt abschalten. Repository und Redaktion erhalten.
- [ ] Rechts-/Kontaktinformationen für die neue öffentliche Plattform klären.
- [x] Staging-Deployment, Header, HTTPS und sämtliche direkten Pfade testen.
- [ ] Domain sicher anbinden und Live-Abnahme durchführen.
- [ ] Vor öffentlicher Freigabe: sprachspezifische SEO und Vorschau-Indexierung umstellen; sprachliche Endredaktion.
- [ ] Phase 1 als stabil abnehmen; erst dann Phase 2 beginnen.

## Ausdrücklicher Stand

Die Homepage ist als erste getestete Implementierung vorhanden, aber nicht als finale tankothek.com-Veröffentlichung abgeschlossen. Die separate Pages-Vorschau ist öffentlich erreichbar. Keine Umstellung der Hauptdomain, keine neuen Worker, keine veröffentlichten Secrets oder Transaktionen. Die historische V0.3 wurde nicht stillschweigend ersetzt: neuer Arbeitsstand `tankothek-foundation 0.1.0`.
