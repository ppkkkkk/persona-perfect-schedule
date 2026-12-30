'use strict';
/* Persona fusion rules, based on megaten-fusion-tool by aqiu384 (public domain): https://github.com/aqiu384/megaten-fusion-tool */
function FusionBook({ arcana, chart, personas, special, extra = {} }) {
  const at = Object.fromEntries(arcana.map((a, i) => [a, i]));
  const names = Object.keys(personas);
  const results = Object.fromEntries(arcana.map(a => [a, names.filter(n => personas[n].a === a && !special[n]).sort((x, y) => personas[x].lv - personas[y].lv)]));
  let locked = () => false;
  const couples = Object.entries(special).filter(([, parts]) => parts.length === 2);
  const cell = (row, col) => { const v = chart[row][col]; return v < 0 ? null : arcana[v]; };
  const pairArcana = (x, y) => x === y ? x : cell(Math.min(at[x], at[y]), Math.max(at[x], at[y]));
  const trioArcana = (x, y) => cell(Math.max(at[x], at[y]), Math.min(at[x], at[y]));

  function pair(x, y) {
    if (x === y) return null;
    const couple = couples.find(([, p]) => p.includes(x) && p.includes(y));
    if (couple) return couple[0];
    const a = personas[x], b = personas[y], arc = pairArcana(a.a, b.a);
    if (!arc) return null;
    const list = results[arc].filter(n => !locked(n)), sum = a.lv + b.lv;
    if (a.a === b.a) return list.filter(n => n !== x && n !== y && 2 * personas[n].lv <= sum + 2).at(-1) || null;
    let i = list.findIndex(n => 2 * personas[n].lv >= sum + 1);
    if (i < 0) i = list.length - 1;
    while (list[i] === x || list[i] === y) i++;
    return list[i] || null;
  }

  /* The Persona with the highest level at that moment is the last card of the spread. Without one given, starting levels decide. */
  function trio(x, y, z, top) {
    if (x === y || y === z || x === z) return null;
    const fixed = Object.entries(special).find(([, p]) => p.length === 3 && [x, y, z].every(n => p.includes(n)));
    if (fixed) return fixed[0];
    const all = [x, y, z].sort((m, n) => (n === top) - (m === top) || personas[n].lv - personas[m].lv || at[personas[m].a] - at[personas[n].a]);
    const [first, second, third] = all.map(n => personas[n].a), middle = pairArcana(second, third);
    const arc = middle && trioArcana(first, middle);
    if (!arc) return null;
    const need = all.reduce((s, n) => s + personas[n].lv, 0) / 3 + 4.25, list = results[arc].filter(n => !locked(n) && !all.includes(n));
    return list.find(n => personas[n].lv >= need) || list.at(-1) || null;
  }

  function pairsFor(target, pool = names) {
    const out = [];
    if (special[target] && special[target].length !== 2) return out;
    for (let i = 0; i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) if (pair(pool[i], pool[j]) === target) out.push([pool[i], pool[j]]);
    return out;
  }

  function triosFor(target, pool = names) {
    const out = [];
    if (special[target]) return out;
    for (let i = 0; i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) for (let k = j + 1; k < pool.length; k++) if (trio(pool[i], pool[j], pool[k]) === target) out.push([pool[i], pool[j], pool[k]]);
    return out;
  }

  return { arcana, personas, special, extra, names, lock(f) { locked = f; }, pair, trio, pairsFor, triosFor };
}
if (typeof module !== 'undefined') module.exports = FusionBook;
