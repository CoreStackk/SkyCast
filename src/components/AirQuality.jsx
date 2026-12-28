function AirQuality({ current, airQuality }) {
  const data = airQuality?.current;

  const aqi = data?.us_aqi;
  const pm25 = data?.pm2_5;
  const pm10 = data?.pm10;

  function getAQIStatus(value) {
    if (value == null) return "Unavailable";
    if (value <= 50) return "Good";
    if (value <= 100) return "Moderate";
    if (value <= 150) return "Unhealthy for Sensitive Groups";
    if (value <= 200) return "Unhealthy";
    if (value <= 300) return "Very Unhealthy";
    return "Hazardous";
  }

  return (
    <section className="air-quality-section">
      <h2>Air Quality</h2>

      <div className="weather-details">
        <div className="weather-card">
          <span>🌿</span>
          <h3>US AQI</h3>
          <p>{aqi ?? "--"}</p>
          <small>{getAQIStatus(aqi)}</small>
        </div>

        <div className="weather-card">
          <span>🌫️</span>
          <h3>PM2.5</h3>
          <p>{pm25 ?? "--"} µg/m³</p>
        </div>

        <div className="weather-card">
          <span>💨</span>
          <h3>PM10</h3>
          <p>{pm10 ?? "--"} µg/m³</p>
        </div>
      </div>
    </section>
  );
}

export default AirQuality;