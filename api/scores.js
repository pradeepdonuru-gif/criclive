export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Cache-Control', 'no-store');
  try {
    const r = await fetch('https://site.web.api.espn.com/apis/site/v2/sports/cricket/scoreboard?limit=100', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
        'Accept': 'application/json',
        'Referer': 'https://www.espn.com/'
      }
    });
    const text = await r.text();
    res.status(200).send(text);
  } catch (e) {
    res.status(500).json({ error: e.message, events: [] });
  }
}
