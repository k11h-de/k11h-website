Title: Ist ein VDP mit NIS-2 Pflicht? Was das Gesetz verlangt
Date: 2026-12-27 15:00
Tags: nis-2, vdp, disclosure, compliance
slug: nis2-vdp
lang: de
Seo_title: NIS-2: Ist ein VDP Pflicht? Anforderungen im Überblick | k11h
Summary: NIS-2 verlangt Management und Offenlegung von Schwachstellen. Ob ein VDP Pflicht ist, wen das Gesetz trifft und was jetzt zu tun ist.

**Die kurze Antwort:** Das Gesetz nennt kein Vulnerability Disclosure Program (VDP). Es verlangt aber von wichtigen und besonders wichtigen Einrichtungen Maßnahmen zu „Management und Offenlegung von Schwachstellen“. Das BSI empfiehlt dazu, öffentlich zu benennen, wohin Sicherheitsforschende ihre Funde melden können. Ein VDP erfüllt genau diesen Zweck.

Das deutsche NIS-2-Umsetzungsgesetz gilt [seit dem 6. Dezember 2025](https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/NIS-2-FAQ/NIS-2-FAQ-allgemein/FAQ-zu-NIS-2.html){:target="_blank"}. Die Pflichten für Unternehmen stehen im neu gefassten BSI-Gesetz (BSIG). Das BSI beaufsichtigt damit [rund 29.500 Einrichtungen](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2025/251205_NIS-2-Umsetzungsgesetz_in_Kraft.html){:target="_blank"}.

### Wen das Gesetz betrifft

