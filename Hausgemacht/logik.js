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

  // Klauen: halbe Punkte, aufgerundet. Weder die spielende noch die schreibende Gruppe darf klauen.
  const halbe = punkte => Math.ceil(punkte / 2);
  const klauer = (anzahl, dran, von) => [...Array(anzahl).keys()].filter(g => g !== dran && g !== von);

  // Risiko: noch offene Punktwerte in der Kategorie der nächsten Karte.
  const offeneWerte = (karten, runde) => karten.slice(runde).filter(k => k.kat === karten[runde].kat).map(k => k.punkte).sort((a, b) => a - b);
  // Zieht die gewählte Karte vor. Getauscht wird nur innerhalb der Kategorie, die Reihenfolge der Kategorien bleibt.
  function wertWaehlen(karten, runde, punkte) {
    const i = karten.findIndex((k, n) => n >= runde && k.kat === karten[runde].kat && k.punkte === punkte);
    if (i < 0) return false;
    [karten[runde], karten[i]] = [karten[i], karten[runde]];
    return true;
  }

  const punktestand = (anzahl, verlauf) => {
    const p = Array(anzahl).fill(0);
    for (const v of verlauf) {
      if (v.ok) p[v.gruppe] += v.punkte;
      else if (v.klau != null) p[v.klau] += halbe(v.punkte);
    }
    return p;
  };

  // Gleiche Punktzahl ergibt gleichen Platz.
  const rangliste = stand => stand
    .map((punkte, gruppe) => ({ gruppe, punkte, platz: 1 + stand.filter(x => x > punkte).length }))
    .sort((a, b) => b.punkte - a.punkte || a.gruppe - b.gruppe);

  // Erkannte Begriffe vom Foto in freie Felder schreiben. Vorhandenes wird nie überschrieben.
  // erkannt: [{kategorie, punkte, text, unsicher}]; nurKat: alle Begriffe gehören in diese Kategorie.
  function einsortieren(gruppe, stufen, erkannt, nurKat) {
    const neu = [], uebrig = [], offen = [];
    const setzen = (kat, s, e) => { gruppe.begriffe[kat][s] = e.text; neu.push({ kat, s, unsicher: e.unsicher }); };
    const frei = (kat, s) => !(gruppe.begriffe[kat][s] || '').trim();
    for (const r of Array.isArray(erkannt) ? erkannt : []) {
      const e = { text: String(r?.text ?? '').replace(/\s+/g, ' ').trim().slice(0, 60), unsicher: r?.unsicher === true };
      if (!e.text) continue;
      const kat = nurKat || r.kategorie, s = Number(r.punkte) - 1;
      if (!KATEGORIEN.includes(kat)) uebrig.push(e.text);
      else if (Number.isInteger(s) && s >= 0 && s < stufen && frei(kat, s)) setzen(kat, s, e);
      else offen.push([kat, e]);
    }
    for (const [kat, e] of offen) {
      const s = [...Array(stufen).keys()].find(i => frei(kat, i));
      s === undefined ? uebrig.push(e.text) : setzen(kat, s, e);
    }
    return { neu, uebrig };
  }

  const namen = text => (text || '').split(/[,;\n]/).map(x => x.trim()).filter(Boolean);

  const Logik = { KATEGORIEN, mischen, fremdeZuordnung, austeilen, fehlende, punktestand, rangliste, namen, einsortieren, halbe, klauer, offeneWerte, wertWaehlen };
  globalThis.Logik = Logik;
  if (typeof module !== 'undefined') module.exports = Logik;
}
