Title: SLAC 2026: Workshop „Web App Security & Bug Bounty Lessons Learned“
Date: 2026-03-02 20:15
Modified: 2026-12-05 12:00
Tags: workshop, konferenz, bug-bounty
slug: slac-2026
lang: de
Summary: Rückblick auf meinen Workshop auf der SLAC 2026 in Berlin, mit Folien zum Download.

Am 13. Mai 2026 habe ich auf der [SLAC](https://www.heinlein-support.de/slac){:target="_blank"}, der Konferenz von Heinlein Support in Berlin, einen Workshop zu Web-App-Security und Bug Bounty gehalten. Zielgruppe waren Admins, DevOps-Engineers und Security-Verantwortliche.

### Worum es ging

- **Echte Schwachstellen statt Theorie:** SQL-Injection, XSS, Path Traversal und Remote Code Execution, jeweils anhand realer Bug-Bounty-Meldungen.
- **Die Sicht von außen:** wie externe Researcher vorgehen und was interne Teams dabei leicht übersehen, etwa vorhersagbare URLs oder offene API-Endpunkte.
- **Schutz auf mehreren Ebenen:** Prepared Statements im Code, Härtung des Servers, Content Security Policy und Same-Origin-Policy im Browser.
- **Bug Bounty im Betrieb:** Meldungen bewerten, mit Researchern kommunizieren, echte Funde von Fehlalarmen trennen.
- **Live-Demos** mit OWASP Juice Shop, BeEF, ffuf, nuclei und BBOT.

### Drei Erkenntnisse zum Mitnehmen

1. Die meisten kritischen Funde sind keine exotischen Angriffe, sondern bekannte Fehlerklassen an Stellen, die niemand mehr im Blick hatte.
2. Ein Bug-Bounty- oder Disclosure-Programm ist nur so gut wie die Triage dahinter: schnelle, verbindliche Antworten sind wichtiger als hohe Prämien.
3. Wer selbst einmal angreift, schreibt danach anderen Code. Praktische Übungen wirken stärker als jede Richtlinie.

### Folien

Die Folien gibt es als PDF bei Heinlein Support: [Web App Security und Bug Bounty – Lessons Learned](https://www.heinlein-support.de/sites/default/files/media/documents/2026-05/SLAC2026_Web_App_Security_und_Bug_Bounty_Lessons_Learned_Karsten_Brusch%20.pdf){:target="_blank"}.

Den Workshop biete ich auch als Inhouse-Schulung für Ihr Team an, angepasst an Ihre Anwendungen: [Angebote](/business.html).
