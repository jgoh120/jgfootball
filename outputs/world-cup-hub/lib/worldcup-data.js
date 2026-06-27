import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fallbackPath = path.join(__dirname, "..", "data", "worldcup-fallback.json");
const env = globalThis.process?.env || {};
let memoryCache = null;

async function readFallbackData() {
  const raw = await fs.readFile(fallbackPath, "utf8");
  return JSON.parse(raw);
}

async function readFallback(reason = "No live API key configured") {
  const data = await readFallbackData();
  return {
    ...data,
    meta: {
      ...data.meta,
      source: "curated-fallback",
      dataStatus: "fallback",
      notice: reason,
      servedAt: new Date().toISOString()
    }
  };
}

function normalizeStatus(shortStatus) {
  if (["FT", "AET", "PEN"].includes(shortStatus)) return "completed";
  if (["1H", "HT", "2H", "ET", "BT", "P"].includes(shortStatus)) return "live";
  return "upcoming";
}

function normalizeApiFootballPayload(fallback, fixtures, standings) {
  const teamMeta = new Map(fallback.teams.map((team) => [team.name.toLowerCase(), team]));
  const normalizedFixtures = fixtures.map((item) => {
    const homeName = item.teams?.home?.name || "TBD";
    const awayName = item.teams?.away?.name || "TBD";
    const round = item.league?.round || item.fixture?.status?.long || "World Cup";
    const status = normalizeStatus(item.fixture?.status?.short);
    return {
      id: "api-" + (item.fixture?.id || (homeName + "-" + awayName)),
      utc: item.fixture?.date,
      stage: round.includes("Group") ? "Group stage" : round,
      group: round.match(/Group [A-L]/)?.[0]?.replace("Group ", "") || "",
      home: homeName,
      away: awayName,
      homeFlag: teamMeta.get(homeName.toLowerCase())?.flag || "",
      awayFlag: teamMeta.get(awayName.toLowerCase())?.flag || "",
      venue: item.fixture?.venue?.name || "TBD",
      city: item.fixture?.venue?.city || "",
      status,
      score: status === "upcoming" ? null : ((item.goals?.home ?? 0) + "-" + (item.goals?.away ?? 0)),
      importance: status === "live" ? "live now" : "official fixture",
      watchLevel: status === "live" ? 5 : 3,
      note: round
    };
  });

  const standingsGroups = standings[0]?.league?.standings || [];
  const normalizedStandings = standingsGroups.length
    ? standingsGroups.map((groupRows, index) => ({
        group: groupRows[0]?.group?.replace("Group ", "") || String.fromCharCode(65 + index),
        teams: groupRows.map((row, rowIndex) => ({
          name: row.team?.name || "TBD",
          flag: teamMeta.get((row.team?.name || "").toLowerCase())?.flag || "",
          played: row.all?.played ?? 0,
          wins: row.all?.win ?? 0,
          draws: row.all?.draw ?? 0,
          losses: row.all?.lose ?? 0,
          gf: row.all?.goals?.for ?? 0,
          ga: row.all?.goals?.against ?? 0,
          gd: row.goalsDiff ?? 0,
          points: row.points ?? 0,
          form: row.form || "",
          status: rowIndex < 2 ? "qualifying" : rowIndex === 2 ? "third-place race" : "at risk"
        }))
      }))
    : fallback.standings;

  return {
    ...fallback,
    meta: {
      ...fallback.meta,
      source: "api-football",
      dataStatus: "live",
      notice: "Live fixtures and standings from API-Football. Editorial content remains local.",
      servedAt: new Date().toISOString()
    },
    fixtures: normalizedFixtures.length ? normalizedFixtures : fallback.fixtures,
    standings: normalizedStandings
  };
}

async function fetchApiFootball(fallback) {
  const apiKey = env.API_FOOTBALL_KEY;
  const leagueId = env.API_FOOTBALL_LEAGUE_ID || "1";
  const season = env.API_FOOTBALL_SEASON || "2026";

  if (!apiKey) return null;

  const base = "https://v3.football.api-sports.io";
  const headers = { "x-apisports-key": apiKey };
  const [fixturesResponse, standingsResponse] = await Promise.all([
    fetch(base + "/fixtures?league=" + leagueId + "&season=" + season, { headers }),
    fetch(base + "/standings?league=" + leagueId + "&season=" + season, { headers })
  ]);

  if (!fixturesResponse.ok || !standingsResponse.ok) {
    throw new Error("Live football provider returned an error");
  }

  const [fixturesJson, standingsJson] = await Promise.all([
    fixturesResponse.json(),
    standingsResponse.json()
  ]);

  return normalizeApiFootballPayload(fallback, fixturesJson.response || [], standingsJson.response || []);
}

export async function getWorldCupData() {
  const now = Date.now();
  if (memoryCache && memoryCache.expiresAt > now) return memoryCache.data;

  const fallback = await readFallbackData();

  try {
    const liveData = await fetchApiFootball(fallback);
    if (liveData) {
      memoryCache = { data: liveData, expiresAt: now + 5 * 60 * 1000 };
      return liveData;
    }
  } catch (error) {
    return readFallback("Live provider unavailable: " + error.message);
  }

  return readFallback();
}
