# FrontierWatch – KI-Lagebild

Ein Lagebild für Frontier-KI auf einer einzigen Seite: Welche Modelle gerade vorn liegen, was sie können und wie schnell es weitergeht.

## Was drin ist

- **Überblick** – eine Skala für alles: Score 0–100, übersetzt in sieben Berufsstufen (Nachschlagewerk, Praktikant:in, Azubi, Junior, Entwickler:in, Senior, Team) nach der Aufgabenlänge, die eine KI allein schafft. Mit Regler, den stärksten Modellen und dem Komplettverlauf von GPT-2 bis heute als abspielbare Zeitreise.
- **Modelle** – rund 100 wichtige Modelle seit 2018 (inkl. ChatGPT/GPT-3.5), sortierbar nach Stärke oder Jahr, jedes zum Aufklappen; weitere wenig bekannte per Schalter.
- **Offline** – welche offenen Modelle auf Laptop, PC, Workstation, Mac Studio oder Server laufen und wie weit sie hinter der Spitze liegen.
- **Arbeit** und **Aufsicht** – wo KI in Berufen schon eingesetzt wird und wie weit die Kontrolle ist (Vergleich mit der Atom-Ära).
- Unter „Mehr“: Rechenleistung, Engpässe, Störungen, Was-wäre-wenn-Simulator, Preise, Ausblick, Quellen & Methode.

## Daten

Score nach Hendrycks u. a. und Artificial Analysis (Progress Index), Aufgabenlängen von METR, dazu Epoch AI, Anthropic Economic Index u. a. Alle Quellen stehen auf der Seite unter „Quellen & Methode“. Stufen und Prognosen sind eigene Einordnungen.

Eine einzige `index.html`, ohne Build-Schritt und ohne Installation: herunterladen und im Browser öffnen.

Die Modelldaten gibt es auch maschinenlesbar in [`modelle.json`](modelle.json). Die Datei entsteht bei jeder Änderung an `index.html` automatisch (`tools/modelle.js`). Die [KI-Zentrale](https://github.com/Hiaselabs/ki-launcher) prüft damit, welche neuen offenen Modelle es gibt.

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE). Die Schriften in `fonts/` stehen unter der SIL Open Font License.
