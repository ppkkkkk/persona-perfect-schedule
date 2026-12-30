'use strict';
const JOBS = [
  ['Envelopes', 'At home, any evening', 'Diligence', [1000, 1500, 2000, 3000, 5000], 'Diligence'],
  ['Translations', 'At home, any evening. Needs Knowledge rank 2', 'Expression', [0, 2000, 3000, 4000, 5000], 'Expression'],
  ['Paper Cranes', 'At home, any evening', 'Understanding', null, ''],
  ['Day Care', 'Bus stop after school, Monday, Friday and Saturday', 'Understanding', [4000, 5000, 6000, 8000, 10000], 'Understanding'],
  ['Hospital', 'Wednesday, Thursday and Friday evening. Needs Diligence rank 3', 'Courage', [4000, 5000, 5000, 6500, 8000], 'Diligence'],
  ['Tutor', 'Tuesday, Thursday and Saturday evening. Needs Understanding rank 5', 'Expression', [10000], '']];
const FISH = [
  ['May', 'Titanium Club', '2 Inaba Trout'], ['May', 'Chest Key', '1 Genji Ayu'],
  ['June', 'Duchess', '3 Inaba Trout'], ['June', 'Land Badge', '1 Huge Fish'], ['June', 'Chest Key', '1 Amber Seema'],
  ['July', 'Bath Lid', '1 Huge Fish'], ['July', 'Blessed Hands', '4 Amber Seema'], ['July', 'Chest Key', '2 Red Goldfish'],
  ['August', 'Cute Assassin', '6 Red Goldfish'], ['August', 'Red Battlesuit', '2 Huge Fish'], ['August', 'Chest Key', '2 Genji Ayu'],
  ['September', 'Steel Slippers', '8 Amber Seema'], ['September', 'Haikara Shirt', '1 Guardian'], ['September', 'Chest Key', '2 Red Goldfish'],
  ['October', 'Titanium Wrench', '4 Huge Fish'], ['October', 'Eagle Eye', '3 Huge Fish'], ['October', 'Chest Key', '1 Inaba Trout'],
  ['November', 'Red-Leaf Gusoku', '10 Genji Ayu'], ['November', 'Bead Chain', '6 Red Goldfish'],
  ['December', 'Musashi Shinai', '2 Guardians'], ['December', 'Uzume Robe', '3 Huge Fish'], ['December', 'Chest Key', '2 Genji Ayu']];
const GAME = {
  id: 'p4', digits: 3, ra: 3030,
  MONTHS: [['04', 'April'], ['05', 'May'], ['06', 'June'], ['07', 'July'], ['08', 'August'], ['09', 'September'], ['10', 'October'], ['11', 'November'], ['12', 'December'], ['03', 'March']],
  FREE: { 429: 1, 503: 1, 504: 1, 505: 1, 718: 1, 919: 1, 923: 1, 1010: 1, 1031: 1, 1103: 1, 1123: 1, 1205: 1, 320: 1 },
  breaks: [['0727', '0831']],
  ARCANA: ['Fool', 'Magician', 'Priestess', 'Empress', 'Emperor', 'Hierophant', 'Lovers', 'Chariot', 'Justice', 'Hermit', 'Fortune', 'Strength', 'Hanged Man', 'Death', 'Temperance', 'Devil', 'Tower', 'Star', 'Moon', 'Sun', 'Judgement'],
  GROUPS: [['miss', 'Missable'], ['story', 'Story'], ['link', 'Social Links'], ['stat', 'Stats'], ['weapon', 'Weapons'], ['quest', 'Quests'], ['town', 'Town'], ['comp', 'Personas'], ['plus', 'New Game+']],
  TERMS: [['May Midterms', '05', '0519', 'Knowledge rank 3 puts you in the top ten.'], ['July Finals', '07', '0725', 'Knowledge rank 4 for first place.'], ['October Midterms', '10', '1024', 'Knowledge rank 5 for first place.'], ['December Finals', '1', '1208', 'Knowledge rank 5 for first place.']],
  town({ nice, yen, near, ended, blind, tv, month, MONTHS, esc }) {
    const $ = id => document.getElementById(id), shop = (n, k, p) => [n, `Yomenaido, from <button data-go="${k}">${nice(k)}</button>, ${yen(p)}`];
    const BOOKS = [
      [...shop('The Great Man', '0420', 1200), 'Courage'], [...shop('Forever Macho', '0601', 1200), 'Courage'], [...shop('Man of History', '0715', 1200), 'Courage'], [...shop('Man-God', '0826', 1200), 'Courage'], [...shop('Farewell to Man', '1009', 1200), 'Courage'],
      [...shop('Off Today', '0507', 1500), 'Understanding'], [...shop('Short on Cash', '0628', 1500), 'Understanding'], [...shop('Changing Careers', '0804', 1500), 'Understanding'], [...shop('Sensei’s Friend', '0920', 1500), 'Understanding'], [...shop('The Final Lesson', '1101', 1500), 'Understanding'],
      ['The Gentle Way', 'Quest #008', 'Knowledge and Expression'], ['The Punk’s Way', 'Quest #014', 'Knowledge and Expression'], ['The O-Cha Way', 'Kou, on August 10', 'Knowledge and Expression'], ['The Divine Way', 'The festival on August 21', 'Knowledge and Expression'], ['The Ramen Way', 'The owner of Aiya, after a few meals', 'Knowledge and Expression'],
      ['Witch Detective', 'Kou, on May 29', 'Understanding and Diligence'], ['Guide to Pests', 'Quest #022', 'Knowledge and Courage'], ['Fun with Numbers', 'Kou, on July 17', 'Understanding and Diligence'], ['Riddlemania', 'Quest #027', 'Understanding and Diligence'], ['Who Am I?', 'Quest #034', 'Knowledge and Diligence']];
    $('jobs').tBodies[0].innerHTML = JOBS.map(([n, w, r, p, by]) => `<tr><td>${n}</td><td>${w}</td><td>${r}</td><td>${p ? `${p.map(v => v ? yen(v) : 'None').join(', ')}${by ? `<small>By ${by}</small>` : ''}` : 'None'}</td></tr>`).join('');
    $('fish').tBodies[0].innerHTML = FISH.filter(([m]) => !blind || MONTHS.findIndex(x => x[1] === m) <= month || ended()).map(([m, t, f], i) => `<tr class="${FISH[i - 1]?.[0] === m ? '' : 'top'}"><td>${FISH[i - 1]?.[0] === m ? '' : m}</td><td>${t}</td><td>${f}</td></tr>`).join('');
    $('books').tBodies[0].innerHTML = BOOKS.map(([n, w, r]) => `<tr><td>${n}</td><td>${w}</td><td>${r}</td></tr>`).join('');
    $('tv').tBodies[0].innerHTML = tv.filter(t => near(t[0])).map(([k, t, p, buy]) => `<tr class="${buy ? 'buy' : ''}"><td><button data-go="${k}">${nice(k)}</button></td><td>${esc(t)}</td><td>${yen(p)}</td></tr>`).join('');
  }
};
