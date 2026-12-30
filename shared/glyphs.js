'use strict';
/* One icon set for every schedule. Each entry is drawn on a 24 by 24 grid and takes the text colour. */
const GLYPHS = (() => {
  const L = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  const F = d => `<path d="${d}" fill="currentColor" fill-rule="evenodd"/>`;
  const C = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
  const O = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="currentColor" stroke-width="2.2"/>`;
  const rays = (n, a, b, off = 0) => L(Array.from({ length: n }, (_, i) => { const t = (i / n + off) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); return `M${(12 + a * c).toFixed(1)} ${(12 + a * s).toFixed(1)}L${(12 + b * c).toFixed(1)} ${(12 + b * s).toFixed(1)}`; }).join(''));
  const star = (n, a, b, x = 12, y = 12) => F('M' + Array.from({ length: n * 2 }, (_, i) => { const t = i / n * Math.PI - Math.PI / 2, r = i % 2 ? b : a; return `${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}`; }).join('L') + 'Z');
  return {
    Slash: F('M3 21C4 11 11 4 21 3 18 7 17 9 13 13 9 17 7 18 3 21Z'),
    Strike: star(8, 11, 5.5),
    Pierce: F('M21 3 18.5 12 15.6 9.9 5 21 3 19 14.1 8.4 12 5.5Z'),
    Phys: F('M3 21C4 11 11 4 21 3 18 7 17 9 13 13 9 17 7 18 3 21Z') + F('M13 21 21 13 21 21Z'),
    Fire: F('M12 2C13 7 19 9 19 15.2A7 7 0 0 1 12 22 7 7 0 0 1 5 15.2C5 12 7 10.6 7.6 8 9 9 9.6 10 9.8 11.4 11.4 9 12.4 6 12 2ZM12 20A3 3 0 0 0 15 17C15 15 13 14.4 12.4 12.4 11 14 9 15 9 17A3 3 0 0 0 12 20Z'),
    Ice: rays(6, 0, 10, 1 / 12) + L('M9.6 4.2 12 6.4 14.4 4.2M9.6 19.8 12 17.6 14.4 19.8'),
    Elec: F('M14.5 1.5 4.5 13.6H10.6L8.4 22.5 19.5 9.4H13Z'),
    Wind: L('M3 8.5H14.5A3 3 0 1 0 11.7 4.6M3 12.5H18.5A3 3 0 1 1 15.7 16.4M3 16.5H10A2.6 2.6 0 1 1 7.7 20'),
    Light: C(12, 12, 4) + rays(8, 7, 10.5),
    Dark: F('M12 2A8.5 8.5 0 0 1 20.5 10.5C20.5 14 18.6 15.6 17.5 17V21H14V18.5H10V21H6.5V17C5.4 15.6 3.5 14 3.5 10.5A8.5 8.5 0 0 1 12 2ZM8.7 9A2.1 2.1 0 1 0 8.7 13.2 2.1 2.1 0 0 0 8.7 9ZM15.3 9A2.1 2.1 0 1 0 15.3 13.2 2.1 2.1 0 0 0 15.3 9Z'),
    Almighty: O(12, 12, 9.5) + star(4, 8, 2.4),
    Fool: L('M5 21 16 8M4 12.5 8 17') + F('M14 2A5.4 5.4 0 0 1 21 9L17 11 12 6Z'),
    Magician: L('M12 13V22M4 6C4 3 9 3 12 6 15 9 20 9 20 6 20 3 15 3 12 6 9 9 4 9 4 6Z'),
    Priestess: L('M12 4V20M12 6C9 4 6 4 3 5V18C6 17 9 17 12 19 15 17 18 17 21 18V5C18 4 15 4 12 6Z'),
    Empress: F('M2.5 7 8 11 12 3.5 16 11 21.5 7 19.5 17H4.5Z') + F('M4.5 18.8H19.5V21H4.5Z'),
    Emperor: F('M4 20V8L8 5V9L12 3 16 9V5L20 8V20Z'),
    Hierophant: O(7, 7, 4) + L('M10 10 20 20M17 17 19.5 14.5M13.5 13.5 16 11'),
    Lovers: F('M12 21C4 15 2.5 11.5 2.5 8.4A4.9 4.9 0 0 1 12 6.6 4.9 4.9 0 0 1 21.5 8.4C21.5 11.5 20 15 12 21Z'),
    Chariot: O(12, 12, 9.5) + C(12, 12, 2.6) + rays(6, 3, 9),
    Justice: L('M12 3V20M7 21H17M4 7H20M4 7 1.8 14H6.2ZM20 7 17.8 14H22.2Z'),
    Hermit: L('M9 6A3 3 0 0 1 15 6M7 8H17L18.5 19H5.5ZM8 22H16') + C(12, 14, 2.5),
    Fortune: O(12, 12, 6) + rays(8, 0, 10.5),
    Strength: F('M4 11V8.6A2 2 0 0 1 8 8V6.6A2 2 0 0 1 12 6.4 2 2 0 0 1 16 7V8A2 2 0 0 1 20 8.6V14A7 7 0 0 1 13 21H11A7 7 0 0 1 4 14Z'),
    'Hanged Man': L('M4 3H20M12 3V9M12 9 7 14H12') + C(12, 18.5, 3.2),
    Death: L('M7 22 16 5') + F('M17.5 2.5C10 1.5 5 4.5 2.5 10 7 7.5 11.5 7 15.5 8.4Z'),
    Temperance: F('M2.5 4H11.5C11.5 8.6 9.6 10.4 8 11V13H10V15H4V13H6V11C4.4 10.4 2.5 8.6 2.5 4ZM12.5 10H21.5C21.5 14.6 19.6 16.4 18 17V19.5H20V21.5H14V19.5H16V17C14.4 16.4 12.5 14.6 12.5 10Z'),
    Devil: F('M3 2C5 4 7 5 9 5.4A8 8 0 0 1 15 5.4C17 5 19 4 21 2 21.6 6 20.6 8.6 19.4 10.2 21 16 17 22 12 22 7 22 3 16 4.6 10.2 3.4 8.6 2.4 6 3 2ZM7 12 10.6 14.4C9.4 16 7.6 15.4 7 12ZM17 12 13.4 14.4C14.6 16 16.4 15.4 17 12Z'),
    Tower: F('M6 22 7.4 9H5V3H8V5H10.5V3H13.5V5H16V3H19V9H16.6L18 22H13.6V17H10.4V22Z'),
    Star: star(5, 11, 4.6),
    Moon: F('M15 2A10.2 10.2 0 1 0 22 16 8.6 8.6 0 0 1 15 2Z'),
    Sun: C(12, 12, 5) + rays(12, 7.6, 10.8),
    Judgement: F('M2 9.5 6 9 19 3V20L6 14 2 13.5ZM6.6 15.4 10.6 17.2 11 22H7.8ZM20.6 8.4A4 4 0 0 1 20.6 14.6Z'),
    Aeon: L('M5 3H19M5 21H19M7 3C7 9 17 15 17 21M17 3C17 9 7 15 7 21'),
    clear: C(12, 12, 5) + rays(8, 7.4, 10.4),
    cloudy: F('M6.5 19A4.8 4.8 0 0 1 6 9.5 6.4 6.4 0 0 1 18.2 10.4 4.4 4.4 0 0 1 17.6 19Z'),
    rain: L('M12 3V4.5M4 13A8 8 0 0 1 20 13C18 11.6 16 11.6 14.6 13 13 11.6 11 11.6 9.4 13 8 11.6 6 11.6 4 13ZM12 13V19.5A2 2 0 0 0 16 19.5'),
    fog: L('M3 7H15M18.5 7H21M3 12H5.5M9 12H21M3 17H13M16.5 17H21'),
    tv: L('M8 2.5 12 6.5 16 2.5M3 6.5H21V19H3ZM7 21.5H8M16 21.5H17') + F('M6 9.5H15V16H6Z'),
    dungeon: F('M12 2 22 9V22H15.5V15A3.5 3.5 0 0 0 8.5 15V22H2V9Z'),
    exam: L('M4 20 5 15.5 16 4.5 19.5 8 8.5 19Z'),
    school: L('M4 6A3 3 0 0 1 7 4H20V20H7A3 3 0 0 0 4 21ZM4 21V6'),
    book: L('M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20 15 18 18 18 21 19V5C18 4 15 4 12 6ZM12 6V20'),
    fish: F('M2.5 6.5 7.5 10C10 7 13 6 16 7 19 8 21 10 22 12 21 14 19 16 16 17 13 18 10 17 7.5 14L2.5 17.5 4.5 12ZM17 10A1.3 1.3 0 1 0 17 12.6 1.3 1.3 0 0 0 17 10Z'),
    cook: L('M3 11H21M5 11C5 18 8 20 12 20 16 20 19 18 19 11M9 7.5C8 6 10 5 9 3.5M14 7.5C13 6 15 5 14 3.5'),
    job: L('M3 8H21V19H3ZM9 8V5H15V8M3 13H21'),
    food: L('M6 3V9A2.5 2.5 0 0 0 11 9V3M8.5 11.5V21M17 13V21M17 3C14.6 5 14 8 14 13H17Z'),
    fridge: L('M6 2.5H18V21.5H6ZM6 10H18M9 5.5V7.5M9 13V16'),
    model: L('M12 2.5 20.5 7V17L12 21.5 3.5 17V7ZM3.5 7 12 11.5 20.5 7M12 11.5V21.5'),
    phone: L('M7 2.5H17V21.5H7ZM10.5 18.5H13.5M7 15.5H17'),
    shrine: L('M2.5 5C8 7 16 7 21.5 5M5 10H19M7.5 6.5V21M16.5 6.5V21'),
    quest: L('M5 21V3.5M5 4.5H19L15.5 9 19 13.5H5'),
    study: L('M4 20 5 15.5 16 4.5 19.5 8 8.5 19ZM12 20.5H20.5'),
    Courage: F('M12 2 20.5 5V12C20.5 17 17 20.4 12 22 7 20.4 3.5 17 3.5 12V5Z'),
    Diligence: O(12, 13.5, 8) + L('M12 9V13.5L15 15.5M9.5 2.5H14.5'),
    Understanding: F('M12 21C4 15 2.5 11.5 2.5 8.4A4.9 4.9 0 0 1 12 6.6 4.9 4.9 0 0 1 21.5 8.4C21.5 11.5 20 15 12 21Z'),
    Expression: F('M3 4H21V16H12L6.5 21V16H3Z'),
    Knowledge: L('M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20 15 18 18 18 21 19V5C18 4 15 4 12 6ZM12 6V20')
  };
})();
GLYPHS.Hanged = GLYPHS['Hanged Man'];
const glyph = (name, cls = '') => GLYPHS[name] ? `<svg class="gl ${cls}" viewBox="0 0 24 24" aria-hidden="true">${GLYPHS[name]}</svg>` : '';
if (typeof module !== 'undefined') module.exports = { GLYPHS, glyph };
