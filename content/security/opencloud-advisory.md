Title: Meine ersten Security Advisories: Kalender, Kontakte und Nutzerdaten in OpenCloud
Date: 2026-12-08 18:00
Tags: advisory, opencloud, disclosure
slug: opencloud-advisory
lang: de
Summary: Zwei Lücken in OpenCloud, eine davon kritisch: Ohne Anmeldung ließen sich Kalender und Kontakte beliebiger Nutzer lesen und ändern. Seit dem 8. Dezember 2026 gibt es Fixes.

Am 8. Dezember 2026 hat OpenCloud zwei Security Advisories zu Lücken veröffentlicht, die ich gemeldet habe. Es sind meine ersten eigenen Advisories:

- [GHSA-wj8x-m9gv-8fw9](https://github.com/opencloud-eu/opencloud/security/advisories/GHSA-wj8x-m9gv-8fw9){:target="_blank"}: unauthentisierter Zugriff auf Kalender und Kontakte, **kritisch (CVSS 3.1 9.1)**. Eine CVE-Nummer ist beantragt.
- [GHSA-wrv2-rmfx-j2jv](https://github.com/opencloud-eu/opencloud/security/advisories/GHSA-wrv2-rmfx-j2jv){:target="_blank"}: Nutzerdaten über die Graph-API, **mittel (CVSS 3.1 4.3)**, mehr dazu weiter unten.

Der Großteil dieses Artikels dreht sich um die kritische Lücke.

### Wer betroffen ist

Betroffen sind OpenCloud-Instanzen ab Version 5.0.0, die Kalender und Kontakte (CalDAV/CardDAV) über den OpenCloud-Proxy mit `remote_user_header` anbinden, wie es die offizielle Radicale-Integration vorsieht. Dateien sind nicht betroffen, und Installationen ohne diese Proxy-Routen auch nicht.

**Behoben in den Versionen 9.3.0, 9.1.2 und 7.2.7.** Wer nicht sofort aktualisieren kann: Im vorgelagerten Reverse Proxy den Header `X-Remote-User` aus eingehenden Anfragen entfernen und Pfade mit kodierten Punkten oder Schrägstrichen ablehnen, oder die CalDAV/CardDAV-Routen vorübergehend abschalten.

### Was möglich war

Ohne Zugangsdaten konnte ein Angreifer über das Netz Kalender und Adressbücher jedes Nutzers auflisten, Termine und Kontakte auslesen, anlegen, ändern und löschen. Er musste dazu nur den Nutzernamen kennen.

### Wie es dazu kam

Drei für sich unscheinbare Details griffen ineinander:

1. **Unterschiedliche Pfade für Prüfung und Routing:** Der Proxy entschied anhand des rohen URL-Pfads, ob eine Anfrage zu einer öffentlichen Freigabe gehört und deshalb keine Anmeldung braucht. Weitergeleitet wurde sie aber anhand des bereinigten Pfads. Ein Pfad, der im Bereich für öffentliche Freigaben beginnt und per kodiertem `../` in den Kalenderbereich springt, galt so als öffentlich und landete trotzdem beim Kalender-Backend.
2. **Freigabe ohne Prüfung:** Eine Anfrage mit irgendeinem Freigabe-Token galt als angemeldet, ohne dass das Token geprüft wurde.
3. **Vertrauen in einen Header:** Das Kalender-Backend erkennt den Nutzer an einem Header, den normalerweise der Proxy setzt. War kein Nutzer angemeldet, reichte der Proxy einen vom Client mitgeschickten Header unverändert durch. Damit bestimmte der Angreifer selbst, als wer er auftritt.

Auslöser war eine an sich sinnvolle Änderung aus Version 5.0.0: Seitdem routet der Proxy über bereinigte Pfade. Die Prüfung auf öffentliche Freigaben wurde dabei nicht angepasst.

### Die zweite Meldung: Nutzerdaten über die Graph-API

Schon Ende Oktober hatte ich eine kleinere Lücke gemeldet. Die Graph-API von OpenCloud blendete private Attribute anderer Nutzer nur in der Nutzerliste aus. Fragte ein angemeldeter Nutzer ohne Admin-Rechte einen einzelnen Nutzer über dessen ID ab, bekam er das vollständige Objekt: Vor- und Nachname, Kontostatus, letzte Anmeldung und mit `$expand=memberOf` auch die Gruppenmitgliedschaften. Passwörter waren nicht betroffen.

Betroffen sind Versionen bis 9.2.0, behoben in 9.3.0, 9.1.2, 7.2.7 und 4.0.11. Die Lehre: Eine Filterregel gehört an die Stelle, an der Daten herausgegeben werden, nicht an einen einzelnen Endpunkt.

### Was Entwickler daraus mitnehmen können

- Sicherheitsentscheidungen und Routing müssen auf genau demselben, normalisierten Pfad beruhen.
- Header, über die ein Backend eine Identität übernimmt, gehören am Eingang entfernt und erst nach erfolgreicher Anmeldung gesetzt.
- „Gilt als angemeldet“ darf nie ohne geprüftes Token herauskommen.
- Ein Regressionstest mit `..%2f` im Pfad kostet wenig.
- Berechtigungsfilter gehören an die Datenausgabe, nicht an einzelne Endpunkte.

### Ablauf

| Datum | Schritt |
| --- | --- |
| 08.12.2026 | Fix und Advisory veröffentlicht |
| 24.11.2026 | Als Reporter im Advisory eingetragen, CVE beantragt |
| 23.11.2026 | Veröffentlichung für den 08.12. vereinbart |
| 17.11.2026 | OpenCloud bittet um etwas mehr Zeit für einen sauberen Fix |
| 03.11.2026 | Meldung des Proxy-Bypass an OpenCloud, Eingang am selben Tag bestätigt |
| Ende 10.2026 | Meldung der Graph-API-Lücke an OpenCloud |

### Danke

Danke an das OpenCloud-Team für die schnelle Antwort, die offene Kommunikation und die faire Bewertung. So macht Responsible Disclosure Spaß.

Wenn Sie wissen möchten, ob Ihre eigene Web-Anwendung ähnliche Schwachstellen hat: Genau das prüfe ich in meiner [Web-App-Analyse](/business.html). Wie ich Schwachstellen melde, steht auf meiner [Disclosure-Seite](/disclosure.html).
