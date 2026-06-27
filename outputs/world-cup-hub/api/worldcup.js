import { getWorldCupData } from "../lib/worldcup-data.js";

export default async function handler(req, res) {
  const data = await getWorldCupData();
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "s-maxage=300, stale-while-revalidate=900");
  res.status(200).json(data);
}
