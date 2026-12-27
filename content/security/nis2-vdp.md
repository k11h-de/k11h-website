Title: Ist ein VDP mit NIS-2 Pflicht? Was das Gesetz verlangt
Date: 2026-12-27 15:00
Tags: nis-2, vdp, disclosure, compliance
slug: nis2-vdp
lang: de
Seo_title: NIS-2: Ist ein VDP Pflicht? Anforderungen im Überblick | k11h
Summary: NIS-2 verlangt Management und Offenlegung von Schwachstellen. Ob ein VDP Pflicht ist, wen das Gesetz trifft und was jetzt zu tun ist.

**Kurz gesagt:** Nein, das Gesetz nennt kein Vulnerability Disclosure Program (VDP). Es verlangt aber Maßnahmen zu „Management und Offenlegung von Schwachstellen“ ([§ 30 Abs. 2 Nr. 5 BSIG](https://www.gesetze-im-internet.de/bsig_2025/__30.html){:target="_blank"}). Ein VDP ist ein naheliegender Weg, das zu regeln.

### Wen es betrifft

NIS-2 gilt in Deutschland seit dem 6. Dezember 2025 für [rund 29.500 Einrichtungen](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2025/251205_NIS-2-Umsetzungsgesetz_in_Kraft.html){:target="_blank"}. Entscheidend sind Branche und Größe ([§ 28](https://www.gesetze-im-internet.de/bsig_2025/__28.html){:target="_blank"}): In der Regel sind Unternehmen aus Bereichen wie Energie, Verkehr, Gesundheit, IT oder Industrie betroffen, wenn sie mindestens 50 Mitarbeitende haben oder Umsatz und Bilanzsumme jeweils über 10 Mio. € liegen. Es gibt Ausnahmen und Sonderregeln. Prüfen müssen Sie das selbst, zum Beispiel mit der [Betroffenheitsprüfung des BSI](https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/BSI-Portal/NIS-2-Betroffenheitspruefung/nis-2-betroffenheitspruefung_node.html){:target="_blank"}.

### Was Sie tun müssen

| Pflicht | Was das heißt | BSIG |
|---|---|---|
| Registrieren | Beim BSI, binnen drei Monaten | [§ 33](https://www.gesetze-im-internet.de/bsig_2025/__33.html){:target="_blank"} |
| Absichern | Maßnahmen in zehn Bereichen umsetzen und dokumentieren | [§ 30](https://www.gesetze-im-internet.de/bsig_2025/__30.html){:target="_blank"} |
| Melden | Erhebliche Vorfälle: erste Meldung binnen 24 Stunden | [§ 32](https://www.gesetze-im-internet.de/bsig_2025/__32.html){:target="_blank"} |
| Leiten | Geschäftsleitung überwacht und schult sich | [§ 38](https://www.gesetze-im-internet.de/bsig_2025/__38.html){:target="_blank"} |

Bei Verstößen drohen Bußgelder in Millionenhöhe ([§ 65](https://www.gesetze-im-internet.de/bsig_2025/__65.html){:target="_blank"}).

### Was das für Schwachstellen heißt

Das BSI [empfiehlt](https://www.bsi.bund.de/dok/nis-2-sicherheitsmassnahmen){:target="_blank"} einen Meldeprozess und eine öffentliche Anlaufstelle für Sicherheitsforschende, zum Beispiel per [security.txt]({filename}/security/security-txt.md). Genau das regelt ein VDP. Belohnungen sind dafür nicht nötig.

Für zwei Gruppen wird es verbindlicher:

- **Cloud, Rechenzentren, Managed Services und weitere digitale Dienste** brauchen ausdrücklich ein Verfahren zur Offenlegung ([EU 2024/2690](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj){:target="_blank"}, Anhang 6.10).
- **Hersteller von Software und vernetzten Geräten** brauchen ab dem 11. Dezember 2027 eine Strategie zur koordinierten Offenlegung ([Cyber Resilience Act](https://eur-lex.europa.eu/eli/reg/2024/2847/oj){:target="_blank"}).

### Wobei ich unterstütze

- **[VDP-Konzept]({filename}/pages/business.md#bug-bounty):** Regeln, Meldeweg und Triage-Prozess
- **[Penetrationstest]({filename}/pages/business.md#pentest):** Schwachstellen finden, bewerten und dokumentieren
- **[Workshop]({filename}/pages/business.md#workshop):** Web-App-Security für Entwicklung und Betrieb

Damit ist NIS-2 nicht komplett erledigt, aber der Teil rund um Schwachstellen gut vorbereitet. Schreiben Sie mir: [mail@k11h.de](mailto:mail@k11h.de?subject=VDP%20und%20NIS-2).

*Stand: 27. Dezember 2026. Keine Rechtsberatung.*
