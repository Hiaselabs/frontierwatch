# FrontierWatch – KI-Lagebild

Ein Lagebild für Frontier-KI auf einer einzigen Seite: Welche Modelle gerade vorn liegen, was sie können und wie schnell es weitergeht.

## Was drin ist

- **Überblick** – eine Skala für alles: Score 0–100, übersetzt in sieben Berufsstufen (Nachschlagewerk, Praktikant:in, Azubi, Junior, Entwickler:in, Senior, Team) nach der Aufgabenlänge, die eine KI allein schafft. Mit Regler, den stärksten Modellen und dem Komplettverlauf von GPT-2 bis heute als abspielbare Zeitreise.
- **Modelle** – rund 100 wichtige Modelle seit 2018 (inkl. ChatGPT/GPT-3.5), sortierbar nach Stärke oder Jahr, jedes zum Aufklappen; weitere wenig bekannte per Schalter.
- **Roboter** – humanoide Roboter: Score 0–100, Hersteller im Vergleich, Stückzahlen, Autonomie, Preise, Prognose bis 2035 und Rechner für die Roboterstunde.
- **Autonomes Fahren** – Robotaxis, Lkw und Assistenzsysteme: Score 0–100, Flotten, Level, Kosten, Lage in Deutschland, Prognose bis 2035 und Vergleich mit dem eigenen Auto.
- **Offline** – welche offenen Modelle auf Laptop, PC, Workstation, Mac Studio oder Server laufen und wie weit sie hinter der Spitze liegen.
- **Arbeit** und **Aufsicht** – wo KI in Berufen schon eingesetzt wird und wie weit die Kontrolle ist (Vergleich mit der Atom-Ära).
- **Eine Sekunde KI** – 3D-Film mit Schätzfrage und Player (Play, Pause, Kapitel, Leiste zum Ziehen): Wie viel Papier füllen die Rechnungen eines KI-Clusters? Nach einer Sekunde liegt München 201 m tief unter Papier, nach 11 Jahren ist der Papierball so groß wie der Mond. Alle KI-Chips der Welt zusammen (31,6 Mio. H100-Äquivalente bis Mitte 2026, Epoch AI, CC BY 4.0) schaffen das in 48 Minuten, in einem Jahr wird es ein Ball mit 77.000 km Durchmesser. Dazu das Wachstum seit Ende 2023. Darunter ein Regler zum Selbstrechnen. Die Uhr misst das wirklich gezeichnete Papier, „Passt die Zeichnung zu den Zahlen?“ zeigt den Vergleich. Idee nach dem Video „Why AI Chips Cost $35,000 EACH!“ von Branch Education, selbst gezeichnet und nachgerechnet. Umrisse: © GeoBasis-DE / BKG 2021 (dl-de/by-2-0, vereinfacht) über geoBoundaries und Natural Earth. Der Code steht am Ende von `index.html` und braucht keine Bibliothek.
- Unter „Mehr“: Drohnen & Lieferroboter, Medizin & Forschung, Rechenleistung, Engpässe, Störungen, Was-wäre-wenn-Simulator, Preise, Ausblick, Quellen & Methode.

## Daten

Score nach Hendrycks u. a. und Artificial Analysis (Progress Index), Aufgabenlängen von METR, dazu Epoch AI, Anthropic Economic Index u. a. Alle Quellen stehen auf der Seite unter „Quellen & Methode“. Stufen und Prognosen sind eigene Einordnungen. Die Scores für Roboter, Autos, Drohnen und Medizin sind eigene Schätzungen aus fünf Werten (Selbstständigkeit 40 %, der Rest je 15 %); die Daten dazu stehen in `index.html` im Block `DATA:PHYSISCH`.

Eine einzige `index.html`, ohne Build-Schritt und ohne Installation: herunterladen und im Browser öffnen.

Die Modelldaten gibt es auch maschinenlesbar in [`modelle.json`](modelle.json). Die Datei entsteht bei jeder Änderung an `index.html` automatisch (`tools/modelle.js`). Die [KI-Zentrale](https://github.com/Hiaselabs/ki-launcher) prüft damit, welche neuen offenen Modelle es gibt.

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE). Die Schriften in `fonts/` stehen unter der SIL Open Font License.
