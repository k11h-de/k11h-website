Title: xsspop: reflektierte Parameter automatisch als XSS bestätigen
Date: 2026-01-07 19:30
Tags: xss, nuclei, recon, tools
slug: xsspop
lang: de
Summary: Ein BBOT-Modul, das Hinweise auf reflektierte Parameter mit einem Headless-Browser prüft und nur dann ein Finding meldet, wenn tatsächlich JavaScript ausgeführt wird.

Automatische Scanner melden gern „Parameter wird in der Antwort reflektiert“. Das ist ein Hinweis auf Cross-Site-Scripting (XSS), aber noch kein Beweis. Ob ein eingeschleustes Skript wirklich ausgeführt wird, hängt vom Kontext ab: Steht der Wert in einem Attribut, in einem Skriptblock, wird er escaped, greift eine Content Security Policy? Wer jeden dieser Hinweise von Hand prüft, verbringt viel Zeit mit Fehlalarmen.

### Die Idee

[BBOT](https://www.blacklanternsecurity.com/bbot/){:target="_blank"} findet reflektierte Parameter bereits zuverlässig. Mein Modul **xsspop** setzt genau dort an: Es nimmt jeden dieser Hinweise und lässt [Nuclei](https://docs.projectdiscovery.io/){:target="_blank"} die Seite in einem echten, headless laufenden Chrome öffnen, mit zehn verschiedenen XSS-Payloads im betroffenen Parameter. Nur wenn sich dabei tatsächlich ein `alert()`-Dialog öffnet, wird aus dem Hinweis ein bestätigtes Finding mit hoher Schwere.

Die Payloads decken die üblichen Kontexte ab: Ausbruch aus Attributen, aus Skriptblöcken, Event-Handler, `javascript:`-Links und einige Polyglots, die in mehreren Kontexten funktionieren. Die Prüfung stoppt beim ersten Treffer, und im Finding steht die vollständige URL mit dem funktionierenden Payload, also direkt ein Proof of Concept.

### Was es bringt

- **Weniger Rauschen:** Aus vielen „vielleicht“ werden wenige „ja, nachweislich“.
- **Belastbare Belege:** Der Treffer stammt aus einem echten Browser, nicht aus einem Textvergleich.
- **Passt in bestehende Abläufe:** xsspop ist ein normales BBOT-Modul und läuft mit einem mitgelieferten Preset.

Die Grenzen: Derzeit werden nur GET-Parameter geprüft, und reflektiertes XSS ist nicht gespeichertes XSS. Ein bestätigter Treffer ersetzt auch nicht die Einordnung, wie schwer die Lücke im konkreten Fall wiegt.

### Ausprobieren

Am besten gegen eine absichtlich verwundbare Testseite wie `ginandjuice.shop` von PortSwigger, und nur gegen Ziele, für die Sie eine Erlaubnis haben. Quellcode und Anleitung: [github.com/k11h-de/bbot-module-xsspop](https://github.com/k11h-de/bbot-module-xsspop){:target="_blank"}.

Solche automatisierten Vorprüfungen sind ein Baustein meiner [Web-App-Analyse](/business.html). Die eigentliche Arbeit beginnt danach: Ergebnisse einordnen und erklären, was zu tun ist.
