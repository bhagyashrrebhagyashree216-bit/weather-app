export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { city } = req.query;
  
  if (!city) {
    return res.status(400).json({ error: 'City parameter is required' });
  }

  const API_KEY = process.env.WEATHERSTACK_API_KEY || 'a7dc47543a155558d82e65459b3afa51';
  
  try {
    const response = await fetch(
      `http://api.weatherstack.com/current?access_key=${API_KEY}&query=${encodeURIComponent(city)}`
    );
    
    const data = await response.json();
    
    if (data.error) {
      return res.status(400).json(data);
    }
    
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ 
      error: { 
        info: 'Failed to fetch weather data' 
      } 
    });
  }
}
