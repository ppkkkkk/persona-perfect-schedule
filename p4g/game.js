'use strict';
const GAME = {
  id: 'p4g', listings: true, digits: 2, cast: '../p4/cast/', cold: true, free4all: ['Death'],
  steam: 'https://shared.akamai.steamstatic.com/community_assets/images/apps/1113000/',
  MONTHS: [['04', 'April'], ['05', 'May'], ['06', 'June'], ['07', 'July'], ['08', 'August'], ['09', 'September'], ['10', 'October'], ['11', 'November'], ['12', 'December'], ['01', 'January'], ['02', 'February'], ['03', 'March']],
  FREE: { 429: 1, 503: 1, 504: 1, 505: 1, 718: 1, 919: 1, 923: 1, 1010: 1, 1031: 1, 1103: 1, 1123: 1, 1205: 1, 1223: 1, 211: 1, 320: 1, 321: 1 },
  breaks: [['0727', '0831'], ['1229', '0109']],
  ARCANA: ['Fool', 'Magician', 'Priestess', 'Empress', 'Emperor', 'Hierophant', 'Lovers', 'Chariot', 'Justice', 'Hermit', 'Fortune', 'Strength', 'Hanged Man', 'Death', 'Temperance', 'Devil', 'Tower', 'Star', 'Moon', 'Sun', 'Judgement', 'Jester', 'Aeon'],
  GROUPS: [['miss', 'Missable'], ['story', 'Story'], ['link', 'Social Links'], ['town', 'Town'], ['battle', 'Battle'], ['comp', 'Personas'], ['plus', 'New Game+']],
  TERMS: [['May Midterms', '05', '0519', 'Knowledge rank 3 puts you in the top ten. First place would need rank 4.'], ['July Finals', '07', '0725', 'Knowledge rank 4 for first place.'], ['October Midterms', '10', '1024', 'Knowledge rank 5 for first place.'], ['December Finals', '1', '1208', 'Knowledge rank 5 for first place.'], ['February Finals', '02', '0214', 'Knowledge rank 5 for first place.']],
  idle: /^(Buy|Take the|Sell|Give the|Bring the|Talk to|Trade the|Catch bugs|Ask the|Show the|Have |Plant |Send |The |Watch Tanaka|Ms\. Sofue|Daidara|Play the|Drink the|Try to fish|Tell |Dig where|Get |Go to |Accept Yosuke’s inv.*Halloween)/,
  town({ nice, yen, near, ended, blind, tv, month, MONTHS, esc }) {
    const day = k => `<button data-go="${k}">${nice(k)}</button>`, shop = (k, p) => `Yomenaido, from ${day(k)}, ${yen(p)}`;
    const row = c => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`, soon = l => l.filter(x => near(x[0]));
    const fill = (id, rows) => { document.getElementById(id).tBodies[0].innerHTML = rows.join(''); };
    fill('jobs', [
      ['Envelopes', 'At home, any evening', 'Nothing', 'Diligence'],
      ['Translations', 'At home, any evening', 'Knowledge rank 2', 'Expression'],
      ['Paper Cranes', 'At home, any evening', 'Diligence rank 2', 'Understanding'],
      ['Shiroku Pub', 'South shopping district, evening', 'Understanding rank 2', 'Diligence, and Expression for the right order'],
      ['Day Care', 'Bus after school, Monday, Friday and Saturday', 'Nothing', 'Understanding'],
      ['Hospital', 'Bus on Wednesday, Thursday and Friday evening', 'Diligence rank 3', 'Courage'],
      ['Tutoring', 'Bus on Tuesday, Thursday and Saturday evening', 'Understanding rank 5', 'Expression']].map(row));
    fill('aiya', [
      ['Mabo Tofu', 'Monday and Tuesday', 'Courage'], ['Chow Mein', 'Wednesday and Thursday', 'Diligence'], ['Steak Bowl', 'Friday, Saturday and Sunday', 'Understanding'],
      ['Mega Beef Bowl', 'Rainy days, ¥3,000', 'Up to four stats at random, never Expression']].map(row));
    fill('fish', [
      ['Red Goldfish', 'Bread Crumbs', 'Riverbank', 'Kingyo Stone'], ['Genji Ayu', 'Bread Crumbs', 'Riverbank', 'Gyosen Stone'], ['Amber Seema', 'Tatsuhime Ladybug', 'Riverbank', 'Yazu Stone'],
      ['Inaba Trout', 'Yaso Locust', 'Riverbank', 'Masuda Stone'], ['Huge Fish', 'Meiou Cricket', 'Riverbank', 'Taisui Stone'], ['Guardian', 'Inaba Jewel Beetle', 'Riverbank', 'Mondo Stone'],
      ['Hachiro Octopus', 'Daimyo Grasshopper', 'Shichiri Beach', 'Takou Stone'], ['Meguro Tuna', 'Heike Stag Beetle', 'Shichiri Beach', 'Meguro Stone'], ['Sea Guardian', 'Genji Beetle', 'Shichiri Beach', 'Kaiou Stone']].map(row));
    fill('books', soon([
      ['0420', 'Expert Study Methods', shop('0420', 2800), 'Better studying', 3], ['0420', 'The Lovely Man', shop('0420', 1200), 'Courage', 2], ['0420', 'Beginner Fishing', shop('0420', 1600), 'One more try when fishing', 3],
      ['0506', 'Off Today', shop('0506', 1500), 'Understanding', 2], ['0506', 'Office Work Manual', shop('0506', 2800), 'Better envelopes', 3],
      ['0520', 'English Made Easy', shop('0520', 3200), 'Better translations', 3], ['0520', 'Easy Origami', shop('0520', 3000), 'Better paper cranes', 3],
      ['0523', 'The Gentle Way', 'Quest #18', 'Knowledge and Expression', 4], ['0529', 'Witch Detective', `Kou’s call on ${day('0529')}`, 'Understanding and Diligence', 4],
      ['0611', 'The Punk’s Way', 'Quest #20', 'Knowledge and Expression', 4], ['0611', 'Forever Macho', shop('0611', 1200), 'Courage', 2], ['0611', '100 Ghost Stories', shop('0611', 3400), 'Better hospital work', 3], ['0611', 'Catching Bugs', shop('0611', 1800), 'More bugs', 3],
      ['0628', 'Short on Cash', shop('0628', 1500), 'Understanding', 2], ['0628', 'Expert Fishing', shop('0628', 4800), 'Faster reeling', 3], ['0704', 'Guide to Pests', 'Quest #34', 'Knowledge and Courage', 4],
      ['0715', 'Man of History', shop('0715', 1200), 'Courage', 2], ['0715', 'Home Gardening', shop('0715', 3600), 'Harvest a day sooner', 3], ['0717', 'Poly-land', `Kou’s call on ${day('0715')}`, 'Diligence and Knowledge', 4],
      ['0804', 'Changing Careers', shop('0804', 1500), 'Understanding', 2], ['0804', 'Hyperspeed Reading', shop('0804', 9800), 'Two chapters at a time', 3], ['0809', 'Picross Rules!', 'Quest #40', 'Understanding and Diligence', 4],
      ['0810', 'The O-Cha Way', `Kou’s call on ${day('0810')}`, 'Knowledge and Expression', 4], ['0821', 'The Divine Way', `A date at the festival on ${day('0821')}`, 'Knowledge and Expression', 4],
      ['0824', 'Man-God', shop('0824', 1200), 'Courage', 2], ['0824', 'Food Fight!', shop('0824', 4200), 'Better meals at Aiya', 3], ['0920', 'Sensei’s Friend', shop('0920', 1500), 'Understanding', 2], ['0927', 'Who Am I?', 'Quest #45', 'Knowledge and Diligence', 4],
      ['1012', 'Farewell to Man', shop('1012', 1200), 'Courage', 2], ['1101', 'The Final Lesson', shop('1101', 1500), 'Understanding', 2], ['1101', 'World-Class Bugs', shop('1101', 4800), 'Even more bugs', 3], ['1111', 'The Ramen Way', 'Eight meals at Aiya', 'Knowledge and Expression', 4]]).map(([, n, w, r, c]) => row([n, w, c, r])));
    fill('lunch', soon([
      ['0425', 'Ginger Pork', 'Score it with a knife', 'Chie, Daisuke, Yosuke'], ['0512', 'Meat Stew', 'Simmer with a drop lid', 'Chie, Kou, Yosuke', 1], ['0524', 'Sweet and Sour Pork', 'Potato starch', 'Chie, Daisuke'], ['0531', 'Yakiniku', 'Use soy sauce', 'Chie, Daisuke'],
      ['0612', 'Potato Salad', 'Smash while still hot', 'Ai, Ayane, Yukiko'], ['0629', 'Hamburgers', 'Cut a hole and look for juice', 'Chie, Daisuke, Naoki'], ['0706', 'Candied Sweet Potatoes', 'Deep fry them', 'Kou, Yukiko'], ['0712', 'Pudding', 'Vanilla extract', 'Ai, Ayane, Kanji'], ['0714', 'Fried Chicken', 'Potato starch', 'Chie, Kou, Yosuke, Yukiko'],
      ['0904', 'Burdock Root', 'Add soy sauce and mirin', 'Yukiko'], ['0911', 'Chakin Sushi', 'Thinned eggs', 'Ayane, Rise, Yukiko', 1], ['0921', 'Vichyssoise', 'Add lots of milk', 'Ai, Rise, Yosuke'], ['0926', 'Marinated Spinach', 'Strain it', 'Kou, Yukiko'], ['0929', 'Tonkatsu', 'Flour, egg, then panko', 'Chie, Daisuke, Kanji', 1],
      ['1002', 'Braised Pork', 'Mirin, sugar and sake', 'Chie, Daisuke, Kanji'], ['1012', 'Croquettes', 'High simmer', 'Ayane, Chie, Naoki, Rise, Yosuke'], ['1025', 'Grilled Fish', 'Strong heat but from far away', 'Kou, Yosuke, Yukiko'], ['1101', 'California Roll', 'Mix and cool simultaneously', 'Ai, Kanji, Naoto', 1],
      ['0111', 'Gyoza', 'Olive oil', 'Chie, Kou, Naoki'], ['0116', 'Mentaiko Pasta', 'Mayonnaise', 'Naoto', 1], ['0123', 'Oden', 'Keep it on low heat without boiling', 'Daisuke, Kanji, Yosuke'], ['0126', 'Cream Stew', 'Dump in all the cold milk', 'Ai, Rise'], ['0201', 'Broiled Fish', 'Wrap it tightly', 'Ayane, Yukiko']]).map(([k, n, a, w, on]) => `<tr class="${on ? 'buy' : ''}"><td>${day(k)}</td><td>${n}</td><td>${a}</td><td>${w}</td></tr>`));
    fill('film', soon([
      ['0612', 'June', 'Loan of the Rings', 'Nobody'], ['0716', 'July', 'Dumminator II', 'Yosuke'], ['0811', 'August', 'Return of the Trial of the Dragon', 'Chie'], ['0902', 'September', 'One Missed Text', 'Yukiko'], ['1012', 'October', 'Dachiko Story', 'Kanji'],
      ['1104', 'November', 'Roman Paid Holiday', 'Rise'], ['1201', 'December', 'The DVD Code', 'Naoto'], ['0110', 'January', 'Obatar', 'Nobody'], ['0201', 'February', 'Orso Rosso', 'Teddie']]).map(([, m, n, w]) => row([m, n, w])));
    fill('dolls', soon([['0611', '0726', 'Jack Frost'], ['0727', '0911', 'Pyro Jack'], ['0912', '1105', 'Neko Shogun'], ['1106', '1231', 'King Frost'], ['0101', '0205', 'Black Frost']]).map(([a, b, n]) => row([n, `${nice(a)} to ${nice(b)}`])));
    fill('seeds', soon([
      ['0522', 'Tomato', '¥500', '5', '3 that restore 20 SP to one ally'], ['0522', 'Daikon', '¥500', '5', '2 that take you out of a dungeon'], ['0605', 'Wheat', '¥1,000', '6', '2 that open a locked chest'], ['0605', 'Cabbage', '¥1,800', '5', '2 that cure almost any ailment'],
      ['0625', 'Wall Paprika', '¥2,300', '7', '4 that resist fire, ice, elec or wind for three turns'], ['0625', 'Barrier Corn', '¥2,300', '8', '2 that reflect one attack, physical or magic'],
      ['0724', 'Eggplant', '¥3,000', '9', '1 that survives instant death'], ['0814', 'Melon', '¥5,000', '10', '1 that fully restores one ally']]).map(([k, n, p, d, w]) => row([n, day(k), p, d, w])));
    fill('wear', soon([
      ['0611', 'Cleaning Uniform', 14800, 'You'], ['0619', 'Agent Set', 19400, 'Everyone'], ['0619', 'Tsukesage', 19800, 'Yukiko'], ['0822', 'Festival Jinbei', 46490, 'Everyone'], ['0918', 'Neo Featherman', 99800, 'Everyone, once the Secret Laboratory is clear'], ['1108', 'Hardboiled Look', 34500, 'You, once Heaven is clear'],
      ['0110', 'Maid Set', 200000, 'Everyone'], ['0119', 'Ceremonial Kimono', 49800, 'Yukiko'], ['0201', 'Detective Costume', 69800, 'Naoto, for four days only']]).map(([k, n, p, w]) => row([n, day(k), yen(p), w])));
    fill('tv', soon(tv).map(([k, t, p, buy]) => `<tr class="${buy ? 'buy' : ''}"><td>${day(k)}</td><td>${esc(t)}</td><td>${yen(p)}</td></tr>`));
  }
};
