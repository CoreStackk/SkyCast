const GEOCODING_API =
  "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
  "https://api.open-meteo.com/v1/forecast";

const AIR_QUALITY_API =
  "https://air-quality-api.open-meteo.com/v1/air-quality";

// Common API request handler
async function fetchAPI(url) {
  let response;

  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error(
      "Network error. Please check your internet connection."
    );
  }

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error("Invalid request. Please try again.");
    }

    if (response.status === 429) {
      throw new Error(
        "Too many requests. Please wait and try again."
      );
    }

    if (response.status >= 500) {
      throw new Error(
        "Weather service is temporarily unavailable. Try again later."
      );
    }

    throw new Error(
      `API request failed. Error code: ${response.status}`
    );
  }

  try {
    return await response.json();
  } catch {
    throw new Error("Invalid data received from weather service.");
  }
}

// Search city
export async function searchCity(cityName) {
  const cleanCity = cityName?.trim();

  if (!cleanCity) {
    throw new Error("Please enter a city name.");
  }

  const url =
    `${GEOCODING_API}?name=${encodeURIComponent(cleanCity)}&count=5&language=en&format=json`;

  const data = await fetchAPI(url);

  if (!data.results || data.results.length === 0) {
    throw new Error(
      "City not found. Please check the spelling and try again."
    );
  }

  return data.results[0];
}

// Get weather
export async function getWeather(latitude, longitude) {
  if (
    !Number.isFinite(Number(latitude)) ||
    !Number.isFinite(Number(longitude))
  ) {
    throw new Error("Invalid location coordinates.");
  }

  const params = new URLSearchParams({
    latitude,
    longitude,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,uv_index",
    hourly:
      "temperature_2m,weather_code,precipitation_probability",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
    forecast_hours: "24",
    timezone: "auto",
    forecast_days: "5",
  });

  const url = `${WEATHER_API}?${params.toString()}`;

  const data = await fetchAPI(url);

  if (!data.current || !data.daily || !data.hourly) {
    throw new Error("Incomplete weather data received.");
  }

  return data;
}

// Get air quality
export async function getAirQuality(latitude, longitude) {
  if (
    !Number.isFinite(Number(latitude)) ||
    !Number.isFinite(Number(longitude))
  ) {
    throw new Error("Invalid location coordinates.");
  }

  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "us_aqi,pm2_5,pm10",
    timezone: "auto",
  });

  const url = `${AIR_QUALITY_API}?${params.toString()}`;

  const data = await fetchAPI(url);

  if (!data.current) {
    throw new Error("Air quality data is unavailable.");
  }

  return data;
}