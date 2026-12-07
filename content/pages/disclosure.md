Title: disclosure
slug: disclosure
lang: de
menu_item: 3
Summary: Wie ich Schwachstellen melde, was ich erwarte und woran sich eine freiwillige Belohnung orientieren kann.
Seo_title: Responsible Disclosure: wie ich Schwachstellen melde | k11h SecOps

# Responsible Disclosure

Ich suche in meiner Freizeit nach Schwachstellen in Web-Anwendungen und melde sie den Betreibern vertraulich, damit sie behoben werden können, bevor jemand sie ausnutzt.

## Früher und heute

In den vergangenen Jahren habe ich Schwachstellen auch ohne Auftrag und außerhalb von Bug-Bounty-Plattformen gefunden und den Betreibern gemeldet, darunter Behörden des Bundes und der Länder, Kommunen und Unternehmen. Namen nenne ich nur, wenn die Betreiber selbst öffentlich danken.

Seit Dezember 2026 teste ich nur noch mit ausdrücklicher Erlaubnis.

## Wie ich vorgehe

* Ich teste nur mit Autorisierung: auf Bug-Bounty-Plattformen, in Programmen mit Safe Harbor oder im Auftrag.
* Ich greife nur so weit zu, wie es für den Nachweis nötig ist, und lösche Daten, auf die ich dabei stoße.
* Ich melde die Schwachstelle vertraulich an den Betreiber, bei öffentlichen Stellen auf Wunsch über das CERT des Bundes oder des Landes.
* Veröffentlicht wird erst, wenn die Lücke geschlossen ist, und nur in Absprache.

## Was ich erwarte

Nichts. Meldungen sind kostenlos und an keine Bedingung geknüpft. Eine Meldung ist kein Angebot und keine Voraussetzung für einen Auftrag. Meine [bezahlten Leistungen]({filename}/pages/business.md) sind davon strikt getrennt.

Gern prüfe ich nach der Behebung noch einmal nach, ob die Lücke geschlossen ist. Eine kurze E-Mail an [mail@k11h.de](mailto:mail@k11h.de) genügt.

## Eine Lücke bei mir gefunden? {: #k11h }

Dann gilt für k11h.de dasselbe, was ich von anderen erbitte: Schreiben Sie mir vertraulich an [mail@k11h.de](mailto:mail@k11h.de), am besten mit kurzer Beschreibung und Nachweis. Ich antworte zeitnah und nenne Sie auf Wunsch gern mit Dank. Die Kontaktdaten stehen auch maschinenlesbar in der [security.txt](/.well-known/security.txt).

## Wenn Sie sich bedanken möchten

* eine Empfehlung auf [LinkedIn](https://de.linkedin.com/in/karsten-brusch-k11h){:target="_blank"}
* eine Unterstützung meiner Laborumgebung und Weiterbildung per [PayPal](https://paypal.me/KarBerlin){:target="_blank"} oder über meine [Amazon-Wunschliste](https://www.amazon.de/hz/wishlist/ls/16BKUO7S8QAYB){:target="_blank"}
* eine freiwillige Belohnung. Wenn Sie eine zahlen möchten, gibt die Tabelle unten einen Anhaltspunkt. Das untere Ende der Spannen ist für mich völlig in Ordnung.

#### Empfehlung von Bugcrowd

Die Bug-Bounty-Plattform Bugcrowd leitet aus Programmen von fast 1.000 Unternehmen Richtwerte ab (Stand 2023). Für bisher ungetestete Web-Anwendungen nennt sie folgende Beträge:

| Schweregrad | CVSS-Score | Empfehlung |
|---|---|---:|
| Low | 0,1–3,9 | 125 € |
| Medium | 4,0–6,9 | 400–600 € |
| High | 7,0–8,9 | 1.000–1.200 € |
| Critical | 9,0–10,0 | 2.100–2.500 € |

Quelle: [Bugcrowd, Defensive Vulnerability Pricing Model (PDF)](https://www.bugcrowd.com/wp-content/uploads/2023/12/bugcrowd-whats-a-bug-worth.pdf){:target="_blank"}

Bugcrowd stuft nach Prioritäten P4 bis P1 ein. Die Zuordnung zu den CVSS-Bereichen in der Tabelle ist meine Näherung. Für Systeme mit personenbezogenen, Gesundheits- oder Finanzdaten empfiehlt Bugcrowd höhere Beträge. Für APIs und mobile Apps liegen die Richtwerte ebenfalls höher.

#### Was ist CVSS?

Das Common Vulnerability Scoring System (CVSS) ist eine standardisierte Skala von 0,0 bis 10,0 zur Bewertung des Schweregrads einer Sicherheitslücke. Je höher der Wert, desto kritischer die Schwachstelle. Die Skala wird von FIRST (Forum of Incident Response and Security Teams) gepflegt.

Einen guten interaktiven Rechner bietet [turingpoint](https://turingpoint.de/calculator/cvss-wizard/?version=3.1&step=1){:target="_blank"}. Er führt Schritt für Schritt durch die Bewertung einer Schwachstelle nach CVSS.
