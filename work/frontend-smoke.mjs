globalThis.localStorage = { store: {}, getItem(k){ return this.store[k] || null; }, setItem(k,v){ this.store[k] = String(v); } };
const elementStore = new Map();
const fakeElement = (id = '') => ({ id, value: '', dataset: {}, innerHTML: '', textContent: '', addEventListener(){}, setAttribute(){}, querySelectorAll(){ return []; } });
globalThis.document = { documentElement: { setAttribute(){}, toggleAttribute(){}, hasAttribute(){ return false; } }, getElementById(id){ if (!elementStore.has(id)) elementStore.set(id, fakeElement(id)); return elementStore.get(id); }, querySelectorAll(){ return []; } };
globalThis.fetch = async () => ({ ok: true, json: async () => ({"meta":{"tournament":"Men's FIFA World Cup 2026","source":"curated-fallback","dataStatus":"fallback","lastUpdated":"2026-06-27T00:00:00Z","notice":"No live API key configured","servedAt":"2026-06-27T04:21:17.520Z"},"teams":[{"group":"A","name":"Mexico","flag":"MEX","qualification":"Host nation pressure meets altitude-tested tournament experience.","style":"Set pieces and wide combinations","tidbit":"Opening-match veterans with a passionate home crowd.","playerNote":"Mexico key watch: the player who controls their first transition after winning the ball."},{"group":"A","name":"South Africa","flag":"RSA","qualification":"A high-energy side that can turn defensive recoveries into quick breaks.","style":"Compact block, fast counters","tidbit":"Their 2010 hosting legacy still shapes World Cup memories.","playerNote":"South Africa key watch: the player who controls their first transition after winning the ball."},{"group":"A","name":"Korea Republic","flag":"KOR","qualification":"Relentless running and transition speed make them uncomfortable late in games.","style":"Pressing and vertical attacks","tidbit":"They have built a reputation for dramatic group-stage finales.","playerNote":"Korea Republic key watch: the player who controls their first transition after winning the ball."},{"group":"A","name":"Czechia","flag":"CZE","qualification":"Structured, physical, and dangerous when matches become set-piece contests.","style":"Direct play and aerial strength","tidbit":"Czech teams have a long tradition of elite tournament goalkeepers.","playerNote":"Czechia key watch: the player who controls their first transition after winning the ball."},{"group":"B","name":"Canada","flag":"CAN","qualification":"Another host with pace, belief, and a crowd that can tilt momentum.","style":"Wide speed and aggressive fullbacks","tidbit":"This cycle marks Canada as a genuine football host story.","playerNote":"Canada key watch: the player who controls their first transition after winning the ball."},{"group":"B","name":"Qatar","flag":"QAT","qualification":"Tournament familiarity and patient possession can slow stronger opponents down.","style":"Controlled build-up","tidbit":"Their recent tournament experience makes them hard to dismiss.","playerNote":"Qatar key watch: the player who controls their first transition after winning the ball."},{"group":"B","name":"Switzerland","flag":"SUI","qualification":"Reliable, organized, and rarely overwhelmed by heavyweight opposition.","style":"Balanced block and midfield control","tidbit":"Switzerland are specialists at turning tight games into coin flips.","playerNote":"Switzerland key watch: the player who controls their first transition after winning the ball."},{"group":"B","name":"Bosnia and Herzegovina","flag":"BIH","qualification":"Technically gifted attackers can punish any lapse between the lines.","style":"Playmaker-led chance creation","tidbit":"Their best nights are often powered by emotional travelling support.","playerNote":"Bosnia and Herzegovina key watch: the player who controls their first transition after winning the ball."},{"group":"C","name":"Brazil","flag":"BRA","qualification":"The eternal entertainers arrive with depth, flair, and brutal attacking options.","style":"Fluid front line","tidbit":"Brazil remain the only nation to appear in every men’s World Cup.","playerNote":"Brazil key watch: the player who controls their first transition after winning the ball."},{"group":"C","name":"Morocco","flag":"MAR","qualification":"Defensive discipline and fast wide attacks make them a feared knockout-style team.","style":"Mid-block and rapid outlets","tidbit":"Their 2022 semifinal run reset expectations for African teams.","playerNote":"Morocco key watch: the player who controls their first transition after winning the ball."},{"group":"C","name":"Haiti","flag":"HAI","qualification":"A fearless underdog with direct runners and a huge diaspora story.","style":"Quick breaks","tidbit":"Haiti carry one of the tournament’s most emotional qualification narratives.","playerNote":"Haiti key watch: the player who controls their first transition after winning the ball."},{"group":"C","name":"Scotland","flag":"SCO","qualification":"Compact, combative, and backed by one of football’s loudest travelling cultures.","style":"Physical midfield pressure","tidbit":"Their fans turn neutral venues into home-feeling occasions.","playerNote":"Scotland key watch: the player who controls their first transition after winning the ball."},{"group":"D","name":"USA","flag":"USA","qualification":"Host-nation energy, athletic pressing, and a young core make them must-watch.","style":"High press and quick switches","tidbit":"The United States are chasing a statement tournament on home soil.","playerNote":"USA key watch: the player who controls their first transition after winning the ball."},{"group":"D","name":"Paraguay","flag":"PAR","qualification":"Gritty, awkward, and built to make favorites work for every clean chance.","style":"Deep block and counters","tidbit":"Paraguay have a history of dragging knockout teams into long nights.","playerNote":"Paraguay key watch: the player who controls their first transition after winning the ball."},{"group":"D","name":"Australia","flag":"AUS","qualification":"Direct, resilient, and dangerous when games become physical.","style":"Crosses and second balls","tidbit":"Australia’s tournament identity is built on refusing to fade.","playerNote":"Australia key watch: the player who controls their first transition after winning the ball."},{"group":"D","name":"Turkiye","flag":"TUR","qualification":"Volatile in the best way: technically sharp and capable of sudden scoring bursts.","style":"Central overloads","tidbit":"Their matches often carry a wild emotional swing.","playerNote":"Turkiye key watch: the player who controls their first transition after winning the ball."},{"group":"E","name":"Germany","flag":"GER","qualification":"Tournament pedigree, structured rotations, and ruthless restarts remain the brand.","style":"Positional play","tidbit":"Germany’s World Cup history is measured in eras, not moments.","playerNote":"Germany key watch: the player who controls their first transition after winning the ball."},{"group":"E","name":"Curacao","flag":"CUW","qualification":"A debut-style story with technical players and nothing to lose.","style":"Flexible defensive shape","tidbit":"Small-island representation gives their campaign rare charm.","playerNote":"Curacao key watch: the player who controls their first transition after winning the ball."},{"group":"E","name":"Cote d’Ivoire","flag":"","qualification":"Power, verticality, and box presence make them dangerous against any defense.","style":"Direct attacks","tidbit":"Their golden-generation legacy still echoes around major tournaments.","playerNote":"Cote d’Ivoire key watch: the player who controls their first transition after winning the ball."},{"group":"E","name":"Ecuador","flag":"ECU","qualification":"Young, fast, and comfortable playing brave football at tempo.","style":"Aggressive duels","tidbit":"Ecuador often look fearless against bigger reputations.","playerNote":"Ecuador key watch: the player who controls their first transition after winning the ball."},{"group":"F","name":"Netherlands","flag":"NED","qualification":"A technical side with defensive quality and a habit of deep tournament runs.","style":"Back-three control","tidbit":"The Dutch are still chasing the trophy that has repeatedly slipped away.","playerNote":"Netherlands key watch: the player who controls their first transition after winning the ball."},{"group":"F","name":"Japan","flag":"JPN","qualification":"Technically clean and tactically flexible, with upset potential every matchday.","style":"Press traps and combination play","tidbit":"Japan have become one of the world’s smartest tournament teams.","playerNote":"Japan key watch: the player who controls their first transition after winning the ball."},{"group":"F","name":"Sweden","flag":"SWE","qualification":"Disciplined lines and aerial power make them difficult to break down.","style":"Set pieces and shape","tidbit":"Sweden thrive when opponents grow impatient.","playerNote":"Sweden key watch: the player who controls their first transition after winning the ball."},{"group":"F","name":"Tunisia","flag":"TUN","qualification":"Compact, intense, and eager to turn games into uncomfortable battles.","style":"Defensive pressure","tidbit":"Tunisia’s best World Cup performances are built on collective bite.","playerNote":"Tunisia key watch: the player who controls their first transition after winning the ball."},{"group":"G","name":"Belgium","flag":"BEL","qualification":"Still loaded with creators, but now balancing experience with transition.","style":"Creative midfield play","tidbit":"Belgium’s modern era keeps searching for its defining summer.","playerNote":"Belgium key watch: the player who controls their first transition after winning the ball."},{"group":"G","name":"Egypt","flag":"EGY","qualification":"A disciplined side with elite-star gravity and dangerous counters.","style":"Compact counterattack","tidbit":"Egypt’s tournament matches can become national events.","playerNote":"Egypt key watch: the player who controls their first transition after winning the ball."},{"group":"G","name":"Iran","flag":"IRN","qualification":"Organized, physical, and capable of frustrating stronger attacking teams.","style":"Low block and direct outlets","tidbit":"Iran often make group matches tense deep into stoppage time.","playerNote":"Iran key watch: the player who controls their first transition after winning the ball."},{"group":"G","name":"New Zealand","flag":"NZL","qualification":"Resilient underdogs who lean into structure and aerial moments.","style":"Deep defending","tidbit":"New Zealand have a proud unbeaten World Cup group-stage memory from 2010.","playerNote":"New Zealand key watch: the player who controls their first transition after winning the ball."},{"group":"H","name":"Spain","flag":"ESP","qualification":"Possession dominance and young technical talent can suffocate opponents.","style":"Positional passing","tidbit":"Spain can turn patience into pressure like few teams.","playerNote":"Spain key watch: the player who controls their first transition after winning the ball."},{"group":"H","name":"Cabo Verde","flag":"CPV","qualification":"A rising story with athletic defenders and confident wide players.","style":"Transition speed","tidbit":"Their qualification story gives the tournament a fresh face.","playerNote":"Cabo Verde key watch: the player who controls their first transition after winning the ball."},{"group":"H","name":"Saudi Arabia","flag":"KSA","qualification":"Fast transitions and bold pressing can create headline upsets.","style":"Direct attacking bursts","tidbit":"Their 2022 win over Argentina is now part of World Cup folklore.","playerNote":"Saudi Arabia key watch: the player who controls their first transition after winning the ball."},{"group":"H","name":"Uruguay","flag":"URU","qualification":"Intensity, bite, and elite forwards make them dangerous in any round.","style":"Vertical pressure","tidbit":"Uruguay’s football identity is built on defiance and tournament edge.","playerNote":"Uruguay key watch: the player who controls their first transition after winning the ball."},{"group":"I","name":"France","flag":"FRA","qualification":"Depth, speed, and tournament calm make them one of the clear danger teams.","style":"Explosive transitions","tidbit":"France have turned modern World Cups into a regular podium chase.","playerNote":"France key watch: the player who controls their first transition after winning the ball."},{"group":"I","name":"Iraq","flag":"IRQ","qualification":"A proud football nation with compact defending and quick wide outlets.","style":"Low block counters","tidbit":"Their fans bring one of Asia’s most passionate atmospheres.","playerNote":"Iraq key watch: the player who controls their first transition after winning the ball."},{"group":"I","name":"Norway","flag":"NOR","qualification":"Physical power and elite finishing make every service into the box matter.","style":"Direct chance creation","tidbit":"Norway’s attack can change a game in a single phase.","playerNote":"Norway key watch: the player who controls their first transition after winning the ball."},{"group":"I","name":"Senegal","flag":"SEN","qualification":"Athletic, composed, and experienced in knockout-style pressure.","style":"Balanced 4-3-3","tidbit":"Senegal remain one of Africa’s strongest modern tournament sides.","playerNote":"Senegal key watch: the player who controls their first transition after winning the ball."},{"group":"J","name":"Argentina","flag":"ARG","qualification":"The defending champions mix emotional control with ruthless match management.","style":"Compact possession and counters","tidbit":"Every Argentina match carries legacy weight.","playerNote":"Argentina key watch: the player who controls their first transition after winning the ball."},{"group":"J","name":"Algeria","flag":"ALG","qualification":"Technically gifted and fearless when space opens between midfield lines.","style":"Wide dribbling","tidbit":"Algeria’s support gives their matches a home-away intensity.","playerNote":"Algeria key watch: the player who controls their first transition after winning the ball."},{"group":"J","name":"Austria","flag":"AUT","qualification":"Pressing structure and synchronized runs can overwhelm slow build-up teams.","style":"Coordinated high press","tidbit":"Austria are one of Europe’s most tactically drilled teams.","playerNote":"Austria key watch: the player who controls their first transition after winning the ball."},{"group":"J","name":"Jordan","flag":"JOR","qualification":"A composed underdog with quick attackers and a growing tournament reputation.","style":"Counterattacks","tidbit":"Jordan’s recent continental rise makes them a dangerous outsider.","playerNote":"Jordan key watch: the player who controls their first transition after winning the ball."},{"group":"K","name":"Portugal","flag":"POR","qualification":"Star quality, depth, and technical control make them a title-range side.","style":"Attacking rotations","tidbit":"Portugal can win games without ever looking hurried.","playerNote":"Portugal key watch: the player who controls their first transition after winning the ball."},{"group":"K","name":"DR Congo","flag":"COD","qualification":"Physical, direct, and dangerous when games open into transitions.","style":"Power counters","tidbit":"Their return to the biggest stage is a major African football story.","playerNote":"DR Congo key watch: the player who controls their first transition after winning the ball."},{"group":"K","name":"Uzbekistan","flag":"UZB","qualification":"Organized, improving, and built around disciplined collective movement.","style":"Compact midfield","tidbit":"A breakthrough campaign would be historic for Uzbek football.","playerNote":"Uzbekistan key watch: the player who controls their first transition after winning the ball."},{"group":"K","name":"Colombia","flag":"COL","qualification":"Rhythm, flair, and set-piece quality make them a nightmare in tight matches.","style":"Creative wide play","tidbit":"Colombia’s best tournaments always feel musical and intense.","playerNote":"Colombia key watch: the player who controls their first transition after winning the ball."},{"group":"L","name":"England","flag":"ENG","qualification":"Deep attacking talent and tournament experience set high expectations.","style":"Controlled pressure","tidbit":"England’s group games are watched like national referendums.","playerNote":"England key watch: the player who controls their first transition after winning the ball."},{"group":"L","name":"Croatia","flag":"CRO","qualification":"Midfield craft and tournament nerve make them impossible to write off.","style":"Tempo control","tidbit":"Croatia have made extra-time endurance into an art form.","playerNote":"Croatia key watch: the player who controls their first transition after winning the ball."},{"group":"L","name":"Ghana","flag":"GHA","qualification":"Direct, athletic, and capable of chaotic, brilliant attacking spells.","style":"Vertical attacks","tidbit":"Ghana’s World Cup history is packed with unforgettable drama.","playerNote":"Ghana key watch: the player who controls their first transition after winning the ball."},{"group":"L","name":"Panama","flag":"PAN","qualification":"A proud underdog side that fights for every duel and every second ball.","style":"Defensive grit","tidbit":"Panama’s first World Cup goal in 2018 remains an iconic national moment.","playerNote":"Panama key watch: the player who controls their first transition after winning the ball."}],"standings":[{"group":"A","teams":[{"name":"Mexico","flag":"MEX","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"South Africa","flag":"RSA","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Korea Republic","flag":"KOR","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Czechia","flag":"CZE","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"B","teams":[{"name":"Canada","flag":"CAN","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Qatar","flag":"QAT","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Switzerland","flag":"SUI","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Bosnia and Herzegovina","flag":"BIH","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"C","teams":[{"name":"Brazil","flag":"BRA","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Morocco","flag":"MAR","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Haiti","flag":"HAI","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Scotland","flag":"SCO","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"D","teams":[{"name":"USA","flag":"USA","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Paraguay","flag":"PAR","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Australia","flag":"AUS","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Turkiye","flag":"TUR","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"E","teams":[{"name":"Germany","flag":"GER","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Curacao","flag":"CUW","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Cote d’Ivoire","flag":"","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Ecuador","flag":"ECU","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"F","teams":[{"name":"Netherlands","flag":"NED","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Japan","flag":"JPN","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Sweden","flag":"SWE","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Tunisia","flag":"TUN","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"G","teams":[{"name":"Belgium","flag":"BEL","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Egypt","flag":"EGY","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Iran","flag":"IRN","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"New Zealand","flag":"NZL","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"H","teams":[{"name":"Spain","flag":"ESP","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Cabo Verde","flag":"CPV","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Saudi Arabia","flag":"KSA","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Uruguay","flag":"URU","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"I","teams":[{"name":"France","flag":"FRA","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Iraq","flag":"IRQ","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Norway","flag":"NOR","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Senegal","flag":"SEN","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"J","teams":[{"name":"Argentina","flag":"ARG","played":3,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Algeria","flag":"ALG","played":3,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Austria","flag":"AUT","played":3,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Jordan","flag":"JOR","played":3,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"K","teams":[{"name":"Portugal","flag":"POR","played":2,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"DR Congo","flag":"COD","played":2,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Uzbekistan","flag":"UZB","played":2,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Colombia","flag":"COL","played":2,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]},{"group":"L","teams":[{"name":"England","flag":"ENG","played":2,"wins":2,"draws":0,"losses":0,"gf":5,"ga":1,"gd":4,"points":6,"form":"WW","status":"qualifying"},{"name":"Croatia","flag":"CRO","played":2,"wins":1,"draws":1,"losses":0,"gf":3,"ga":2,"gd":1,"points":4,"form":"WD","status":"qualifying"},{"name":"Ghana","flag":"GHA","played":2,"wins":1,"draws":0,"losses":1,"gf":2,"ga":3,"gd":-1,"points":3,"form":"WL","status":"third-place race"},{"name":"Panama","flag":"PAN","played":2,"wins":0,"draws":1,"losses":1,"gf":1,"ga":5,"gd":-4,"points":1,"form":"DL","status":"at risk"}]}],"fixtures":[{"id":"k5","utc":"2026-06-27T15:00:00Z","stage":"Group stage","group":"K","home":"Portugal","away":"Colombia","homeFlag":"POR","awayFlag":"COL","venue":"Hard Rock Stadium","city":"Miami","status":"upcoming","score":null,"importance":"top-of-group clash","watchLevel":5,"note":"A high-skill meeting that can decide the group winner."},{"id":"k6","utc":"2026-06-27T15:00:00Z","stage":"Group stage","group":"K","home":"DR Congo","away":"Uzbekistan","homeFlag":"COD","awayFlag":"UZB","venue":"Arrowhead Stadium","city":"Kansas City","status":"upcoming","score":null,"importance":"third-place race","watchLevel":4,"note":"Likely to shape the best-third-place picture."},{"id":"l5","utc":"2026-06-27T19:00:00Z","stage":"Group stage","group":"L","home":"England","away":"Panama","homeFlag":"ENG","awayFlag":"PAN","venue":"MetLife Stadium","city":"New York/New Jersey","status":"upcoming","score":null,"importance":"qualification watch","watchLevel":4,"note":"England can remove late tension; Panama are playing for a famous result."},{"id":"l6","utc":"2026-06-27T19:00:00Z","stage":"Group stage","group":"L","home":"Croatia","away":"Ghana","homeFlag":"CRO","awayFlag":"GHA","venue":"Lincoln Financial Field","city":"Philadelphia","status":"upcoming","score":null,"importance":"elimination risk","watchLevel":5,"note":"Midfield control meets speed and physicality in a likely decider."},{"id":"r32-1","utc":"2026-06-28T18:00:00Z","stage":"Round of 32","group":"","home":"Winner Group A","away":"Best third-place team","homeFlag":"","awayFlag":"","venue":"BMO Field","city":"Toronto","status":"upcoming","score":null,"importance":"knockout opener","watchLevel":4,"note":"The tournament changes from table math to one-match jeopardy."},{"id":"r32-2","utc":"2026-06-29T01:00:00Z","stage":"Round of 32","group":"","home":"Winner Group B","away":"Runner-up Group E","homeFlag":"","awayFlag":"","venue":"AT&T Stadium","city":"Dallas","status":"upcoming","score":null,"importance":"bracket path","watchLevel":4,"note":"A clean route to the last 16 may open for the winner."},{"id":"qf-1","utc":"2026-07-09T01:00:00Z","stage":"Quarterfinal","group":"","home":"TBD","away":"TBD","homeFlag":"","awayFlag":"","venue":"Gillette Stadium","city":"Boston","status":"upcoming","score":null,"importance":"quarterfinal","watchLevel":5,"note":"The bracket should have a heavyweight feel by this round."},{"id":"final","utc":"2026-07-19T19:00:00Z","stage":"Final","group":"","home":"TBD","away":"TBD","homeFlag":"","awayFlag":"","venue":"MetLife Stadium","city":"New York/New Jersey","status":"upcoming","score":null,"importance":"final","watchLevel":5,"note":"The first 48-team men’s World Cup reaches its last match."}],"calendar":[{"date":"2026-06-27","title":"Final group-stage matchday","type":"Group stage","detail":"Groups K and L close, with qualification and best-third-place races settling."},{"date":"2026-06-28","title":"Round of 32 begins","type":"Knockout","detail":"Single-elimination football starts."},{"date":"2026-07-04","title":"Round of 16 window","type":"Knockout","detail":"Group winners begin meeting serious bracket resistance."},{"date":"2026-07-09","title":"Quarterfinals","type":"Knockout","detail":"Four matches decide the semifinalists."},{"date":"2026-07-14","title":"Semifinals","type":"Knockout","detail":"The final four play for a place in the showpiece."},{"date":"2026-07-18","title":"Third-place match","type":"Placement","detail":"A medal match before the final."},{"date":"2026-07-19","title":"World Cup Final","type":"Final","detail":"The champion is crowned in New York/New Jersey."}],"gamesToWatch":[{"matchId":"k5","label":"Portugal vs Colombia","reason":"A group-topping game with elite attacking rhythm on both sides."},{"matchId":"l6","label":"Croatia vs Ghana","reason":"A classic style clash: control and experience against speed and verticality."},{"matchId":"l5","label":"England vs Panama","reason":"High-pressure favorite watch with a proud underdog chasing a statement."},{"matchId":"r32-1","label":"Round of 32 opener","reason":"The first knockout match always resets the tournament mood."}],"venues":[{"name":"MetLife Stadium","city":"New York/New Jersey","country":"United States","capacity":"82,500","note":"Hosts the final and several headline fixtures."},{"name":"Estadio Azteca","city":"Mexico City","country":"Mexico","capacity":"87,500","note":"One of football’s most storied World Cup venues."},{"name":"BMO Field","city":"Toronto","country":"Canada","capacity":"45,500","note":"A compact Canadian stage for high-stakes knockout football."},{"name":"AT&T Stadium","city":"Dallas","country":"United States","capacity":"80,000+","note":"A huge indoor stage built for spectacle and volume."}]}) });
globalThis.setInterval = () => 0;
const state = {
  data: null,
  activeGroup: 'A',
  filters: { date: 'all', group: 'all', team: 'all', venue: 'all', importance: 'all', favoritesOnly: false },
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  favorites: new Set(JSON.parse(localStorage.getItem('favoriteTeams') || '[]'))
};

const timezones = [
  { label: 'Local', value: Intl.DateTimeFormat().resolvedOptions().timeZone },
  { label: 'New York', value: 'America/New_York' },
  { label: 'Mexico City', value: 'America/Mexico_City' },
  { label: 'Toronto', value: 'America/Toronto' },
  { label: 'Singapore', value: 'Asia/Singapore' }
];

const el = (id) => document.getElementById(id);
const byDate = (a, b) => new Date(a.utc) - new Date(b.utc);
const unique = (items) => Array.from(new Set(items.filter(Boolean))).sort();
const star = (active) => active ? '&#9733;' : '&#9734;';

function saveFavorites() {
  localStorage.setItem('favoriteTeams', JSON.stringify(Array.from(state.favorites)));
}

function formatDate(value, options = {}) {
  return new Intl.DateTimeFormat('en', { timeZone: state.timezone, ...options }).format(new Date(value));
}

function formatMatchTime(value) {
  return formatDate(value, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(value) {
  return String(value || '').replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
}

function optionHtml(value, label, selected) {
  return '<option value="' + escapeHtml(value) + '"' + (selected === value ? ' selected' : '') + '>' + escapeHtml(label) + '</option>';
}

async function loadData() {
  try {
    const response = await fetch('/api/worldcup');
    if (!response.ok) throw new Error('API unavailable');
    state.data = await response.json();
  } catch (error) {
    const response = await fetch('/data/worldcup-fallback.json');
    state.data = await response.json();
    state.data.meta.notice = 'Static fallback loaded because the local API endpoint was unavailable.';
  }
}

function populateFilters() {
  const fixtures = state.data.fixtures;
  const dates = unique(fixtures.map((match) => formatDate(match.utc, { year: 'numeric', month: '2-digit', day: '2-digit' })));
  const groups = unique(fixtures.map((match) => match.group));
  const teams = unique(fixtures.flatMap((match) => [match.home, match.away]).filter((name) => !name.includes('TBD') && !name.includes('Winner') && !name.includes('Runner')));
  const venues = unique(fixtures.map((match) => match.venue));
  const importance = unique(fixtures.map((match) => match.importance));

  el('dateFilter').innerHTML = optionHtml('all', 'All dates', state.filters.date) + dates.map((date) => optionHtml(date, date, state.filters.date)).join('');
  el('groupFilter').innerHTML = optionHtml('all', 'All groups', state.filters.group) + groups.map((group) => optionHtml(group, 'Group ' + group, state.filters.group)).join('');
  el('teamFilter').innerHTML = optionHtml('all', 'All teams', state.filters.team) + teams.map((team) => optionHtml(team, team, state.filters.team)).join('');
  el('venueFilter').innerHTML = optionHtml('all', 'All venues', state.filters.venue) + venues.map((venue) => optionHtml(venue, venue, state.filters.venue)).join('');
  el('importanceFilter').innerHTML = optionHtml('all', 'All importance', state.filters.importance) + importance.map((tag) => optionHtml(tag, tag, state.filters.importance)).join('');
  el('timezoneSelect').innerHTML = timezones.map((tz) => optionHtml(tz.value, tz.label, state.timezone)).join('');
}

function filteredFixtures() {
  return state.data.fixtures.slice().sort(byDate).filter((match) => {
    const date = formatDate(match.utc, { year: 'numeric', month: '2-digit', day: '2-digit' });
    const involvesFavorite = state.favorites.has(match.home) || state.favorites.has(match.away);
    return (state.filters.date === 'all' || state.filters.date === date)
      && (state.filters.group === 'all' || state.filters.group === match.group)
      && (state.filters.team === 'all' || match.home === state.filters.team || match.away === state.filters.team)
      && (state.filters.venue === 'all' || match.venue === state.filters.venue)
      && (state.filters.importance === 'all' || match.importance === state.filters.importance)
      && (!state.filters.favoritesOnly || involvesFavorite);
  });
}

function favoriteButton(team) {
  return '<button class="favorite-star" data-team="' + escapeHtml(team) + '" aria-label="Favorite ' + escapeHtml(team) + '">' + star(state.favorites.has(team)) + '</button>';
}

function fixtureCard(match) {
  const score = match.score ? '<span class="score">' + escapeHtml(match.score) + '</span>' : '<span class="time">' + formatMatchTime(match.utc) + '</span>';
  return '<article class="fixture-card">'
    + '<div class="fixture-top"><span class="status ' + escapeHtml(match.status) + '">' + escapeHtml(match.status) + '</span><span>' + escapeHtml(match.stage) + (match.group ? ' · Group ' + escapeHtml(match.group) : '') + '</span></div>'
    + '<div class="teams-line">' + favoriteButton(match.home) + '<strong>' + escapeHtml(match.homeFlag + ' ' + match.home) + '</strong></div>'
    + '<div class="versus">' + score + '</div>'
    + '<div class="teams-line">' + favoriteButton(match.away) + '<strong>' + escapeHtml(match.awayFlag + ' ' + match.away) + '</strong></div>'
    + '<p class="match-note">' + escapeHtml(match.note) + '</p>'
    + '<div class="fixture-meta"><span>' + escapeHtml(match.venue) + '</span><span>' + escapeHtml(match.city) + '</span></div>'
    + '<span class="importance">' + escapeHtml(match.importance) + '</span>'
    + '</article>';
}

function bindFavoriteButtons(scope = document) {
  scope.querySelectorAll('.favorite-star').forEach((button) => {
    button.addEventListener('click', () => toggleFavorite(button.dataset.team));
  });
}

function renderFixtures() {
  const fixtures = filteredFixtures();
  el('fixturesGrid').innerHTML = fixtures.length ? fixtures.map(fixtureCard).join('') : '<p class="empty-state">No matches match these filters.</p>';
  el('matchCount').textContent = state.data.fixtures.length;
  bindFavoriteButtons(el('fixturesGrid'));
}

function renderHero() {
  const upcoming = state.data.fixtures.filter((match) => match.status !== 'completed').sort(byDate);
  const next = upcoming[0];
  el('dataStatus').textContent = state.data.meta.dataStatus === 'live' ? 'Live tournament feed' : 'Fallback tournament feed';
  el('feedNotice').textContent = state.data.meta.notice || '';
  el('teamCount').textContent = state.data.teams.length;
  el('groupCount').textContent = state.data.standings.length;
  el('watchCount').textContent = state.data.gamesToWatch.length;
  if (!next) return;
  el('nextKickoffTitle').textContent = next.home + ' vs ' + next.away;
  el('heroMatches').innerHTML = upcoming.slice(0, 2).map((match) => '<div><strong>' + escapeHtml(match.homeFlag + ' ' + match.home + ' vs ' + match.awayFlag + ' ' + match.away) + '</strong><span>' + formatMatchTime(match.utc) + ' · ' + escapeHtml(match.importance) + '</span></div>').join('');
  updateCountdown();
}

function updateCountdown() {
  if (!state.data) return;
  const next = state.data.fixtures.filter((match) => match.status !== 'completed').sort(byDate)[0];
  if (!next) return;
  const remaining = new Date(next.utc).getTime() - Date.now();
  if (remaining <= 0) {
    el('countdown').textContent = 'Kickoff window';
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const mins = Math.floor((remaining % 3600000) / 60000);
  el('countdown').textContent = days + 'd ' + hours + 'h ' + mins + 'm';
}

function renderStandings() {
  el('groupTabs').innerHTML = state.data.standings.map((group) => '<button role="tab" class="tab" aria-selected="' + (group.group === state.activeGroup) + '" data-group="' + group.group + '">' + group.group + '</button>').join('');
  const active = state.data.standings.find((group) => group.group === state.activeGroup) || state.data.standings[0];
  el('standingsPanel').innerHTML = '<div class="table-wrap"><table><caption>Group ' + active.group + ' standings</caption><thead><tr><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th><th>Form</th><th>Status</th></tr></thead><tbody>'
    + active.teams.map((team) => '<tr><th scope="row">' + favoriteButton(team.name) + escapeHtml(team.flag + ' ' + team.name) + '</th><td>' + team.played + '</td><td>' + team.wins + '</td><td>' + team.draws + '</td><td>' + team.losses + '</td><td>' + team.gd + '</td><td><strong>' + team.points + '</strong></td><td>' + escapeHtml(team.form) + '</td><td><span class="table-status">' + escapeHtml(team.status) + '</span></td></tr>').join('')
    + '</tbody></table></div>';
  document.querySelectorAll('.tab').forEach((button) => button.addEventListener('click', () => { state.activeGroup = button.dataset.group; renderStandings(); }));
  bindFavoriteButtons(el('standingsPanel'));
}

function renderCalendar() {
  el('calendarList').innerHTML = state.data.calendar.map((item) => '<li><time datetime="' + item.date + '">' + formatDate(item.date + 'T12:00:00Z', { month: 'short', day: 'numeric' }) + '</time><div><strong>' + escapeHtml(item.title) + '</strong><span>' + escapeHtml(item.type) + '</span><p>' + escapeHtml(item.detail) + '</p></div></li>').join('');
}

function renderWatchList() {
  el('watchList').innerHTML = state.data.gamesToWatch.map((item) => '<article><strong>' + escapeHtml(item.label) + '</strong><p>' + escapeHtml(item.reason) + '</p></article>').join('');
}

function renderBracket() {
  const rounds = ['Round of 32', 'Round of 16', 'Quarterfinal', 'Semifinal', 'Final'];
  el('bracketGrid').innerHTML = rounds.map((round) => {
    const matches = state.data.fixtures.filter((match) => match.stage === round);
    const rows = matches.length ? matches : [{ home: 'TBD', away: 'TBD', venue: 'Slot pending', city: '' }];
    return '<section><h3>' + round + '</h3>' + rows.map((match) => '<div class="bracket-slot"><span>' + escapeHtml(match.home) + '</span><span>' + escapeHtml(match.away) + '</span><small>' + escapeHtml(match.venue) + '</small></div>').join('') + '</section>';
  }).join('');
}

function renderTeams() {
  const query = el('teamSearch').value.trim().toLowerCase();
  const teams = state.data.teams.filter((team) => !query || team.name.toLowerCase().includes(query) || team.group.toLowerCase() === query.replace('group ', ''));
  el('teamGrid').innerHTML = teams.map((team) => '<article class="team-card"><div class="team-head"><span class="flag">' + escapeHtml(team.flag) + '</span><div><strong>' + escapeHtml(team.name) + '</strong><span>Group ' + escapeHtml(team.group) + '</span></div>' + favoriteButton(team.name) + '</div><p>' + escapeHtml(team.qualification) + '</p><dl><dt>Style</dt><dd>' + escapeHtml(team.style) + '</dd><dt>Did you know?</dt><dd>' + escapeHtml(team.tidbit) + '</dd></dl></article>').join('');
  bindFavoriteButtons(el('teamGrid'));
}

function renderVenues() {
  el('venueGrid').innerHTML = state.data.venues.map((venue) => '<article><strong>' + escapeHtml(venue.name) + '</strong><span>' + escapeHtml(venue.city + ', ' + venue.country) + '</span><p>Capacity ' + escapeHtml(venue.capacity) + '</p><p>' + escapeHtml(venue.note) + '</p></article>').join('');
}

function toggleFavorite(team) {
  if (!team || team.includes('TBD') || team.includes('Winner') || team.includes('Runner')) return;
  if (state.favorites.has(team)) state.favorites.delete(team);
  else state.favorites.add(team);
  saveFavorites();
  renderAll();
}

function bindEvents() {
  ['dateFilter', 'groupFilter', 'teamFilter', 'venueFilter', 'importanceFilter'].forEach((id) => {
    el(id).addEventListener('change', (event) => {
      state.filters[id.replace('Filter', '')] = event.target.value;
      renderFixtures();
    });
  });
  el('timezoneSelect').addEventListener('change', (event) => {
    state.timezone = event.target.value;
    populateFilters();
    renderAll();
  });
  el('favoritesOnly').addEventListener('click', () => {
    state.filters.favoritesOnly = !state.filters.favoritesOnly;
    el('favoritesOnly').setAttribute('aria-pressed', String(state.filters.favoritesOnly));
    renderFixtures();
  });
  el('clearFilters').addEventListener('click', () => {
    state.filters = { date: 'all', group: 'all', team: 'all', venue: 'all', importance: 'all', favoritesOnly: false };
    el('favoritesOnly').setAttribute('aria-pressed', 'false');
    populateFilters();
    renderFixtures();
  });
  el('teamSearch').addEventListener('input', renderTeams);
  el('themeToggle').addEventListener('click', () => {
    document.documentElement.toggleAttribute('data-light');
    localStorage.setItem('theme', document.documentElement.hasAttribute('data-light') ? 'light' : 'dark');
  });
}

function renderAll() {
  renderHero();
  populateFilters();
  renderFixtures();
  renderStandings();
  renderCalendar();
  renderWatchList();
  renderBracket();
  renderTeams();
  renderVenues();
}

if (localStorage.getItem('theme') === 'light') document.documentElement.setAttribute('data-light', '');
await loadData();
bindEvents();
renderAll();
setInterval(updateCountdown, 30000);
