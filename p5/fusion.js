'use strict';
/* Persona 5 fusion rules, based on megaten-fusion-tool by aqiu384 (public domain): https://github.com/aqiu384/megaten-fusion-tool */
const skillIcon = i => i < 0 ? '' : `<i class="sk" style="--i:${i}"></i>`;
const elementIcon = x => skillIcon(['Phys', 'Gun', 'Fire', 'Ice', 'Wind', 'Elec', 'Bless', 'Curse', 'Nuclear', 'Psy', 'Almighty'].indexOf(x));
function FusionBook({ arcana, chart, personas, special, elem, kind, traits }) {
  const at = Object.fromEntries(arcana.map((a, i) => [a, i]));
  const names = Object.keys(personas);
  const races = [...new Set([...arcana, ...names.map(n => personas[n].a)])];
  const results = Object.fromEntries(races.map(a => [a, names.filter(n => personas[n].a === a && !special[n] && !elem[n]).sort((x, y) => personas[x].lv - personas[y].lv)]));
  const couples = Object.entries(special).filter(([, parts]) => parts.length === 2);
  let locked = () => false;

  /* A Treasure Demon moves a Persona up or down inside its own Arcana. */
  function shift(gem, n) {
    const { a, lv } = personas[n], by = elem[gem][a] || 0, list = results[a].filter(x => !locked(x));
    if (!by) return null;
    return by > 0 ? list.filter(x => personas[x].lv > lv)[by - 1] || null : list.filter(x => personas[x].lv < lv).at(by) || null;
  }

  function pair(x, y) {
    if (x === y) return null;
    const couple = couples.find(([, p]) => p.includes(x) && p.includes(y));
    if (couple) return couple[0];
    if (!elem[x] !== !elem[y]) return elem[x] ? shift(x, y) : shift(y, x);
    const a = personas[x], b = personas[y], v = (chart[at[a.a]] || [])[at[b.a]] ?? -1, arc = a.a === b.a ? a.a : v < 0 ? null : arcana[v];
    if (!arc) return null;
    const list = results[arc].filter(n => !locked(n) && n !== x && n !== y), sum = a.lv + b.lv;
    if (a.a === b.a) return list.filter(n => 2 * personas[n].lv <= sum + 2).at(-1) || null;
    return list.find(n => 2 * personas[n].lv >= sum + 1) || list.at(-1) || null;
  }

  function pairsFor(target, pool = names) {
    const out = [];
    if (elem[target] || special[target] && special[target].length !== 2) return out;
    for (let i = 0; i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) if (pair(pool[i], pool[j]) === target) out.push([pool[i], pool[j]]);
    return out;
  }
  return { arcana, races, traits, dlc: names.some(n => personas[n].dlc), personas, special, extra: {}, names, lock(f) { locked = f; }, pair, pairsFor, spread: n => n > 2 ? 'Group Guillotine' : 'Special Guillotine', caught: n => !!elem[n], icon: elementIcon, skill: x => skillIcon(kind[x]) };
}
if (typeof module !== 'undefined') module.exports = FusionBook;
