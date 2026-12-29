// Malá náhrada datové vrstvy, se kterou stránka src/prehled.html počítá:
// načtená data, dopočítané hodnoty, filtry a překreslování.
window.dash = (() => {
  const zdroje = window.DATA, vypocty = {}, kresby = {}, posluchaci = [];
  let filtry = {}, cache = {}, ceka = false;
  const prekresli = (jen) => {
    for (const [nazev, fn] of Object.entries(kresby)) {
      if (jen && nazev !== jen) continue;
      document.querySelectorAll(`[data-draw="${nazev}"]`).forEach((el) => {
        try { fn(el); } catch (e) { console.error(`Kresba ${nazev}:`, e); }
      });
    }
  };
  const vse = () => { ceka = false; posluchaci.forEach((fn) => fn()); prekresli(); };
  const naplanuj = () => { if (!ceka) { ceka = true; requestAnimationFrame(vse); } };
  const data = (id) => {
    if (zdroje[id]) return {status: 'ok', data: zdroje[id]};
    if (!vypocty[id]) return {status: 'missing', data: []};
    if (!cache[id]) {
      const {inputs, fn} = vypocty[id];
      cache[id] = {status: 'ok', data: fn(...inputs.map((i) => data(i).data))};
    }
    return cache[id];
  };
  const zmen = (nove) => { filtry = nove; cache = {}; naplanuj(); };
  let sirka = window.innerWidth;
  window.addEventListener('resize', () => { if (window.innerWidth !== sirka) { sirka = window.innerWidth; naplanuj(); } });
  document.addEventListener('DOMContentLoaded', vse);
  return {
    colors: ['var(--graf-1)', 'var(--graf-2)'],
    data,
    calc: (id, def) => { vypocty[id] = def; },
    draw: (nazev, fn) => { if (fn) kresby[nazev] = fn; else prekresli(nazev); },
    onData: (fn) => { posluchaci.push(fn); },
    params: () => ({...filtry}),
    setParams: (p) => zmen({...filtry, ...p}),
    resetParams: () => zmen({}),
  };
})();
