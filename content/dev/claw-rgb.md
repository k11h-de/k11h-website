Title: Claw RGB: Lichtsteuerung für den MSI Claw unter Linux, mit KI gebaut
Date: 2026-12-05 15:00
Tags: ki, softwareentwicklung, linux, rust
slug: claw-rgb
lang: de
Summary: Ein kleines Freizeitprojekt: Wie ich mit KI-Werkzeugen und Craft Anything herausgefunden habe, wie der MSI Claw seine RGB-Beleuchtung steuert, und daraus ein Plugin für SteamOS gebaut habe.

Nicht alles hier dreht sich um Security. Dieses Projekt ist aus reinem Eigennutz entstanden und zeigt ganz gut, wie sich Softwareentwicklung mit KI gerade verändert.

### Das Problem

Der MSI Claw ist ein Gaming-Handheld mit RGB-Ringen um die Sticks. Unter Windows steuert man das Licht mit MSI Center M. Wer, wie ich, SteamOS installiert, hat dafür kein Werkzeug: Die Ringe leuchten dauerhaft bunt, und es gibt keine Doku zum Protokoll.

### Der Weg

Um zu verstehen, wie MSI Center M mit dem Controller spricht, habe ich [Craft Anything](https://github.com/storytold/craft-anything){:target="_blank"} vom Team ArtCraft genutzt, ein Open-Source-Werkzeug in Rust, das KI-Agenten beim Analysieren bestehender Software hilft. Damit ließ sich nachvollziehen, welche USB-Befehle die Windows-Software schickt und wo im Controller-Profil die Lichteinstellungen liegen. Jeder Wert ist mit seiner Fundstelle dokumentiert und mit dem `hid-msi`-Treiber des Linux-Kernels abgeglichen.

Den eigentlichen Code hat dann ein KI-Coding-Agent nach dieser Beschreibung neu geschrieben, ohne Code oder Dateien von MSI zu übernehmen. Meine Rolle: Ziel vorgeben, Zwischenergebnisse prüfen, auf dem Gerät testen.

### Das Ergebnis

- ein **Decky-Plugin** für den Spielmodus von SteamOS: Effekt, Farben, Geschwindigkeit und Helligkeit im Schnellmenü wählen, Änderungen wirken sofort,
- ein kleines **Programm in Rust** (Fenster und Kommandozeile) für den Desktop-Modus und andere Linux-Distributionen,
- dieselben Effekte wie unter Windows, die Helligkeit sogar in feineren Stufen.

Getestet auf dem Claw A8 mit SteamOS 3.11. Der Quellcode liegt auf GitHub: [k11h-de/decky-claw-rgb](https://github.com/k11h-de/decky-claw-rgb){:target="_blank"}.

### Was ich daraus mitnehme

Aus einem Abend „das müsste doch gehen“ wird mit den richtigen KI-Werkzeugen ein fertiges, getestetes Plugin, ohne dass ich vorher Experte für HID-Protokolle oder .NET-Interna sein musste. Entscheidend bleibt, die Ergebnisse zu prüfen, statt ihnen blind zu vertrauen. Das gilt beim Basteln genauso wie im Security-Test.
