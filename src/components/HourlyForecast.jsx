function getWeatherInfo(code) {
  if (code === 0) return { text: "Clear", icon: "☀️" };

  if ([1, 2].includes(code))
    return { text: "Partly Cloudy", icon: "⛅" };

  if (code === 3)
    return { text: "Cloudy", icon: "☁️" };

  if ([45, 48].includes(code))
    return { text: "Foggy", icon: "🌫️" };

  if ([51, 53, 55, 61, 63, 65].includes(code))
    return { text: "Rainy", icon: "🌧️" };

  if ([71, 73, 75, 77].includes(code))
    return { text: "Snowy", icon: "❄️" };

  if ([80, 81, 82].includes(code))
    return { text: "Rain Showers", icon: "🌦️" };

  if ([95, 96, 99].includes(code))
    return { text: "Thunderstorm", icon: "⛈️" };

  return { text: "Cloudy", icon: "☁️" };
}

function HourlyForecast({ hourly }) {
  if (!hourly || !hourly.time) {
    return null;
  }

  return (
    <section className="hourly-section">
      <div className="section-heading">
        <h2>24-Hour Forecast</h2>
        <p>Weather throughout the day</p>
      </div>

      <div className="hourly-container">
        {hourly.time.map((time, index) => {
          const weatherInfo = getWeatherInfo(
            hourly.weather_code[index]
          );

          const formattedTime = new Date(
            time
          ).toLocaleTimeString("en-IN", {
            hour: "numeric",
            hour12: true,
          });

          return (
            <div className="hourly-card" key={time}>
              <p className="hourly-time">
                {index === 0 ? "Now" : formattedTime}
              </p>

              <span className="hourly-icon">
                {weatherInfo.icon}
              </span>

              <h3>
                {Math.round(hourly.temperature_2m[index])}°C
              </h3>

              <p className="hourly-condition">
                {weatherInfo.text}
              </p>

              <p className="hourly-rain">
                💧 {hourly.precipitation_probability[index]}%
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HourlyForecast;