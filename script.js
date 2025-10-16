document.getElementById('weatherForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const city = document.getElementById('cityInput').value.trim();
  const weatherDiv = document.getElementById('weatherResult');
  weatherDiv.innerHTML = 'Loading...';

  try {
    // Step 1: Get coordinates from OpenStreetMap
    const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}`);
    const geoData = await geoRes.json();
    if (geoData.length === 0) {
      weatherDiv.textContent = 'City not found.';
      return;
    }

    const { lat, lon, display_name } = geoData[0];

    // Step 2: Get weather from Open-Meteo
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const weatherData = await weatherRes.json();
    const weather = weatherData.current_weather;

    // Step 3: Display results
    weatherDiv.innerHTML = `
      <h2>${display_name.split(',')[0]}</h2>
      <p>🌡️ Temperature: ${weather.temperature} °C</p>
      <p>🌬️ Wind Speed: ${weather.windspeed} km/h</p>
      <p>🧭 Wind Direction: ${weather.winddirection}°</p>
      <p>⏰ Time: ${weather.time}</p>
    `;
  } catch (error) {
    console.error(error);
    weatherDiv.textContent = 'Error fetching weather data.';
  }
});