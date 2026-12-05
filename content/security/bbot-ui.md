Title: bbot-ui: Scan-Ergebnisse von BBOT im Terminal sichten
Date: 2025-12-05 08:00
Modified: 2026-12-05 12:00
Tags: tools, recon, python
slug: bbot-ui
lang: de
Summary: Ein Terminal-Programm, mit dem ich die Ergebnisse von BBOT-Scans durchsehe, bewerte und abarbeite.

[BBOT](https://www.blacklanternsecurity.com/bbot/){:target="_blank"} von Black Lantern Security ist eines meiner Standardwerkzeuge für die Aufklärung: Subdomains, offene Dienste, Technologien, erste Auffälligkeiten. Ein größerer Scan erzeugt allerdings schnell zehntausende Ereignisse in einer JSON-Datei. Genau dort beginnt die eigentliche Arbeit: Was davon ist relevant, was ist Rauschen, was habe ich schon geprüft?

Dafür habe ich **bbot-ui** geschrieben, eine Oberfläche für das Terminal. Sie läuft direkt auf dem Scan-Server, ohne Webserver und ohne Installation von Hand.

[![bbot-ui im Einsatz](https://github.com/k11h-de/bbot-ui/blob/main/docs/demo.gif?raw=true)](https://github.com/k11h-de/bbot-ui){:target="_blank"}

### Was es kann

- **Scans im Überblick:** laufende, fertige und abgebrochene Scans mit der Zahl der Findings, aktualisiert sich während ein Scan läuft.
- **Findings abarbeiten:** jedes Finding mit Status, Priorität und Notiz versehen. So sieht man auch nach Tagen noch, was geprüft ist.
- **Zusammenhänge sehen:** ein Baum zeigt, über welchen Weg BBOT auf einen Host oder ein Finding gekommen ist; ein zweiter Baum zeigt die gefundenen Subdomains.
- **Aufräumen:** alte Scans komprimieren und bei Bedarf wiederherstellen.

### Warum das wichtig ist

Automatische Scanner finden viel, bewerten aber wenig. Ob eine Auffälligkeit ein echtes Risiko ist, entscheidet am Ende ein Mensch, der sich das Ziel genau ansieht. Ein Werkzeug, das diese Prüfung schnell und nachvollziehbar macht, spart mir bei jeder Analyse Zeit.

### Quellcode

bbot-ui ist Open Source (MIT-Lizenz): [github.com/k11h-de/bbot-ui](https://github.com/k11h-de/bbot-ui){:target="_blank"}.

Wenn Sie wissen möchten, wie Ihre eigene Angriffsfläche von außen aussieht: Das ist Teil meiner [Web-App-Analyse](/business.html).
