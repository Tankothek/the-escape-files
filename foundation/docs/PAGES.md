# Cloudflare-Vorschau · Phase 1

Das eigenständige Pages-Projekt beobachtet ausschließlich den redaktionellen Hauptzweig von Tankothek/the-escape-files. Die Hauptdomain, GitHub Pages und die bestehenden Worker bleiben unabhängig. Die Vorschau enthält öffentliche Inhalte und ist über ihre Adresse ohne Passwort erreichbar. Die Indexierung wird per Header, HTML und robots.txt ausgeschlossen, soweit Suchmaschinen dies beachten.

## Verifizierter Stand am 17.12.2026

[Deutsche Vorschau](https://tankothek-vorschau.pages.dev/?lang=de) · [Archiv](https://tankothek-vorschau.pages.dev/escape-files/?lang=de#library) · [Wochenartikel](https://tankothek-vorschau.pages.dev/escape-files/?lang=de#weeks) · [Versionsnachweis](https://tankothek-vorschau.pages.dev/release.json)

Erstveröffentlichung [765199fa](https://765199fa.tankothek-vorschau.pages.dev/) mit Redaktion `18c3f7b` und Plattform `c47ef53`. Die offizielle GitHub-App wurde in Tankothek für das einzelne Repository installiert. Die Automatik für main ist aktiv, andere Zweige sind deaktiviert. Cloudflare nennt diesen Zweig innerhalb des separaten Vorschauprojekts „Production“. Die Hauptdomain ist nicht zugeordnet.

Alle 53 File-Einstiege und sieben Seitenpfade antworteten über HTTPS mit 200. Der Fehlerpfad lieferte 404. Texte, Übersetzungen, Magazininhalt, aktuelles Cover, Vorschaubild und Artikeltitelbild wurden mit den lokalen Dateien verglichen. Die Übersicht enthält zehn Wochen mit veröffentlichtem Artikel. Der jüngste stammt aus Woche 10. Das Thema von Woche 11 ist vorhanden, ihr Artikel steht noch aus. Die nächste echte Werktags- und Samstagsveröffentlichung bleibt getrennt abzunehmen.

## Designstand vom 17.12.2026

[Auslieferung 06b6413d](https://06b6413d.tankothek-vorschau.pages.dev/?lang=de) verwendet den Plattformstand `6b08c33`. Die neue Fassung reserviert beim Sprachwechsel denselben Platz für den oberen Abschnitt und zentriert das Original-T in einem einzelnen Ring. Auf der öffentlichen Vorschau wurden alle zehn Sprachen bei 21 Breiten von 320 bis 1920 Pixeln geprüft. Je Breite blieben die Positionen von Logo, Schaltflächen und Abschnittsgrenze unverändert. Die Quelle der Redaktion bleibt main.

## Automatische Auslieferung

Die Redaktion prüft weiterhin montags bis samstags um 18:05 Uhr in Wien die Originalquellen. Cloudflare reagiert auf einen tatsächlichen Commit in main. Es gibt keinen zweiten Zeitplan und keine automatische Veröffentlichung auf X oder Paragraph. Ohne neuen Commit bleibt die letzte Fassung erhalten.

Im Pages-Projekt den Zweig main als Produktionszweig der Vorschau einstellen. Den Build aus der Repository-Wurzel starten. Keine Umgebungsgeheimnisse und keine Worker-Bindungen anlegen. Weitere Zweige von automatischen Builds ausschließen. Nur foundation/dist ausliefern.

Während des Parallelbetriebs wird ausschließlich im temporären Cloudflare-Checkout der Ordner foundation aus einer geprüften, auf 40 Zeichen festgelegten Git-Revision hinzugefügt. Die redaktionellen Dateien kommen aus dem ausgelösten main-Commit. Der Build schreibt nichts nach GitHub. Eine neue Designversion muss bewusst auf eine geprüfte Revision umgestellt werden.

```sh
git fetch --depth=1 https://github.com/Tankothek/the-escape-files.git 6b08c339ff2a9e6b805d0c530d459b4b70f9ed1a && git restore --source=FETCH_HEAD --worktree -- foundation && node foundation/scripts/pages.mjs
```

Diesen Befehl nur im frischen, temporären Checkout verwenden. Nach einer späteren Integration von foundation in main genügt der letzte Node-Aufruf. Die Auslieferung bleibt eine Vorschau, bis Indexierung, Metadaten, Domain und öffentliche Pflichtangaben bewusst freigegeben sind.

## Prüfung und Fehlerfall

- Der Build vergleicht den ausgelösten Commit, prüft das Archiv, zehn Sprachen, Originalbilder, Teilungsseiten und die drei neuesten Files. Fehler stoppen den Build.
- Die öffentliche Datei /release.json enthält nur den Git-Stand, die Zahl der Files und Wochen mit Artikel, die aktuellen drei IDs und die letzte Paragraph-Adresse. Nach der Auslieferung mit main vergleichen. Bei zwei kurz aufeinanderfolgenden Commits zählt der jüngste Stand.
- Am Werktag die neue Ausgabe öffnen. Am Samstag den neuen Wochenartikel in der Übersicht und auf Paragraph abgleichen. Auch bei einer reinen Artikeländerung muss sich die Quellrevision ändern.
- Am 17.12.2026 lokal geprüft mit den Git-Ständen 8ea21f1 und 18c3f7b sowie dem Originaleintrag von Woche 10 vor und nach 3b940ac im aktuellen Seitengerüst. Die Fokusliste rückte von 052/051/050 auf 053/052/051. Die Artikelzahl stieg unabhängig davon von neun auf zehn. Ein fehlendes Vorschaubild stoppte den Testbuild.
- Bei Fehlern den letzten gültigen Stand auf Pages beibehalten, Ursache im Buildprotokoll prüfen und die korrigierte Revision erneut bauen. Zum Pausieren nur die automatischen Builds dieses Vorschauprojekts anhalten. Die alte Website und den Redaktionsauftrag weiterlaufen lassen.
