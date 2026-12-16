# Ist-Zustand und Aufgaben – 16.12.2026

## GitHub und tatsächlicher Code

Verbundener Nutzer: 42tank. Sichtbar: 42tank/Token-City, 42tank/escapey-token-city, 42tank/escapey-token-city-react-native, 42tank/tankothek-crypto-daily, 42tank/bannerwacht und Tankothek/the-escape-files. Keine eigenen Homepage-, Token-Creator-, Website-Creator- oder AI-Engine-Repositories in dieser sichtbaren Liste. Andere, nicht freigegebene Repositories sind dadurch nicht ausgeschlossen.

Bestandsbasis: `18c3f7bc7aad51a9f29fc0bb92b3c22530eb921b` in Tankothek/the-escape-files. Vollständiger Clone und verifiziertes Git-Bundle mit Historie außerhalb des Repositories erstellt. Bundle SHA-256: `81a22533e35bbc1e7893b5c78a12d56019b263ea5485eb6d547d2e5152f72a71`. Ein Bundle sichert Git-Code und Assets, nicht Account-Einstellungen, Secrets oder Cloudflare-Konfiguration.

Haupthomepage V0.3, Token Creator V0.5 und Website Creator V0.1 sind im referenzierten Planungschat als Sandbox-Downloads belegt. Ihre tatsächlichen HTML-/ZIP-Dateien wurden weder im verfügbaren Repository noch bei der Dateisuche unter Documents/Codex gefunden. Deshalb nicht als importierte, geprüfte oder bereitgestellte Anwendungen bezeichnet.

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

Cloudflare-Anmeldeseite erreicht, keine authentifizierte Sitzung im verwendeten In-App-Browser. Vollständige Zone, DNS-Einträge, Worker-Namen, Routen, Bindings, Deployments und Tarif bleiben ungeprüft. Drei Worker sind eine Nutzervorgabe, keine aktuell selbst bestätigte Inventur. Keine Cloudflare-Änderung durchgeführt.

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
- [x] Browserprüfung: Desktop-Sichtprüfung, mobiles Menü, Sprachwechsel in zehn Sprachen bei 390 px ohne horizontalen Überlauf; Modulstatus exemplarisch geprüft.
- [x] Masterplan, Ist-Zustand, Migrations- und Rückweg dokumentieren.
- [ ] Historische Prototyp-Dateien wiederherstellen und mit der Umsetzung abgleichen.
- [ ] Authentifizierten Cloudflare-Zugang bereitstellen; Zone und drei Worker sichern/inventarisieren.
- [ ] Separates Plattform-Repository und isoliertes Hostingziel festlegen/einrichten. Vorläufig dient ausschließlich ein Entwicklungszweig des vorhandenen Repositories als überprüfbarer Speicherort.
- [ ] Rechts-/Kontaktinformationen für die neue öffentliche Plattform klären.
- [ ] Staging-Deployment, Header, HTTPS und sämtliche direkten Pfade testen.
- [ ] Domain sicher anbinden und Live-Abnahme durchführen.
- [ ] Vor öffentlicher Freigabe: sprachspezifische SEO und Vorschau-Indexierung umstellen; sprachliche Endredaktion.
- [ ] Phase 1 als stabil abnehmen; erst dann Phase 2 beginnen.

## Ausdrücklicher Stand

Die Homepage ist als erste getestete Implementierung vorhanden, aber nicht als finale tankothek.com-Veröffentlichung abgeschlossen. Kein neues Produktivdeployment, keine DNS-Umstellung, keine Secrets, keine Transaktionen, keine neuen laufenden Dienste. Die historische V0.3 wurde nicht stillschweigend ersetzt: neuer Arbeitsstand `tankothek-foundation 0.1.0`.
