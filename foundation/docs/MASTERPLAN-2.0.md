# Tankothek Masterplan 2.0

> Historischer Planungsstand. Die aktuelle Arbeitsgrundlage ist der [Masterplan 1.8](MASTERPLAN-1.8.md).

Verbindliche Umsetzungsvorgaben nach Nutzerauftrag vom 16.12.2026; historische Konzeptstände sind keine Nachweise laufender Produkte.

## Vision und Grenzen

Tankothek verbindet unabhängige Wissensvermittlung mit zukünftigen kreativen Web3-Werkzeugen. Erst ein stabiles Produkt, dann weitere Infrastruktur und Token-Launch. Nur Phase 1 ist in diesem Arbeitsstand umgesetzt. Keine kostenpflichtigen Dienste aktivieren, keine Secrets veröffentlichen, keine Token-Transaktionen durchführen.

## Phase 1 – Fundament (aktiv)

1. Tatsächliche Repositories, Quelldateien, Deployment und Automatisierungen inventarisieren.
2. Bestehenden Code einschließlich Historie sichern, Bestand unverändert halten.
3. Responsive Haupthomepage, nachvollziehbare Navigation und ehrliche Modulstatus implementieren.
4. Original-Tankothek-Logo: goldenes T ohne Ecklicht. Keine erfundene Nachzeichnung als finale Marke.
5. Gemeinsame Design-Tokens: Midnight Blue #111827, Gold #D4AF37, Soft Ivory #F5F5F0.
6. Alle öffentlichen Anwendungen in EN DE ES FR PT TR RU ZH JA KO; statische Übersetzungen einmalig pflegen. Neue Module übernehmen gemeinsame i18n und Tokens.
7. Cloudflare-Zone und drei vorhandene Worker lesend prüfen, Konfiguration sichern, isoliertes Hosting vorbereiten.
8. tankothek.com sicher anbinden, Produktion und Rückweg testen. Erst nach vollständigem Umstieg GitHub Pages separat abschalten.

## Bestehendes System schützen

THE ESCAPE FILES: https://tankothek.github.io/the-escape-files/ bleibt erreichbar. Mo–Fr 18:05 Europe/Vienna: veröffentlichte Original-Files übernehmen, die letzten drei im Fokus. Samstag 18:05: veröffentlichten Paragraph-Wochenartikel übernehmen. Keine Änderungen an Zeitplan, Prompt, Archivschema, Originalcovers, Share-Links oder bestehender Pages-Domain in diesem Schritt.

## Archivübernahme und Abschaltung

Alle veröffentlichten Files werden mit ihren Texten, Übersetzungen und Bildern auf der Plattform ausgeliefert. Die drei aktuellsten erscheinen zusätzlich auf der Startseite. Die Quelle bleibt das bestehende Repository. Die bisherige Website bleibt während Entwicklung und Parallelbetrieb online. Vor der Abschaltung müssen die neue Domain, direkte Ausgaben, neue Veröffentlichungen an Werktagen und der Samstagsartikel im laufenden Betrieb geprüft sein. Den angehefteten X-Beitrag stellt der Betreiber nach dem Livegang um. Erst danach die alte GitHub-Pages-Auslieferung separat abschalten. Repository, Git-Historie und Redaktionsautomatisierung bleiben erhalten. Siehe [Abnahme und Rückweg](MIGRATION.md).

## Domainstruktur

| Pfad | Zweck | Phase-1-Verhalten |
|---|---|---|
| / | Haupthomepage | [Cloudflare-Vorschau](https://tankothek-vorschau.pages.dev/?lang=de) |
| /escape-files | Redaktion | Komplettes, lokal ausgeliefertes Archiv mit eigenen File-Adressen |
| /creator | Token Creator | Als geplant gekennzeichnet |
| /website | Website Creator | Als geplant gekennzeichnet |
| /marketing | Marketing Studio | Als geplant gekennzeichnet |
| /knowledge | Wissensplattform | Als geplant gekennzeichnet; das Magazin bleibt unter /escape-files verfügbar |
| /gallery | Token Gallery | Als geplant gekennzeichnet |

Später: tokens.tankothek.com für isolierte Token-Websites, api.tankothek.com für Schnittstellen, admin.tankothek.com für private Verwaltung. Keine Subdomains in Phase 1 vorsorglich anlegen.

## Spätere Phasen – nicht aktiviert

- Phase 2 erst nach stabilem Fundament: gemeinsame AI Engine, messbare Kostenlimits, Bot-Schutz, serverseitige Geheimnisse und belastbare Verbrauchstests.
- Danach Token Creator, Website Creator, Marketing Studio, Knowledge Base, Intelligence, Control Center und Gallery schrittweise integrieren.
- $TANKO verbindlich über EscapeHub. Optionaler Whitelist-Launch erst nach Produkt-, Sicherheits- und Rechtsprüfung. Keine Rendite- oder Launchversprechen.
- Credits, Treasury, Preise, Zahlungsabwicklung, Tokenomics und weitere Automatisierung erst später. Historische Beispielpreise und KI-Kapazitäten sind keine geprüften Zusagen.

## Qualitätsmaßstab

Übersichtliche, gut lesbare Navigation; responsive Layouts; Tastaturbedienung; korrekte Zustände und Sprachwahl; keine scheinbar funktionierenden Features. Veröffentlichung erst nach dokumentierten Prüfungen. Änderungen müssen nachvollziehbar und rücknehmbar bleiben.
