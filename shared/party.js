'use strict';
/* Shows a team line such as "Junpei, Yukari and one more, with Zio" as portraits. */
const partyOf = faces => text => {
  const [team, kit] = text.split(/,? with (.+)/), cap = s => s[0].toUpperCase() + s.slice(1);
  const names = [...faces, 'Shinjiro'].filter(n => new RegExp(`\\b${n}\\b`).test(team)).sort((a, b) => team.indexOf(a) - team.indexOf(b));
  let more = names.reduce((t, n) => t.replace(n, ''), team).replace(/^(?:[,\s]|and\b|or\b)+/, '').trim();
  if (names.length && more === 'go alone') more = 'or go alone';
  return `<div class="party"><b>Bring</b>${names.map(n => `<span>${faces.includes(n) ? `<img src="ui/${n.toLowerCase()}.png" alt="" width="144" height="144">` : ''}${n}</span>`).join('')}${more ? `<em>${cap(more)}</em>` : ''}</div>${kit ? `<p><b>With:</b> ${cap(kit)}.</p>` : ''}`;
};
