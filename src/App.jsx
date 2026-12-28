import { useEffect, useRef, useState } from "react";

import HourlyForecast from "./components/HourlyForecast";
import SunTimes from "./components/Suntimes";
import AirQuality from "./components/AirQuality";
import WeatherAnimation from "./components/WeatherAnimation";

import {
  searchCity,
  getWeather,
  getAirQuality,
} from "./services/weatherApi";

function getWeatherInfo(code) {
  if (code === 0) return { text: "Clear Sky", icon: "☀️" };

  if ([1, 2, 3].includes(code))
    return { text: "Partly Cloudy", icon: "⛅" };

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

function convertTemperature(value, unit) {
  if (value == null) return "--";

  if (unit === "F") {
    return Math.round((value * 9) / 5 + 32);
  }

  return Math.round(value);
}

function App() {
  const [city, setCity] = useState("Ahmedabad");
  const [search, setSearch] = useState("Ahmedabad");
  const [weather, setWeather] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C");
  const [currentTime, setCurrentTime] = useState(new Date());

  const requestId = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  async function fetchWeather(cityName) {
    const currentRequest = ++requestId.current;

    try {
      setLoading(true);
      setError("");

      const location = await searchCity(cityName);

      const weatherData = await getWeather(
        location.latitude,
        location.longitude
      );

      const airQualityData = await getAirQuality(
        location.latitude,
        location.longitude
      ).catch(() => null);

      if (currentRequest !== requestId.current) return;

      setWeather(weatherData);
      setAirQuality(airQualityData);
      setCity(`${location.name}, ${location.country}`);
      setSearch(location.name);
    } catch (err) {
      if (currentRequest !== requestId.current) return;

      setError(err.message || "Unable to load weather. Please try again.");
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    fetchWeather("Ahmedabad");
  }, []);

  function handleSearch(event) {
    event.preventDefault();

    const cityName = search.trim();

    if (!cityName) {
      setError("Please enter a city name.");
      return;
    }

    fetchWeather(cityName);
  }

  const current = weather?.current;
  const daily = weather?.daily;
  const hourly = weather?.hourly;

  const currentInfo = current
    ? getWeatherInfo(current.weather_code)
    : null;

  return (
    <div className="app">
      <main className="dashboard">

        {/* Header */}
        <header className="dashboard-header">
          <div className="header-top">
            <div className="header-copy">
              <h1>Weather Dashboard</h1>
              <p>Discover the weather anywhere in the world.</p>

              <div className="unit-toggle">
                <button
                  type="button"
                  onClick={() => setUnit(unit === "C" ? "F" : "C")}
                >
                  Switch to °{unit === "C" ? "F" : "C"}
                </button>
              </div>
            </div>

            <div className="live-clock">
              <h2>
                {currentTime.toLocaleTimeString("en-IN", {
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </h2>

              <p>
                {currentTime.toLocaleDateString("en-IN", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </header>

        {/* City Search */}
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search city... e.g. Mumbai"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Enter city name"
          />

          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => {
                setSearch("");
                setError("");
              }}
              aria-label="Clear search"
            >
              ×
            </button>
          )}

          <button type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="search-spinner" />
                Searching
              </>
            ) : (
              "Search"
            )}
          </button>
        </form>

        {loading && (
          <p className="status-message">
            Updating weather information...
          </p>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {weather && current && currentInfo && (
          <>
            {/* Current Weather */}
            <section className="current-weather">
              <div>
                <p className="location-label">Current Location</p>
                <h2>{city}</h2>
                <p>{currentInfo.text}</p>
              </div>

              <div className="temperature">
                <span>{currentInfo.icon}</span>
                <h1>
                  {convertTemperature(current.temperature_2m, unit)}°{unit}
                </h1>
              </div>

              <p>
                Feels like:{" "}
                {convertTemperature(current.apparent_temperature, unit)}°{unit}
              </p>
            </section>

            <WeatherAnimation weatherCode={current.weather_code} />

            <HourlyForecast hourly={hourly} unit={unit} />

            <SunTimes daily={daily} />

            {/* Weather Details */}
            <section className="weather-details">
              <div className="weather-card">
                <span>💧</span>
                <h3>Humidity</h3>
                <p>{current.relative_humidity_2m}%</p>
              </div>

              <div className="weather-card">
                <span>💨</span>
                <h3>Wind Speed</h3>
                <p>{current.wind_speed_10m} km/h</p>
              </div>

              <div className="weather-card">
                <span>🌧️</span>
                <h3>Precipitation</h3>
                <p>{current.precipitation} mm</p>
              </div>
            </section>

            <AirQuality
              current={current}
              airQuality={airQuality}
            />

            {/* Five Day Forecast */}
            {daily && (
              <section className="forecast-section">
                <h2>5-Day Forecast</h2>

                <div className="forecast-container">
                  {daily.time.map((date, index) => {
                    const info = getWeatherInfo(
                      daily.weather_code[index]
                    );

                    const formattedDate = new Date(
                      `${date}T12:00:00`
                    ).toLocaleDateString("en-IN", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    });

                    return (
                      <div className="forecast-card" key={date}>
                        <h3>{formattedDate}</h3>
                        <span className="forecast-icon">{info.icon}</span>
                        <p>{info.text}</p>

                        <strong>
                          {convertTemperature(
                            daily.temperature_2m_max[index],
                            unit
                          )}° /{" "}
                          {convertTemperature(
                            daily.temperature_2m_min[index],
                            unit
                          )}°{unit}
                        </strong>

                        <p>
                          Rain:{" "}
                          {daily.precipitation_probability_max[index]}%
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;