Entscheidend sind Branche und Größe ([§ 28 BSIG](https://www.gesetze-im-internet.de/bsig_2025/__28.html){:target="_blank"}). Die Branchen stehen in den Anlagen 1 und 2 des Gesetzes, darunter Energie, Verkehr, Gesundheit, digitale Infrastruktur, Chemie, Lebensmittel und Teile der Industrie.

- **Wichtige Einrichtung:** Branche aus Anlage 1 oder 2 und mindestens 50 Mitarbeitende. Alternativ reichen Umsatz und Bilanzsumme von jeweils über 10 Mio. €.
- **Besonders wichtige Einrichtung:** Branche aus Anlage 1 und mindestens 250 Mitarbeitende. Alternativ reichen über 50 Mio. € Umsatz und zugleich über 43 Mio. € Bilanzsumme.

Für einige Betreiber gelten andere Schwellen, etwa für kritische Anlagen, DNS-Dienste und Telekommunikation. Banken und Versicherungen fallen überwiegend unter eigene Regeln (DORA), ebenso Teile der Energie- und Telekommunikationsbranche.

Sie müssen selbst prüfen, ob Sie betroffen sind. Einen Einstieg bietet die [Betroffenheitsprüfung des BSI](https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/BSI-Portal/NIS-2-Betroffenheitspruefung/nis-2-betroffenheitspruefung_node.html){:target="_blank"}.

### Was betroffene Unternehmen tun müssen

| Pflicht | Was das heißt | BSIG |
|---|---|---|
| Registrieren | Beim BSI, spätestens drei Monate nachdem Sie erstmals unter das Gesetz fallen | [§ 33](https://www.gesetze-im-internet.de/bsig_2025/__33.html){:target="_blank"} |
| Risiken managen | Geeignete, verhältnismäßige und wirksame Maßnahmen in zehn Bereichen umsetzen und dokumentieren | [§ 30](https://www.gesetze-im-internet.de/bsig_2025/__30.html){:target="_blank"} |
| Vorfälle melden | Erhebliche Sicherheitsvorfälle: Erstmeldung binnen 24 Stunden, Meldung binnen 72 Stunden, Abschlussmeldung spätestens einen Monat danach | [§ 32](https://www.gesetze-im-internet.de/bsig_2025/__32.html){:target="_blank"} |
| Leitung einbinden | Die Geschäftsleitung setzt die Maßnahmen um, überwacht sie und nimmt regelmäßig an Schulungen teil | [§ 38](https://www.gesetze-im-internet.de/bsig_2025/__38.html){:target="_blank"} |

Die zehn Bereiche aus § 30 in Kurzform:

1. Risikoanalyse und Sicherheitskonzepte
2. Bewältigung von Sicherheitsvorfällen
3. Backups, Wiederherstellung und Krisenmanagement
4. Sicherheit der Lieferkette
5. **Sicherheit bei Erwerb, Entwicklung und Wartung, einschließlich Management und Offenlegung von Schwachstellen**
6. Bewertung, ob die Maßnahmen wirken
7. Grundlegende Schulungen und Sensibilisierung
8. Kryptografie
9. Personalsicherheit, Zugriffskontrolle und Verwaltung der IT-Systeme
10. Mehr-Faktor-Authentisierung und gesicherte Kommunikation

Wer Maßnahmen, Dokumentation oder Meldungen versäumt, riskiert Bußgelder: bis zu 7 Mio. € bei wichtigen und bis zu 10 Mio. € bei besonders wichtigen Einrichtungen, bei Unternehmen mit mehr als 500 Mio. € Gesamtumsatz auch mehr ([§ 65](https://www.gesetze-im-internet.de/bsig_2025/__65.html){:target="_blank"}).

### Was „Offenlegung von Schwachstellen“ bedeutet

Das Gesetz erklärt den Begriff nicht näher. Das BSI wird in seinem [Infopaket zu Nummer 5](https://www.bsi.bund.de/dok/nis-2-sicherheitsmassnahmen){:target="_blank"} konkreter und empfiehlt unter anderem:

- einen Meldeprozess, damit Schwachstellen schnell beim zuständigen Team ankommen
- eine öffentlich benannte Anlaufstelle für Sicherheitsforschende, zum Beispiel per `security.txt`
- eine Bewertung und Priorisierung nach Risiko, mit Dokumentation
- eine zeitnahe Information betroffener Partner oder der Öffentlichkeit, wenn Dritte geschützt werden müssen

Das sind Empfehlungen, keine Gesetzestexte. Zusammen beschreiben sie aber ziemlich genau, was ein VDP regelt: wohin gemeldet wird, was beim Testen erlaubt ist, wer die Meldung bewertet und wann darüber gesprochen wird. Belohnungen braucht es dafür nicht, die gehören zu einem Bug-Bounty-Programm.

### Wo es verbindlicher wird

**Digitale Dienste:** Für Cloud- und Rechenzentrumsanbieter, Managed Service Provider, Online-Marktplätze und einige weitere Dienste gilt zusätzlich die [Durchführungsverordnung (EU) 2024/2690](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj){:target="_blank"}. Sie verlangt im Anhang unter Nummer 6.10 ausdrücklich ein Verfahren für die Offenlegung von Schwachstellen.

**Hersteller:** Wer Software oder vernetzte Geräte auf den EU-Markt bringt, fällt in der Regel unter den [Cyber Resilience Act](https://eur-lex.europa.eu/eli/reg/2024/2847/oj){:target="_blank"}. Ab dem 11. Dezember 2027 verlangt er eine Strategie für die koordinierte Offenlegung von Schwachstellen und eine Kontaktadresse für Meldungen. Aktiv ausgenutzte Schwachstellen müssen Hersteller schon seit dem 11. September 2026 melden.

**Zulieferer:** Betroffene Unternehmen müssen auch ihre Lieferkette absichern. Fragen nach Ihrem Umgang mit Schwachstellen können deshalb auch dann kommen, wenn Sie selbst nicht unter NIS-2 fallen.

### Womit Sie anfangen können

1. Betroffenheit prüfen, im Zweifel mit Rechtsberatung, und beim BSI registrieren.
2. Ein Funktionspostfach für Sicherheitsmeldungen einrichten und eine [security.txt]({filename}/security/security-txt.md) veröffentlichen.
3. Intern festlegen, wer Meldungen annimmt, bewertet und behebt, und in welcher Frist.
4. Eine Richtlinie veröffentlichen: Was darf getestet werden, was nicht, und womit können Meldende rechnen?
5. Die eigenen Anwendungen prüfen, bevor andere es tun, und die Ergebnisse dokumentieren.

### Wobei ich unterstützen kann

NIS-2 ist weit mehr als ein Pentest oder ein VDP, und niemand sollte Ihnen Konformität in drei Tagen versprechen. Für den Teil rund um Schwachstellen biete ich drei Bausteine an:

- **[VDP-Konzept]({filename}/pages/business.md#bug-bounty):** Scope, Regeln, `security.txt`, Meldeweg und Triage-Prozess. Das zielt auf Nummer 5. Ich kenne beide Seiten: als Melder und aus Sicht der Organisation, die Meldungen empfängt.
- **[Penetrationstest]({filename}/pages/business.md#pentest):** Prüfung Ihrer Web-Anwendung mit nachvollziehbaren Befunden, CVSS-Bewertung und Empfehlungen. Der Bericht hilft Ihnen bei den Nummern 5 und 6.
- **[Workshop]({filename}/pages/business.md#workshop):** Web-App-Security für Entwicklung, Betrieb und Security-Teams. Er ergänzt die Grundlagenschulungen aus Nummer 7, ersetzt aber weder diese noch die Schulung der Geschäftsleitung.

Ob und wie Ihr Unternehmen betroffen ist, kann ich nicht rechtlich beurteilen. Dieser Artikel gibt den Stand vom 27. Dezember 2026 wieder und ist keine Rechtsberatung.

Sie wollen den Meldeweg für Schwachstellen aufsetzen? Schreiben Sie mir: [mail@k11h.de](mailto:mail@k11h.de?subject=VDP%20und%20NIS-2).
