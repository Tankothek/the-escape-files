# Sichere Domain-Anbindung und Rückweg

## Geprüfter Ausgangspunkt am 16.12.2026

Die aktive Zone hatte im Dashboard keine DNS-Einträge und keine Worker-Routen. Alle drei geprüften Worker hatten keine Domain und keine Bindungen. Keine ihrer Einstellungen ist für die statische Homepage erforderlich. Die ursprüngliche Versionsübersicht liegt außerhalb dieses Repositorys.

## Vorgehen bei einer Freischaltung

1. Authentifizierten Cloudflare-Account und richtige Zone identifizieren. Vollständige DNS-Zone exportieren und sicher außerhalb des öffentlichen Repositorys aufbewahren. Worker-Namen, aktuelle Versions-IDs, Routen, Bindings und Hostingprojekte inventarisieren; Secret-Werte nicht auslesen oder veröffentlichen.
2. Alle drei bestehenden Worker und ihre Routen als geschützt behandeln. Keine Wildcard-Route, keine bestehenden Nameserver-/MX-/TXT-/A-/AAAA-/CNAME-Einträge überschreiben, keine bestehenden Deployments ersetzen.
3. Das [separate statische Hostingziel](PAGES.md) wurde am 17.12.2026 eingerichtet. Vor weiteren Änderungen Tarif und eventuelle Kosten kontrollieren. Keine KI-, Datenbank- oder Speicherprodukte aktivieren. Das vollständige Repository als Build-Quelle verwenden. Nur den Inhalt von `foundation/dist` ausliefern.
4. Eigene Staging-Adresse vollständig prüfen. Der DNS-Abgleich entscheidet über eine konkrete Änderung; keine bloß vermuteten Zielwerte übernehmen.

## Ein Datenbestand für beide Seiten

Die bisherige GitHub-Pages-Seite behält während des Parallelbetriebs Adresse, Domain und Quelle. Keine CNAME-Datei im Repository-Root hinzufügen. Der neue Host liefert alle Ausgaben unter `/escape-files/` selbst aus. Auf diesem Host führen auch `/the-escape-files/*`-Pfade zum lokalen Magazin. Das ist keine Umleitung vom alten Host.

1. Vor dem Test den Entwicklungsstand mit dem aktuellen Hauptzweig abgleichen. Im Repository-Root `node --test foundation/tests/*.test.mjs` und danach `node foundation/scripts/build.mjs` ausführen. Nur bei Erfolg `foundation/dist` übernehmen. Auf dem Host die tatsächliche HTTPS-Vorschauadresse für die Metadaten setzen.
2. Für den Dauerbetrieb nach Prüfung den freigegebenen Plattformcode und die laufende Redaktion aus demselben Hauptzweig bauen. Die Vorschau verwendet bereits eine auf dieses Repository beschränkte Git-Anbindung mit geprüfter, festgelegter Plattformversion. Ein manueller ZIP-Upload oder ein veralteter Entwicklungszweig übernimmt keine künftigen Veröffentlichungen automatisch.
3. Neue Veröffentlichungen jeweils mit der Quelle vergleichen. Mo–Fr um 18:05 Uhr Europe/Vienna beginnt der Redaktionsauftrag. Nach erfolgreicher Auslieferung müssen die neue ID, Titel, zehn Sprachen, Bilder und die Reihenfolge der letzten drei Files stimmen. Samstag nach dem 18:05-Auftrag den tatsächlich veröffentlichten Paragraph-Artikel samt URL, Titel und Bild prüfen. Bei einem Fehler den letzten funktionierenden Stand behalten und den fehlgeschlagenen Build untersuchen.
4. Vor der Freigabe den tatsächlichen Redaktionsauftrag auf Abhängigkeiten von der alten URL kontrollieren. Etwaige spätere Umstellung der Erfolgskontrolle auf die neue Domain gesondert testen. Den laufenden Auftrag jetzt unverändert lassen.

## Direkte Links und lokale Daten

`/escape-files/file/001/?lang=de` öffnet `/escape-files/?lang=de#file-001`. Ebenso die neueste Ausgabe, `#library`, `#weeks`, `#glossaryTitle` und `#learn` prüfen. Alte Lesezeichen auf github.io verlieren nach Abschaltung ihr Ziel. Lesestand, Merkliste und Sprache liegen im Browserspeicher der jeweiligen Domain. Sie wechseln nicht automatisch zur neuen Domain. Vor der Abschaltung über den Wechsel informieren und den Bedarf einer freiwilligen Übertragung klären.

## Konkrete Abnahme vor DNS-Änderung

- Homepage und alle Modulpfade direkt öffnen, neu laden und in zehn Sprachen prüfen.
- Mobil/Tablet/Desktop, Tastatur, sichtbarer Fokus, Sprachpersistenz und blockierter Browser-Speicher.
- Original-Logo, geplante Module, keine KI-/Wallet-Aktionen.
- HTTPS-Zertifikat, tatsächliche Sicherheitsheader, 404-Verhalten und keine unerwarteten externen Requests.
- Bestehendes Archiv: Startseite, drei aktuelle Files, File 001 und neuestes File, Wochenartikel, zehn Sprachen.
- Vorher/Nachher-Vergleich der geschützten DNS-Einträge und Worker-Routen.

## Umstellung und Rückweg

Nur die zuvor konkret geprüfte Domainbindung für die neue Homepage hinzufügen. DNS-Änderung mit vorherigem Wert, neuem Wert, TTL, Zeitpunkt und Hosting-Version protokollieren. Falls ein vorhandener Wert ersetzt werden müsste, zuerst Auswirkung und Wiederherstellung klären.

Bei Fehlern nur die im Rahmen dieser Migration hinzugefügte Domainbindung zurücknehmen beziehungsweise exakt den protokollierten alten Wert wiederherstellen. Keine pauschale Zone-Wiederherstellung, die zwischenzeitliche Änderungen überschreibt. Das bestehende GitHub-Pages-Archiv bleibt unabhängig erreichbar. Neue Homepage bei Bedarf auf die vorherige bestätigte Hosting-Version zurücksetzen.

## DNS und Rückweg bei Cloudflare Pages

Nach einem erfolgreichen Test der separaten Pages-Adresse die Domain im zugehörigen Pages-Projekt verknüpfen. Nur den dort vorgeschlagenen neuen CNAME für die Hauptdomain akzeptieren, wenn die Zone weiterhin leer ist. Bei Konflikten den Umfang erneut prüfen. Kein manueller Eintrag vor dieser Zuordnung. Für einen Rückbau zuerst den neu hinzugefügten Pages-CNAME, dann die zugehörige Domainbindung im Projekt entfernen. Siehe [Cloudflare-Anleitung](https://developers.cloudflare.com/pages/configuration/custom-domains/).


## Letzter Schritt nach dem Livegang

Erst wenn alle Seiten auf tankothek.com stabil laufen, eine Werktagsausgabe und ein Samstagsartikel automatisch angekommen sind, der Betreiber den angehefteten X-Link ersetzt hat und der Rückweg geprüft ist, die bisherige GitHub-Pages-Seite separat außer Betrieb nehmen. Vorher aktuellen Code und Pages-Einstellungen sichern. Nur die Auslieferung der alten Website abschalten. Das Repository bleibt mit seiner Historie, Archivprüfung und Redaktion erhalten. Bei einem Ausfall den zuletzt geprüften Stand der neuen Seite wiederherstellen und bei Bedarf GitHub Pages mit den gesicherten Einstellungen reaktivieren.
