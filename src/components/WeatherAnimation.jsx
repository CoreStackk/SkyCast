function WeatherAnimation({ weatherCode }) {
  function getWeatherType(code) {
    if (code === 0) return "sunny";

    if ([1, 2, 3].includes(code)) return "cloudy";

    if ([45, 48].includes(code)) return "foggy";

    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
      return "rainy";
    }

    if ([71, 73, 75, 77].includes(code)) return "snowy";

    if ([95, 96, 99].includes(code)) return "stormy";

    return "cloudy";
  }

  const type = getWeatherType(weatherCode);

  const animations = {
    sunny: "☀️",
    cloudy: "☁️",
    foggy: "🌫️",
    rainy: "🌧️",
    snowy: "❄️",
    stormy: "⛈️",
  };

  return (
    <div className={`weather-animation ${type}`}>
      <div className="weather-animation-icon">
        {animations[type]}
      </div>

      <p>
        {type.charAt(0).toUpperCase() + type.slice(1)} Weather
      </p>

      {type === "rainy" &&
        Array.from({ length: 15 }).map((_, index) => (
          <span
            className="raindrop"
            key={index}
            style={{ left: `${index * 7}%` }}
          />
        ))}

      {type === "snowy" &&
        Array.from({ length: 15 }).map((_, index) => (
          <span
            className="snowflake"
            key={index}
            style={{ left: `${index * 7}%` }}
          >
            ❄
          </span>
        ))}
    </div>
  );
}

export default WeatherAnimation;