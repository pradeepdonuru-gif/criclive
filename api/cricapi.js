export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const r = await fetch('https://api.cricapi.com/v1/currentMatches?apikey=7a8607d0-485b-4d9f-98c6-130d3e3b078e&offset=0');
    const d = await r.json();
    res.status(200).json(d);
  } catch (e) {
    res.status(500).json({ status: 'error', message: e.message });
  }
}
