# Sichere Domain-Anbindung und Rückweg

## Geprüfter Ausgangspunkt am 16.12.2026

Die aktive Zone hatte im Dashboard keine DNS-Einträge und keine Worker-Routen. Alle drei geprüften Worker hatten keine Domain und keine Bindungen. Keine ihrer Einstellungen ist für die statische Homepage erforderlich. Die ursprüngliche Versionsübersicht liegt außerhalb dieses Repositorys.

## Vorgehen bei einer Freischaltung

1. Authentifizierten Cloudflare-Account und richtige Zone identifizieren. Vollständige DNS-Zone exportieren und sicher außerhalb des öffentlichen Repositorys aufbewahren. Worker-Namen, aktuelle Versions-IDs, Routen, Bindings und Hostingprojekte inventarisieren; Secret-Werte nicht auslesen oder veröffentlichen.
2. Alle drei bestehenden Worker und ihre Routen als geschützt behandeln. Keine Wildcard-Route, keine bestehenden Nameserver-/MX-/TXT-/A-/AAAA-/CNAME-Einträge überschreiben, keine bestehenden Deployments ersetzen.
3. Neues statisches Hostingziel separat anlegen, Tarif und eventuelle Kosten vorher kontrollieren. Keine KI-, Datenbank- oder Speicherprodukte aktivieren. Quelle nur aus `foundation`, Ausgabe `foundation/dist` verwenden; keinen Repository-Root als neue Homepage deployen.
4. Eigene Staging-Adresse vollständig prüfen. Der DNS-Abgleich entscheidet über eine konkrete Änderung; keine bloß vermuteten Zielwerte übernehmen.

## Kompatibilität

Das vorhandene GitHub-Pages-Projekt behält seine Adresse und Domain-Einstellungen. Insbesondere keine `CNAME` im bestehenden Root und kein Umschalten des vorhandenen Pages-Targets. Alle bisherigen `/the-escape-files/file/NNN/`- und `#file-NNN`-Links bleiben dort erhalten.

Die Datei `_redirects` im Build verweist einzelne Ausgaben unter `/escape-files/file/*` und alte Pfade unter `/the-escape-files/*` temporär per 302 auf das feste GitHub-Pages-Ziel. Die Regeln gelten nur am neuen Host. Bei einer Abnahme die Weiterleitungen inklusive Sprachparameter mit File 001 und der aktuellen Ausgabe prüfen.

Die neue `/escape-files/`-Einstiegsseite verlinkt auf das laufende Archiv, übergibt Sprache und vorhandenes Fragment. Sie synchronisiert keine Daten. Dadurch laufen bestehende Redaktionsautomatisierungen weiter auf ihrer bisherigen Quelle. Eine echte spätere Archivmigration braucht einen separaten Plan für alle Share-Pfade, Query-Parameter, Fragmente, Assetpfade, SEO und Aktualisierungsabläufe. Keine blinde 301-Umleitung oder statische Kopie jetzt.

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
