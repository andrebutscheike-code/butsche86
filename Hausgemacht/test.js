// Aufruf: node --test test.js
const test = require('node:test'), assert = require('node:assert');
const L = require('./logik.js');
const gruppen = (n, s) => [...Array(n).keys()].map(g => ({
  begriffe: Object.fromEntries(L.KATEGORIEN.map(k => [k, [...Array(s).keys()].map(i => `${g}-${k}-${i + 1}`)])) }));

test('Verteilung: nie eigene Begriffe, alle Karten einmal, gleiche Chancen', () => {
  for (let n = 2; n <= 6; n++) for (const s of [2, 5, 6, 10]) for (let w = 0; w < 30; w++) {
    const st = L.austeilen(gruppen(n, s), s);
    st.forEach((karten, g) => {
      assert.equal(karten.length, 3 * s);
      assert.ok(karten.every(k => k.von !== g && k.begriff === `${k.von}-${k.kat}-${k.punkte}`));
      assert.equal(new Set(karten.map(k => k.kat + k.punkte)).size, 3 * s);
    });
    assert.equal(new Set(st.flat().map(k => k.begriff)).size, n * 3 * s);
  }
});
test('Fehlende Begriffe', () => {
  const g = gruppen(2, 5)[0]; g.begriffe.zeichnen[2] = '  ';
  assert.deepEqual(L.fehlende(g, 5), [{ kat: 'zeichnen', s: 2 }]);
  assert.equal(L.fehlende(g, 6).length, 4);
});
test('Fotobegriffe einsortieren', () => {
  const g = { begriffe: { pantomime: ['alt'], zeichnen: [], beschreiben: [] } };
  const r = L.einsortieren(g, 3, [
    { kategorie: 'pantomime', punkte: 1, text: 'neu' }, { kategorie: 'zeichnen', punkte: null, text: ' A  B ' },
    { kategorie: 'zeichnen', punkte: 1, text: 'eins', unsicher: true }, { kategorie: null, punkte: 2, text: 'wohin' },
    { kategorie: 'zeichnen', punkte: 9, text: 'c' }, { kategorie: 'zeichnen', punkte: 3, text: 'd' }, null, { text: '' }]);
  assert.deepEqual(g.begriffe, { pantomime: ['alt', 'neu'], zeichnen: ['eins', 'A B', 'd'], beschreiben: [] });
  assert.deepEqual(r.uebrig, ['wohin', 'c']);
  assert.equal(r.neu.filter(n => n.unsicher).length, 1);
  L.einsortieren(g, 3, [{ kategorie: null, text: 'x' }], 'beschreiben');
  assert.equal(g.begriffe.beschreiben[0], 'x');
  assert.deepEqual(L.einsortieren(g, 3, 'kaputt').neu, []);
});
test('Punktestand und Gleichstand', () => {
  const p = L.punktestand(3, [{ gruppe: 0, punkte: 4, ok: true }, { gruppe: 1, punkte: 5, ok: false }, { gruppe: 2, punkte: 4, ok: true }]);
  assert.deepEqual(p, [4, 0, 4]);
  assert.deepEqual(L.rangliste(p).map(r => r.platz), [1, 1, 3]);
});
