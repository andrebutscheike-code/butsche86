# Hausgemacht

Partyspiel für 2 bis 6 Gruppen, angelehnt an Activity: Die Gruppen schreiben die Begriffe selbst und spielen mit denen der anderen. Ein Gerät (iPhone, iPad oder ein anderes) wird herumgereicht.

## Ablauf

1. Gruppen anlegen, Zahl der Begriffe je Kategorie (2 bis 10) und Zeit pro Karte (30 bis 180 Sekunden) wählen.
2. Jede Gruppe schreibt ihre Begriffe für Pantomime, Zeichnen und Beschreiben. Der erste ist 1 Punkt wert, der zweite 2 Punkte und so weiter.
3. Reihum zieht jede Gruppe eine zufällige Karte, nie eine eigene. Gezeichnet wird auf dem Bildschirm oder auf Papier.
4. Rechtzeitig erraten bringt die Punkte der Karte.

Zwei Regeln lassen sich beim Anlegen abschalten:

- **Klauen** (ab 3 Gruppen): Wird ein Begriff nicht erraten, dürfen andere Gruppen je einmal raten und bekommen die halben Punkte, aufgerundet. Die Gruppe, die ihn geschrieben hat, setzt aus.
- **Risiko:** Die Kategorie ist Zufall, den Punktwert wählt die Gruppe aus ihren noch offenen Karten.

Jede Gruppe spielt in jeder Kategorie jeden Punktwert genau einmal. Zufällig sind Reihenfolge und Herkunft der Karten.

## Begriffe vom Papier, Zeichnen mit dem Stift

- **Foto:** Als Artifact auf claude.ai geöffnet, liest das Spiel Begriffe aus einem Foto des Zettels. Das Foto wird dafür an Claude gesendet. In der selbst gehosteten Fassung gibt es diese Funktion nicht; dort hilft „Text scannen“ von iPadOS im jeweiligen Feld.
- **Apple Pencil:** Die Strichbreite folgt dem Druck. Sobald der Stift benutzt wird, zeichnen Finger und Handballen nicht mehr mit („Finger erlauben“ hebt das auf).

## Auf dem iPhone oder iPad installieren

Das Spiel ist eine Web-App und muss über eine https-Adresse erreichbar sein, zum Beispiel GitHub Pages. Dann in Safari öffnen, **Teilen** → **Zum Home-Bildschirm**. Danach startet es im Vollbild und läuft offline. Alle Eingaben bleiben dort auf dem Gerät.

## Technik

HTML, CSS und JavaScript ohne Bibliotheken und ohne Build. Spielregeln in `logik.js`, Oberfläche in `app.js`. Tests: `node --test test.js`.

Schrift: Grandstander (SIL Open Font License, siehe `schrift-lizenz.txt`).
