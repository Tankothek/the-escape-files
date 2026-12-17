# Cloudflare-Vorschau · Phase 1

Das eigenständige Pages-Projekt soll ausschließlich den redaktionellen Hauptzweig von Tankothek/the-escape-files beobachten. Die Hauptdomain, GitHub Pages und die bestehenden Worker bleiben unabhängig. Die Vorschau enthält öffentliche Inhalte und ist über ihre Adresse ohne Passwort erreichbar. Die Indexierung wird per Header, HTML und robots.txt ausgeschlossen, soweit Suchmaschinen dies beachten.

## Automatische Auslieferung

Die Redaktion prüft weiterhin montags bis samstags um 18:05 Uhr in Wien die Originalquellen. Cloudflare reagiert auf einen tatsächlichen Commit in main. Es gibt keinen zweiten Zeitplan und keine automatische Veröffentlichung auf X oder Paragraph. Ohne neuen Commit bleibt die letzte Fassung erhalten.

Im Pages-Projekt den Zweig main als Produktionszweig der Vorschau einstellen. Den Build aus der Repository-Wurzel starten. Keine Umgebungsgeheimnisse und keine Worker-Bindungen anlegen. Weitere Zweige von automatischen Builds ausschließen. Nur foundation/dist ausliefern.

Während des Parallelbetriebs wird ausschließlich im temporären Cloudflare-Checkout der Ordner foundation aus einer geprüften, auf 40 Zeichen festgelegten Git-Revision hinzugefügt. Die redaktionellen Dateien kommen aus dem ausgelösten main-Commit. Der Build schreibt nichts nach GitHub. Eine neue Designversion muss bewusst auf eine geprüfte Revision umgestellt werden.

```sh
git fetch --depth=1 https://github.com/Tankothek/the-escape-files.git GEPRUEFTE_REVISION && git restore --source=FETCH_HEAD --worktree -- foundation && node foundation/scripts/pages.mjs
```

Diesen Befehl nur im frischen, temporären Checkout verwenden. Nach einer späteren Integration von foundation in main genügt der letzte Node-Aufruf. Die Auslieferung bleibt eine Vorschau, bis Indexierung, Metadaten, Domain und öffentliche Pflichtangaben bewusst freigegeben sind.

## Prüfung und Fehlerfall

- Der Build vergleicht den ausgelösten Commit, prüft das Archiv, zehn Sprachen, Originalbilder, Teilungsseiten und die drei neuesten Files. Fehler stoppen den Build.
- Die öffentliche Datei /release.json enthält nur den Git-Stand, die Zahl der Files und Wochen mit Artikel, die aktuellen drei IDs und die letzte Paragraph-Adresse. Nach der Auslieferung mit main vergleichen. Bei zwei kurz aufeinanderfolgenden Commits zählt der jüngste Stand.
- Am Werktag die neue Ausgabe öffnen. Am Samstag den neuen Wochenartikel in der Übersicht und auf Paragraph abgleichen. Auch bei einer reinen Artikeländerung muss sich die Quellrevision ändern.
- Am 17.12.2026 lokal geprüft mit den Git-Ständen 8ea21f1 und 18c3f7b sowie dem Originaleintrag von Woche 10 vor und nach 3b940ac im aktuellen Seitengerüst. Die Fokusliste rückte von 052/051/050 auf 053/052/051. Die Artikelzahl stieg unabhängig davon von neun auf zehn. Ein fehlendes Vorschaubild stoppte den Testbuild.
- Bei Fehlern den letzten gültigen Stand auf Pages beibehalten, Ursache im Buildprotokoll prüfen und die korrigierte Revision erneut bauen. Zum Pausieren nur die automatischen Builds dieses Vorschauprojekts anhalten. Die alte Website und den Redaktionsauftrag weiterlaufen lassen.
