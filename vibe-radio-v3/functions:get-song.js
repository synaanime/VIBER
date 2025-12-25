const fetch = require('node-fetch');

exports.handler = async (event) => {
  const { genre, niche } = event.queryStringParameters;
  const id = process.env.SPOTIFY_ID;
  const secret = process.env.SPOTIFY_SECRET;

  try {
    // 1. Get Spotify Token
    const auth = Buffer.from(`${id}:${secret}`).toString('base64');
    const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Authorization': `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=client_credentials'
    });
    const { access_token } = await tokenRes.json();

    // 2. Get Recommendation
    const url = `https://api.spotify.com/v1/recommendations?seed_genres=${genre}&target_popularity=${niche}&limit=1`;
    const songRes = await fetch(url, {
      headers: { 'Authorization': `Bearer ${access_token}` }
    });
    const data = await songRes.json();

    return { statusCode: 200, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
