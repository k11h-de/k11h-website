Title: security.txt: eine Datei, die Meldern die Suche erspart
Date: 2026-12-06 12:00
Tags: disclosure, security.txt, vdp
slug: security-txt
lang: de
Summary: Wer eine Schwachstelle findet, scheitert oft schon an der Frage, wem er sie melden soll. Eine kleine Textdatei nach RFC 9116 löst das. Was hineingehört, welche Fehler häufig sind und wie man sie in fünf Minuten einrichtet.

Wenn ich eine Schwachstelle melde, ist der schwierigste Teil oft nicht der Fund, sondern die Frage: **Wem sage ich das?** Das Kontaktformular landet beim Vertrieb, die Info-Adresse bei der Pressestelle, und bis die Meldung bei jemandem ankommt, der sie versteht, vergehen Tage. Manchmal bleibt nur der Umweg über das CERT des Bundes oder des Landes.

Genau dafür gibt es die **security.txt**. Seit April 2022 ist sie als [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116){:target="_blank"} standardisiert: eine schlichte Textdatei unter `/.well-known/security.txt`, die sagt, wohin Sicherheitsmeldungen gehen.

### Was hineingehört

Pflicht sind nur zwei Felder:

- **Contact:** eine E-Mail-Adresse (`mailto:`), eine Telefonnummer oder eine HTTPS-URL zu einem Meldeformular. Mehrere sind erlaubt, die erste ist die bevorzugte.
- **Expires:** ein Ablaufdatum. Danach gilt die Datei als veraltet. Der Standard empfiehlt, es weniger als ein Jahr in die Zukunft zu legen.

Sinnvoll sind außerdem:

- **Policy:** ein Link zu Ihrer Disclosure-Richtlinie, also was Sie erlauben, was Sie erwarten und wie Sie reagieren.
- **Preferred-Languages:** in welchen Sprachen Meldungen willkommen sind.
- **Canonical:** die URL, unter der die Datei offiziell liegt. Das erschwert es, eine kopierte Datei unterzuschieben.
- **Encryption:** ein Link zu einem öffentlichen Schlüssel, falls Meldungen verschlüsselt kommen sollen.
- **Acknowledgments:** eine Seite, auf der Sie Meldern danken. Kostet nichts und motiviert.

### Ein Minimalbeispiel

So sieht die Datei für diese Website aus:

```text
Contact: mailto:mail@k11h.de
Expires: 2027-12-01T00:00:00.000Z
Preferred-Languages: de, en
Canonical: https://k11h.de/.well-known/security.txt
Policy: https://k11h.de/disclosure.html#k11h
```

Live ansehen: [k11h.de/.well-known/security.txt](/.well-known/security.txt){:target="_blank"}

### Häufige Fehler

- **Abgelaufen:** Das `Expires`-Datum ist das meistvergessene Feld. Eine abgelaufene Datei signalisiert genau das, was man vermeiden will: Hier kümmert sich niemand. Tragen Sie die Verlängerung als wiederkehrende Aufgabe ein.
- **Persönliche Adresse:** Wer die Adresse eines einzelnen Mitarbeiters einträgt, verliert Meldungen, sobald die Person das Unternehmen verlässt. Besser ist ein Funktionspostfach wie `security@…`, das jemand wirklich liest.
- **Falscher Ort oder falsches Format:** Die Datei gehört nach `/.well-known/`, muss per HTTPS erreichbar sein und als `text/plain` ausgeliefert werden. Weiterleitungen auf eine HTML-Seite oder eine Login-Maske helfen niemandem.
- **Nur auf der Hauptdomain:** Jede Domain, auf der Anwendungen laufen, braucht ihre eigene Datei. Ein Shop unter einer eigenen Domain wird sonst übersehen.
- **Keine Antwort:** Die beste Datei nützt nichts, wenn Meldungen im Postfach liegen bleiben. Eine kurze Eingangsbestätigung innerhalb weniger Tage reicht schon.

### Prüfen, ob Sie eine haben

Ein Aufruf genügt:

```bash
curl -si https://ihre-domain.de/.well-known/security.txt
```

Kommt ein `404` oder eine HTML-Seite zurück, fehlt die Datei. Einen Generator und einen Validator gibt es auf [securitytxt.org](https://securitytxt.org/){:target="_blank"}.

### Mein Fazit

Eine security.txt ist in fünf Minuten angelegt und kostet nichts. Sie ersetzt keinen Prozess, aber sie sorgt dafür, dass die erste Meldung dort ankommt, wo sie hingehört, und nicht im Spam oder beim Vertrieb. Ehrlich gesagt: Bis heute hatte k11h.de selbst keine. Jetzt schon.

Sie möchten nicht nur die Datei, sondern einen ganzen Meldeprozess mit Richtlinie und Abläufen? Das gehört zu meinen [Leistungen]({filename}/pages/bug-bounty.md).
