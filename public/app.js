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
