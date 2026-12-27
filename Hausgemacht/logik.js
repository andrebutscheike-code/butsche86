// Spielregeln ohne Oberfläche. Läuft im Browser und in Node (siehe test.js).
{
  const KATEGORIEN = ['pantomime', 'zeichnen', 'beschreiben'];

  function mischen(liste, zufall = Math.random) {
    const a = [...liste];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(zufall() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Zufällige Zuordnung von n Gruppen, bei der keine Gruppe sich selbst bekommt.
  function fremdeZuordnung(n, zufall = Math.random) {
    if (n < 2) throw new Error('Mindestens zwei Gruppen nötig');
    const start = [...Array(n).keys()];
    for (;;) {
      const z = mischen(start, zufall);
      if (z.every((von, i) => von !== i)) return z;
    }
  }

  // Jede Gruppe bekommt je Kategorie und Punktwert genau eine Karte einer anderen Gruppe.
  // So hat jede Gruppe gleich viele Züge und gleich viele erreichbare Punkte.
  function austeilen(gruppen, stufen, zufall = Math.random) {
    const stapel = gruppen.map(() => []);
    for (const kat of KATEGORIEN)
      for (let s = 0; s < stufen; s++)
        fremdeZuordnung(gruppen.length, zufall).forEach((von, an) =>
          stapel[an].push({ kat, punkte: s + 1, begriff: gruppen[von].begriffe[kat][s].trim(), von }));
    return stapel.map(k => mischen(k, zufall));
  }

  function fehlende(gruppe, stufen) {
    const f = [];
    for (const kat of KATEGORIEN)
      for (let s = 0; s < stufen; s++)
        if (!(gruppe.begriffe[kat][s] || '').trim()) f.push({ kat, s });
    return f;
  }

  const punktestand = (anzahl, verlauf) => {
    const p = Array(anzahl).fill(0);
    for (const v of verlauf) if (v.ok) p[v.gruppe] += v.punkte;
    return p;
  };

  // Gleiche Punktzahl ergibt gleichen Platz.
  const rangliste = stand => stand
    .map((punkte, gruppe) => ({ gruppe, punkte, platz: 1 + stand.filter(x => x > punkte).length }))
    .sort((a, b) => b.punkte - a.punkte || a.gruppe - b.gruppe);

  const namen = text => (text || '').split(/[,;\n]/).map(x => x.trim()).filter(Boolean);

  const Logik = { KATEGORIEN, mischen, fremdeZuordnung, austeilen, fehlende, punktestand, rangliste, namen };
  globalThis.Logik = Logik;
  if (typeof module !== 'undefined') module.exports = Logik;
}
