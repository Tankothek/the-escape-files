# Tankothek Masterplan 1.8

Aktuelle Arbeitsgrundlage für das Projekt auf Basis der freigegebenen Fassung vom 17.12.2026. Diese Projektfassung hält die umsetzungsrelevanten Entscheidungen fest und ergänzt den verifizierten Stand. Der [bisherige Masterplan 2.0](MASTERPLAN-2.0.md) dokumentiert frühere Entscheidungen.

## Fundament und laufender Betrieb

Tankothek bleibt eine unabhängige Web3-Dachmarke. Die öffentliche Oberfläche nutzt das originale goldene T, Midnight Blue `#111827`, Gold `#D4AF37` und Soft Ivory `#F5F5F0`. Das Design bleibt responsiv und tastaturbedienbar. Helle und dunkle Inhaltsbänder und unterschiedlich große Kacheln gliedern die Startseite. Geplante Angebote tragen einen klaren Status. Private Recherche und Verwaltung brauchen einen serverseitig geschützten Zugang.

Jede öffentliche Funktion gehört vollständig in die zehn Sprachen EN, DE, ES, FR, PT (Brasilien), TR, RU, ZH (vereinfacht), JA und KO. Die Redaktion arbeitet mit Englisch als Ausgangssprache und einer deutschen Prüffassung. Neue Funktionen nutzen gemeinsame Übersetzungsschlüssel und Design-Tokens. Die Abnahme umfasst Sprachwechsel, gespeicherte Sprache, lange Texte und Tastaturbedienung auf Mobilgerät, Tablet und Desktop. Für die spätere Hauptdomain sind kanonische URLs, sprachspezifische Adressen, hreflang und Sitemap vorgesehen.

Die bereits freigegebene Archivübernahme bleibt maßgeblich. Alle Files werden direkt unter `/escape-files/` in der Cloudflare-Vorschau ausgeliefert. Die ältere Skizze in 1.8 mit einem externen Archivlink beschreibt einen früheren Entwurf. Auf der Startseite erscheinen die drei neuesten Files. Der bestehende Redaktionsauftrag übernimmt bestätigte Werktagsveröffentlichungen und Samstagsartikel ab 18:05 Uhr Europe/Vienna. Cloudflare baut die Vorschau bei Änderungen am GitHub-Hauptzweig neu. Der vollständige Samstagsartikel bleibt auf Paragraph. Die Wochenübersicht übernimmt Titel, Bild und Originaladresse.

Die [GitHub-Pages-Seite](https://tankothek.github.io/the-escape-files/) bleibt bis zur gesondert freigegebenen Abschaltung online. Voraussetzung dafür sind stabiler Livebetrieb auf der neuen Domain, nachgewiesene Werktags- und Samstagsübernahmen, ein geprüfter Rückweg und der aktualisierte angeheftete X-Beitrag. Backup, bisherige Links, Automatisierungen, DNS und vorhandene Worker sind bei weiteren Arbeitsschritten zu schützen. Der [Migrationsplan](MIGRATION.md) beschreibt den Ablauf.

## Abgegrenzte Arbeitspakete

| Aufgabe | Stand | Ergebnis oder nächste Prüfung |
| --- | --- | --- |
| T01 · Bestand, Backup und Original-Logo | Erledigt | [Bestandsaufnahme](STATUS.md) und verifiziertes Git-Backup |
| T02 · Masterplan im Projekt versionieren | Erledigt | Diese Arbeitsgrundlage und die aktualisierte Aufgabenliste im GitHub-Entwurf |
| T03 · Designsystem und Homepage-Vorschau | Vorschau online und technisch geprüft | [Cloudflare-Vorschau](https://tankothek-vorschau.pages.dev/?lang=de) mit integriertem Archiv. Erste echte Werktagsübernahme bestätigt. Samstagsübernahme im laufenden Betrieb noch offen. |
| T04 · Token Creator im Konzeptmodus | Offen | Vorhandene V0.5-Quelldateien im verfügbaren Bestand gezielt prüfen. Anschließend eine klar gekennzeichnete lokale Demo als eigenes Paket abgrenzen. |
| T05 · Regression und Sicherheitsprüfung | Offen | Prüfungen für Vorschau und Archiv liegen vor. Gemeinsame Abnahme nach Integration der Demo. |
| T06 · Freigabe und statischer Release | Offen | Verantwortliche Freigabe, Rückweg und laufende Redaktion prüfen |
| T07 · Wissensdatenmodell und Inhalte | Später | Öffentliche, redaktionell geprüfte Einträge und Suche |
| T08–T10 · KI und Bild-APIs, SDK, Statistik und Verwaltung | Separate Prüfaufträge | Kosten, Lizenz, Datenschutz, Sicherheit und belegte Funktionsgrenzen vor Integration prüfen |
| T11–T12 · Telegram, $TANKO und weitere Module | Später | Rechteprüfung für Quellen sowie eigene Produkt-, Sicherheits- und Rechtsfreigabe für einen möglichen Token-Launch |

Für T04 gelten die V0.5-Entscheidungen. Eigene Idee und „Überrasche mich“ sind zwei Einstiege. Kategorien sind Automatisch, Meme, Community und Utility. Der lokale Regelmodus liefert gekennzeichnete Konzeptentwürfe mit Name, Ticker, Story, Bildprompts und Risiken. Kopieren und JSON-Export benötigen gültige Daten. Optionale Links bleiben bei Teiländerungen und Sprachwechsel erhalten. Vollständige Neugenerierung setzt sie mit Hinweis zurück. Die Demo kommt ohne Wallet oder externe KI aus. Website Creator und Marketing Kit folgen nach dem Kernkonzept. Öffentliche KI, SDK, Blockchain-Transaktionen und externe Veröffentlichung bedürfen eigener Freigaben.

## Bildproduktion

Der geplante Escape-Files-Grafikgenerator nutzt eine feste Vorlage mit Original-EscapeHub-Logo, bestehender Typografie und Farbgebung, drei einheitlichen Informationskacheln und authentischen Screenshots. Die violette Trennlinie entfällt. Texte bleiben editierbar, Ausgabeformat ist PNG. Vorlage und Export werden vor einer Freigabe mit früheren Files verglichen. Draw Things auf dem MacBook Air M3 ist ein eigener Prüfauftrag für lokal erzeugte Einzelmotive. Modell, Speicherbedarf, Laufzeit und Bildqualität sind vor der Entscheidung zu testen.

## Kontingent und Freigabe

Für Fragen, Texte und Übersetzungen gilt GPT-6.2 Sol Sofort als Ausgangspunkt. Technische Arbeiten verwenden die niedrigste geeignete Denkstufe. GPT-6.2 Sol Mittel eignet sich für überschaubare Änderungen mit Prüfungen. Hoch oder GPT-6.3 Astra werden für einen konkreten Bedarf begründet. Exakte Verbrauchsprognosen entfallen. Ziel sind 0 € zusätzliche laufende Kosten. Neue kostenpflichtige Dienste, API-Nutzung oder Transaktionen erfordern ausdrückliche Zustimmung.

Vor jedem Arbeitspaket werden Modell, Denkstufe, Umfang, Ergebnis und absehbare Kosten genannt. Der Projektinhaber stellt das Modell selbst ein und gibt den Start ausdrücklich frei. Wesentliche Umfangsänderungen, ein erforderlicher Modellwechsel und Veröffentlichungen werden gesondert abgestimmt. Zum Abschluss gehören Ergebnis, Tests, offene Punkte und das nächste vorgeschlagene Paket.
