/* Train map and street maps of Tokyo. */
function tokyoMaps({ stops, maps, areas, path, size }) {
  let town = '', area = 'central';
  const day = k => `<button data-go="${k}">${nice(k)}</button>`;
  function trains() {
    const t = stops.find(x => x[0] === town), next = stops.find(x => past(x[1], cur));
    $('tokyo').innerHTML = `<p class="lead">The bright districts are open on ${nice(cur)}.${next && near(next[1]) ? ` Next is ${next[0]} on ${nice(next[1])}.` : ''}</p><div class="rails"><img src="ui/tokyo.webp" alt="Train map of Tokyo" width="${size[0]}" height="${size[1]}">${stops.map(([n, k, h, x, y, w, t, cut]) => `<button data-town="${esc(n)}" class="${past(k, cur) ? '' : 'lit'}" aria-pressed="${n === town}" aria-label="${esc(n)}${past(k, cur) ? ', closed' : ''}" title="${esc(n)}" style="left:${x}%;top:${y}%;width:${w}%;height:${t}%;--x:${(x / (100 - w) * 100).toFixed(2)}%;--y:${(y / (100 - t) * 100).toFixed(2)}%;--w:${(1e4 / w).toFixed(1)}%;--h:${(1e4 / t).toFixed(1)}%${cut ? `;clip-path:polygon(${cut})` : ''}"></button>`).join('')}</div>
      <p class="ticket" aria-live="polite">${!t ? '<span>Pick a district to see when and how it opens.</span>' : near(t[1]) ? `<b>${esc(t[0])}</b><span>${esc(t[2])}</span>${day(t[1])}` : `<b>${esc(t[0])}</b><span>Not open yet.</span>`}</p>`;
  }
  function streets() {
    const list = areas.filter(a => near(a[2]));
    if (!list.some(a => a[0] === area)) area = list.length ? list[0][0] : 'yongen';
    const m = maps[area], name = areas.find(a => a[0] === area)[1];
    $('maptabs').innerHTML = list.map(([k, n]) => `<button data-area="${k}" aria-pressed="${k === area}">${n}</button>`).join('');
    $('streetmap').innerHTML = `<div class="plan2" style="--w:${m.w};--h:${m.h}"><img src="${path(area)}" alt="Map of ${name}" width="${m.w}" height="${m.h}">${m.p.map(([n, x, y], i) => `<i style="left:${x}%;top:${y}%" aria-hidden="true">${i + 1}</i>`).join('')}</div><ol>${m.p.map(([n]) => `<li>${esc(n)}</li>`).join('')}</ol>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-town],[data-area]');
    if (!b) return;
    const key = b.dataset.town ? 'town' : 'area', v = b.dataset[key];
    if (key === 'town') { town = v; trains(); } else { area = v; streets(); }
    document.querySelector(`[data-${key}="${v}"]`).focus({ preventScroll: true });
  });
  return () => { trains(); streets(); };
}
