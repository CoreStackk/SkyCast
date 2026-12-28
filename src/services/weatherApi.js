const GEOCODING_API =
  "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
  "https://api.open-meteo.com/v1/forecast";

const AIR_QUALITY_API =
  "https://air-quality-api.open-meteo.com/v1/air-quality";

// Validate location coordinates
function validateCoordinates(latitude, longitude) {
  if (
    latitude === null ||
    latitude === undefined ||
    longitude === null ||
    longitude === undefined ||
    String(latitude).trim() === "" ||
    String(longitude).trim() === ""
  ) {
    throw new Error("Location coordinates are missing.");
  }

  const lat = Number(latitude);
  const lon = Number(longitude);

  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    lat < -90 ||
    lat > 90 ||
    lon < -180 ||
    lon > 180
  ) {
    throw new Error("Invalid location coordinates.");
  }

  return { lat, lon };
}

// Common API request handler
async function fetchAPI(url) {
  let response;

  try {
    response = await fetch(url);
  } catch {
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
    throw new Error(
      "Invalid data received from weather service."
    );
  }
}

// Search city
export async function searchCity(cityName) {
  const cleanCity = cityName?.trim();

  if (!cleanCity) {
    throw new Error("Please enter a city name.");
  }

  const params = new URLSearchParams({
    name: cleanCity,
    count: "5",
    language: "en",
    format: "json",
  });

  const data = await fetchAPI(
    `${GEOCODING_API}?${params.toString()}`
  );

  if (!Array.isArray(data.results) || data.results.length === 0) {
    throw new Error(
      "City not found. Please check the spelling and try again."
    );
  }

  return data.results[0];
}

// Get weather
export async function getWeather(latitude, longitude) {
  const { lat, lon } = validateCoordinates(
    latitude,
    longitude
  );

  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),

    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,uv_index",

    hourly:
      "temperature_2m,weather_code,precipitation_probability",

    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",

    forecast_hours: "24",
    forecast_days: "5",
    timezone: "auto",
  });

  const data = await fetchAPI(
    `${WEATHER_API}?${params.toString()}`
  );

  if (
    !data.current ||
    !Array.isArray(data.hourly?.time) ||
    !Array.isArray(data.daily?.time) ||
    !Array.isArray(data.daily?.sunrise) ||
    !Array.isArray(data.daily?.sunset)
  ) {
    throw new Error(
      "Incomplete weather data received."
    );
  }

  return data;
}

// Get air quality
export async function getAirQuality(latitude, longitude) {
  const { lat, lon } = validateCoordinates(
    latitude,
    longitude
  );

  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: "us_aqi,pm2_5,pm10",
    timezone: "auto",
  });

  const data = await fetchAPI(
    `${AIR_QUALITY_API}?${params.toString()}`
  );

  if (!data.current) {
    throw new Error(
      "Air quality data is unavailable."
    );
  }

  return data;
}