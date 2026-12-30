'use strict';
const shadowList = ({ list, tabs, input, hits, floor = 'Floor', first, may = () => true }) => {
  const groups = [...new Set(list.map(s => s.g))];
  let on = first || groups[0];
  const safe = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const card = s => `<li><b>${safe(s.n)}</b><small>Level ${s.lv}. ${!s.f ? '' : /^\D*\d/.test(s.f) && !/area/i.test(s.f) ? `${floor}${/ |,/.test(s.f) ? 's' : ''} ${s.f}.` : `${s.f}.`}${s.c ? ` ${s.c}.` : ''}</small>${s.w.length ? hits('Weak To', s.w, 'weak') : ''}${s.x.length ? hits('Avoid', s.x, 'bad') : ''}${s.w.length || s.x.length ? '' : '<p>Nothing works better or worse.</p>'}</li>`;
  function draw() {
    const q = input.value.trim().toLowerCase(), near = groups.filter(may);
    if (!near.includes(on) && near.length) on = near[0];
    tabs.innerHTML = near.map(g => `<button data-place="${g}" aria-pressed="${!q && g === on}">${g}</button>`).join('');
    const found = list.filter(s => near.includes(s.g) && (q ? s.n.toLowerCase().includes(q) : s.g === on));
    const by = [...new Set(found.map(s => s.g))];
    document.getElementById('shlist').innerHTML = by.map(g => `${q ? `<h3>${g}</h3>` : ''}<ul class="shades">${found.filter(s => s.g === g).map(card).join('')}</ul>`).join('') || '<p class="none">No Shadows match.</p>';
  }
  input.addEventListener('input', draw);
  tabs.addEventListener('click', e => { const b = e.target.closest('[data-place]'); if (b) { on = b.dataset.place; input.value = ''; draw(); tabs.querySelector('[aria-pressed=true]').focus(); } });
  return { draw, pick: g => { on = g; input.value = ''; }, has: g => groups.includes(g) };
};
