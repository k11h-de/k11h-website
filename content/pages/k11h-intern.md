Title: intern
slug: k11h-intern
lang: de
Status: hidden
Save_as: k11h-intern/index.html
URL: k11h-intern/
menu_item: 99

# Zugriff verweigert. Oder doch nicht?

```text
$ ls -la /k11h-intern/
drwx------  2 root root 4096 Dec  6  2026 .
-rw-------  1 root root   53 Dec  6  2026 flag.b64
$ cat flag.b64
azExaHtyMGIwdHNfdHh0XzFzX24wdF80Y2Mzc3NfYzBudHIwbH0=
```

Glückwunsch, Sie haben die `robots.txt` gelesen und sind dem Pfad gefolgt, den sie eigentlich verstecken sollte. Genau das ist die Lektion: **Die robots.txt ist eine Bitte an Suchmaschinen, keine Zugriffskontrolle.** Wer dort interne Pfade einträgt, schreibt Angreifern eine Wegbeschreibung.

Die Flag oben ist nur Base64-kodiert. Dekodieren Sie sie und schicken Sie sie mit dem Betreff „Flag“ an [mail@k11h.de](mailto:mail@k11h.de). Ich freue mich über jede Nachricht.

*Congratulations, you followed the path that robots.txt was meant to hide. Decode the flag and send it to mail@k11h.de with the subject "Flag".*
