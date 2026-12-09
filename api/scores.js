export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const r = await fetch('https://site.api.espn.com/apis/site/v2/sports/cricket/scoreboard?limit=100');
    const d = await r.json();
    res.status(200).json(d);
  } catch (e) {
    res.status(500).json({ status: 'error', message: e.message });
  }
}
