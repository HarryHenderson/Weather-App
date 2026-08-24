/* Extra royal world-map weather features.
   IMPORTANT: Your original uploaded JavaScript is kept in script.js and is not deleted or rewritten. */

const API_KEY = "22a4d5adc3f630d525c0125bca65e2d1";
const WORLD_CITIES = [
  {
    "city": "London",
    "country": "United Kingdom",
    "lat": 51.5072,
    "lon": -0.1276,
    "x": 45,
    "y": 31
  },
  {
    "city": "Paris",
    "country": "France",
    "lat": 48.8566,
    "lon": 2.3522,
    "x": 49,
    "y": 35
  },
  {
    "city": "Dubai",
    "country": "United Arab Emirates",
    "lat": 25.2048,
    "lon": 55.2708,
    "x": 60,
    "y": 44
  },
  {
    "city": "Abuja",
    "country": "Nigeria",
    "lat": 9.0765,
    "lon": 7.3986,
    "x": 48,
    "y": 56
  },
  {
    "city": "New York",
    "country": "USA",
    "lat": 40.7128,
    "lon": -74.006,
    "x": 27,
    "y": 43
  },
  {
    "city": "Tokyo",
    "country": "Japan",
    "lat": 35.6762,
    "lon": 139.6503,
    "x": 79,
    "y": 40
  },
  {
    "city": "Sydney",
    "country": "Australia",
    "lat": -33.8688,
    "lon": 151.2093,
    "x": 82,
    "y": 72
  },
  {
    "city": "Los Angeles",
    "country": "USA",
    "lat": 34.0522,
    "lon": -118.2437,
    "x": 17,
    "y": 46
  },
  {
    "city": "Mexico City",
    "country": "Mexico",
    "lat": 19.4326,
    "lon": -99.1332,
    "x": 23,
    "y": 55
  },
  {
    "city": "Rio de Janeiro",
    "country": "Brazil",
    "lat": -22.9068,
    "lon": -43.1729,
    "x": 38,
    "y": 73
  },
  {
    "city": "Buenos Aires",
    "country": "Argentina",
    "lat": -34.6037,
    "lon": -58.3816,
    "x": 35,
    "y": 82
  },
  {
    "city": "Cape Town",
    "country": "South Africa",
    "lat": -33.9249,
    "lon": 18.4241,
    "x": 50,
    "y": 82
  },
  {
    "city": "Cairo",
    "country": "Egypt",
    "lat": 30.0444,
    "lon": 31.2357,
    "x": 53,
    "y": 44
  },
  {
    "city": "Mumbai",
    "country": "India",
    "lat": 19.076,
    "lon": 72.8777,
    "x": 65,
    "y": 54
  },
  {
    "city": "Beijing",
    "country": "China",
    "lat": 39.9042,
    "lon": 116.4074,
    "x": 73,
    "y": 38
  },
  {
    "city": "Seoul",
    "country": "South Korea",
    "lat": 37.5665,
    "lon": 126.978,
    "x": 76,
    "y": 40
  },
  {
    "city": "Moscow",
    "country": "Russia",
    "lat": 55.7558,
    "lon": 37.6173,
    "x": 56,
    "y": 26
  },
  {
    "city": "Auckland",
    "country": "New Zealand",
    "lat": -36.8509,
    "lon": 174.7645,
    "x": 91,
    "y": 78
  },
  {
    "city": "Singapore",
    "country": "Singapore",
    "lat": 1.3521,
    "lon": 103.8198,
    "x": 70,
    "y": 62
  },
  {
    "city": "Toronto",
    "country": "Canada",
    "lat": 43.6532,
    "lon": -79.3832,
    "x": 28,
    "y": 36
  },
  {
    "city": "Vancouver",
    "country": "Canada",
    "lat": 49.2827,
    "lon": -123.1207,
    "x": 16,
    "y": 35
  },
  {
    "city": "Chicago",
    "country": "USA",
    "lat": 41.8781,
    "lon": -87.6298,
    "x": 25,
    "y": 41
  },
  {
    "city": "Miami",
    "country": "USA",
    "lat": 25.7617,
    "lon": -80.1918,
    "x": 29,
    "y": 58
  },
  {
    "city": "Anchorage",
    "country": "USA",
    "lat": 61.2181,
    "lon": -149.9003,
    "x": 10,
    "y": 22
  },
  {
    "city": "Reykjavik",
    "country": "Iceland",
    "lat": 64.1466,
    "lon": -21.9426,
    "x": 41,
    "y": 20
  },
  {
    "city": "Madrid",
    "country": "Spain",
    "lat": 40.4168,
    "lon": -3.7038,
    "x": 48,
    "y": 42
  },
  {
    "city": "Rome",
    "country": "Italy",
    "lat": 41.9028,
    "lon": 12.4964,
    "x": 52,
    "y": 42
  },
  {
    "city": "Berlin",
    "country": "Germany",
    "lat": 52.52,
    "lon": 13.405,
    "x": 51,
    "y": 33
  },
  {
    "city": "Athens",
    "country": "Greece",
    "lat": 37.9838,
    "lon": 23.7275,
    "x": 55,
    "y": 47
  },
  {
    "city": "Istanbul",
    "country": "Türkiye",
    "lat": 41.0082,
    "lon": 28.9784,
    "x": 56,
    "y": 43
  },
  {
    "city": "Nairobi",
    "country": "Kenya",
    "lat": -1.2864,
    "lon": 36.8172,
    "x": 55,
    "y": 63
  },
  {
    "city": "Lagos",
    "country": "Nigeria",
    "lat": 6.5244,
    "lon": 3.3792,
    "x": 47,
    "y": 61
  },
  {
    "city": "Accra",
    "country": "Ghana",
    "lat": 5.6037,
    "lon": -0.187,
    "x": 45,
    "y": 60
  },
  {
    "city": "Johannesburg",
    "country": "South Africa",
    "lat": -26.2041,
    "lon": 28.0473,
    "x": 53,
    "y": 77
  },
  {
    "city": "Marrakesh",
    "country": "Morocco",
    "lat": 31.6295,
    "lon": -7.9811,
    "x": 48,
    "y": 47
  },
  {
    "city": "Addis Ababa",
    "country": "Ethiopia",
    "lat": 8.9806,
    "lon": 38.7578,
    "x": 56,
    "y": 57
  },
  {
    "city": "Riyadh",
    "country": "Saudi Arabia",
    "lat": 24.7136,
    "lon": 46.6753,
    "x": 59,
    "y": 48
  },
  {
    "city": "Tehran",
    "country": "Iran",
    "lat": 35.6892,
    "lon": 51.389,
    "x": 60,
    "y": 39
  },
  {
    "city": "Karachi",
    "country": "Pakistan",
    "lat": 24.8607,
    "lon": 67.0011,
    "x": 63,
    "y": 52
  },
  {
    "city": "Delhi",
    "country": "India",
    "lat": 28.6139,
    "lon": 77.209,
    "x": 66,
    "y": 48
  },
  {
    "city": "Bangkok",
    "country": "Thailand",
    "lat": 13.7563,
    "lon": 100.5018,
    "x": 69,
    "y": 58
  },
  {
    "city": "Jakarta",
    "country": "Indonesia",
    "lat": -6.2088,
    "lon": 106.8456,
    "x": 70,
    "y": 68
  },
  {
    "city": "Manila",
    "country": "Philippines",
    "lat": 14.5995,
    "lon": 120.9842,
    "x": 74,
    "y": 55
  },
  {
    "city": "Hong Kong",
    "country": "China",
    "lat": 22.3193,
    "lon": 114.1694,
    "x": 74,
    "y": 50
  },
  {
    "city": "Shanghai",
    "country": "China",
    "lat": 31.2304,
    "lon": 121.4737,
    "x": 75,
    "y": 44
  },
  {
    "city": "Ulaanbaatar",
    "country": "Mongolia",
    "lat": 47.8864,
    "lon": 106.9057,
    "x": 70,
    "y": 30
  },
  {
    "city": "Bangladesh Dhaka",
    "country": "Bangladesh",
    "lat": 23.8103,
    "lon": 90.4125,
    "x": 68,
    "y": 53
  },
  {
    "city": "Perth",
    "country": "Australia",
    "lat": -31.9523,
    "lon": 115.8613,
    "x": 75,
    "y": 74
  },
  {
    "city": "Melbourne",
    "country": "Australia",
    "lat": -37.8136,
    "lon": 144.9631,
    "x": 81,
    "y": 78
  },
  {
    "city": "Honolulu",
    "country": "USA",
    "lat": 21.3069,
    "lon": -157.8583,
    "x": 9,
    "y": 58
  },
  {
    "city": "Santiago",
    "country": "Chile",
    "lat": -33.4489,
    "lon": -70.6693,
    "x": 29,
    "y": 82
  },
  {
    "city": "Lima",
    "country": "Peru",
    "lat": -12.0464,
    "lon": -77.0428,
    "x": 29,
    "y": 69
  },
  {
    "city": "Bogotá",
    "country": "Colombia",
    "lat": 4.711,
    "lon": -74.0721,
    "x": 31,
    "y": 62
  },
  {
    "city": "Caracas",
    "country": "Venezuela",
    "lat": 10.4806,
    "lon": -66.9036,
    "x": 33,
    "y": 58
  },
  {
    "city": "Havana",
    "country": "Cuba",
    "lat": 23.1136,
    "lon": -82.3666,
    "x": 29,
    "y": 55
  }
];

const cityForm = document.getElementById("cityForm");
const cityInput = document.getElementById("cityInput");
const statusText = document.getElementById("statusText");
const locationName = document.getElementById("locationName");
const countryName = document.getElementById("countryName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const weatherIcon = document.getElementById("weatherIcon");
const royalMood = document.getElementById("royalMood");
const weatherEffects = document.getElementById("weatherEffects");
const forecastGrid = document.getElementById("forecastGrid");
const cityList = document.getElementById("cityList");
const favouritesList = document.getElementById("favouritesList");
const pinFilter = document.getElementById("pinFilter");
const worldMap = document.getElementById("worldMap");
const mapViewport = document.getElementById("mapViewport");
const flightLine = document.getElementById("flightLine");
const saveFavourite = document.getElementById("saveFavourite");
const clearFavourites = document.getElementById("clearFavourites");

let currentPlace = WORLD_CITIES.find(c => c.city === "London") || WORLD_CITIES[0];
let zoomLevel = 1;
let mapOffsetX = 0;
let mapOffsetY = 0;

function kelvinToCelsius(value) {
  if (value === undefined || value === null || Number.isNaN(Number(value))) return "--";
  return `${Math.round(Number(value) - 273.15)}°C`;
}

function celsiusNumberFromKelvin(value) {
  if (value === undefined || value === null || Number.isNaN(Number(value))) return null;
  return Math.round(Number(value) - 273.15);
}

function pickWeatherIcon(text = "") {
  const lowerText = text.toLowerCase();
  if (lowerText.includes("cloud")) return "☁️";
  if (lowerText.includes("rain") || lowerText.includes("drizzle")) return "🌧️";
  if (lowerText.includes("storm") || lowerText.includes("thunder")) return "⛈️";
  if (lowerText.includes("snow")) return "❄️";
  if (lowerText.includes("mist") || lowerText.includes("fog") || lowerText.includes("haze")) return "🌫️";
  return "☀️";
}

function pickEffect(text = "") {
  const lowerText = text.toLowerCase();
  if (lowerText.includes("rain") || lowerText.includes("drizzle") || lowerText.includes("storm")) return "rain";
  if (lowerText.includes("snow")) return "snow";
  if (lowerText.includes("cloud") || lowerText.includes("mist") || lowerText.includes("fog") || lowerText.includes("haze")) return "clouds";
  return "sun";
}

function readCurrentWeather(data) {
  const current = data?.data?.[0] || data?.current || data || {};
  const weather = current?.weather?.[0] || data?.weather?.[0] || {};
  return {
    temp: current?.temp ?? current?.main?.temp ?? data?.main?.temp,
    description: weather?.description || current?.summary || "Royal forecast ready",
    humidity: current?.humidity ?? current?.main?.humidity ?? data?.main?.humidity,
    wind: current?.wind_speed ?? current?.wind?.speed ?? data?.wind?.speed,
    pressure: current?.pressure ?? current?.main?.pressure ?? data?.main?.pressure
  };
}

function makeWeatherEffects(type) {
  weatherEffects.innerHTML = "";
  const amount = type === "clouds" ? 10 : 50;

  for (let i = 0; i < amount; i++) {
    const item = document.createElement("span");
    item.style.left = `${Math.random() * 100}%`;
    item.style.animationDelay = `${Math.random() * 5}s`;
    item.style.opacity = `${0.45 + Math.random() * 0.55}`;

    if (type === "rain") {
      item.className = "drop";
      item.style.animationDuration = `${1.4 + Math.random() * 1.8}s`;
    } else if (type === "snow") {
      item.className = "flake";
      item.textContent = "❄";
      item.style.animationDuration = `${4 + Math.random() * 4}s`;
    } else if (type === "clouds") {
      item.className = "puff";
      item.style.top = `${8 + Math.random() * 55}%`;
      item.style.animationDuration = `${12 + Math.random() * 14}s`;
    } else {
      item.className = "ray";
      item.style.animationDuration = `${3 + Math.random() * 2}s`;
    }

    weatherEffects.appendChild(item);
  }
}

function setTemperatureGlow(kelvin) {
  weatherIcon.classList.remove("temp-hot", "temp-cool", "temp-freeze");
  const c = celsiusNumberFromKelvin(kelvin);
  if (c === null) return;
  if (c >= 28) weatherIcon.classList.add("temp-hot");
  else if (c <= 3) weatherIcon.classList.add("temp-freeze");
  else if (c <= 14) weatherIcon.classList.add("temp-cool");
}

function renderWeather(data, place = currentPlace) {
  const current = readCurrentWeather(data);
  locationName.textContent = place.city || place.name || "Royal City";
  countryName.textContent = place.country || "";
  temperature.textContent = kelvinToCelsius(current.temp);
  description.textContent = current.description;
  humidity.textContent = current.humidity !== undefined ? `${current.humidity}%` : "--";
  wind.textContent = current.wind !== undefined ? `${current.wind} m/s` : "--";
  pressure.textContent = current.pressure !== undefined ? `${current.pressure} hPa` : "--";
  weatherIcon.textContent = pickWeatherIcon(current.description);
  setTemperatureGlow(current.temp);

  const effect = pickEffect(current.description);
  royalMood.textContent = effect === "rain" ? "Rainy Royal" : effect === "snow" ? "Snow Palace" : effect === "clouds" ? "Cloud Crown" : "Golden Sunshine";
  statusText.textContent = `The royal forecast for ${place.city || place.name} is ready ✨`;
  makeWeatherEffects(effect);
}

async function getCityCoordinates(city) {
  const geoLink = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;
  const response = await fetch(geoLink);
  if (!response.ok) throw new Error("Could not reach the royal map service");
  const cityData = await response.json();
  if (!cityData.length) throw new Error("City not found");
  return cityData[0];
}

async function getWeatherByLatLon(lat, lon) {
  const link = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
  const response = await fetch(link);
  if (!response.ok) throw new Error("Weather request failed");
  return await response.json();
}

async function getForecastByLatLon(lat, lon) {
  const link = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
  const response = await fetch(link);
  if (!response.ok) throw new Error("Forecast request failed");
  return await response.json();
}

function renderForecast(data) {
  const daily = [];
  const usedDays = new Set();

  for (const item of data?.list || []) {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
    const hour = date.getHours();
    if (!usedDays.has(dayKey) && (hour >= 11 && hour <= 15 || daily.length === 0)) {
      usedDays.add(dayKey);
      daily.push(item);
    }
    if (daily.length >= 5) break;
  }

  if (!daily.length) {
    forecastGrid.innerHTML = "<article>Forecast is not available right now.</article>";
    return;
  }

  forecastGrid.innerHTML = daily.map(item => {
    const date = new Date(item.dt * 1000);
    const label = date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
    const desc = item.weather?.[0]?.description || "forecast";
    return `<article>
      <span>${pickWeatherIcon(desc)}</span>
      <strong>${label}</strong>
      <p>${kelvinToCelsius(item.main?.temp)} · ${desc}</p>
    </article>`;
  }).join("");
}

function activatePin(place) {
  document.querySelectorAll(".map-pin").forEach(pin => {
    const isActive = pin.dataset.city === place.city;
    pin.classList.toggle("active", isActive);
  });
}

function showFlightLine(place) {
  const mapRect = mapViewport.getBoundingClientRect();
  const x = (place.x / 100) * mapRect.width;
  const y = (place.y / 100) * mapRect.height;
  const cx = mapRect.width / 2;
  const cy = mapRect.height / 2;
  const angle = Math.atan2(y - cy, x - cx) * 180 / Math.PI;
  flightLine.style.left = `${cx}px`;
  flightLine.style.top = `${cy}px`;
  flightLine.style.setProperty("--angle", `${angle}deg`);
  flightLine.classList.remove("show");
  void flightLine.offsetWidth;
  flightLine.classList.add("show");
}

async function showWeatherForPlace(place) {
  currentPlace = typeof place === "string" ? WORLD_CITIES.find(c => c.city === place) : place;
  if (!currentPlace) return;
  activatePin(currentPlace);
  showFlightLine(currentPlace);
  statusText.textContent = `Opening the royal skies above ${currentPlace.city}...`;

  try {
    const data = await getWeatherByLatLon(currentPlace.lat, currentPlace.lon);
    renderWeather(data, currentPlace);

    try {
      const forecast = await getForecastByLatLon(currentPlace.lat, currentPlace.lon);
      renderForecast(forecast);
    } catch (forecastError) {
      console.warn(forecastError);
      forecastGrid.innerHTML = "<article>Forecast could not load, but current weather is ready.</article>";
    }
  } catch (error) {
    console.error(error);
    statusText.textContent = "Sorry, the royal weather service could not load that place right now.";
    forecastGrid.innerHTML = "<article>Weather service could not load that place.</article>";
  }
}

async function searchWeatherByCity(city) {
  statusText.textContent = "Searching the royal world map...";
  const cityDetails = await getCityCoordinates(city);
  const place = {
    city: cityDetails.name,
    country: cityDetails.country || "",
    lat: cityDetails.lat,
    lon: cityDetails.lon,
    x: 50,
    y: 50
  };
  await showWeatherForPlace(place);
}

function renderCityList(filter = "") {
  const lower = filter.toLowerCase();
  const filtered = WORLD_CITIES.filter(place =>
    place.city.toLowerCase().includes(lower) || place.country.toLowerCase().includes(lower)
  );

  cityList.innerHTML = filtered.map(place => `
    <button type="button" data-list-city="${place.city}">
      📍 ${place.city} <small>${place.country}</small>
    </button>
  `).join("");

  cityList.querySelectorAll("[data-list-city]").forEach(button => {
    button.addEventListener("click", () => {
      const place = WORLD_CITIES.find(c => c.city === button.dataset.listCity);
      showWeatherForPlace(place);
    });
  });
}

function getFavourites() {
  try {
    return JSON.parse(localStorage.getItem("royalWeatherFavourites") || "[]");
  } catch {
    return [];
  }
}

function setFavourites(items) {
  localStorage.setItem("royalWeatherFavourites", JSON.stringify(items));
  renderFavourites();
}

function renderFavourites() {
  const favourites = getFavourites();
  if (!favourites.length) {
    favouritesList.innerHTML = "<p class='subtitle'>No saved places yet.</p>";
    return;
  }

  favouritesList.innerHTML = favourites.map(place => `
    <button type="button" data-fav-city="${place.city}">
      ⭐ ${place.city} <small>${place.country || ""}</small>
    </button>
  `).join("");

  favouritesList.querySelectorAll("[data-fav-city]").forEach(button => {
    button.addEventListener("click", () => {
      const place = getFavourites().find(c => c.city === button.dataset.favCity);
      showWeatherForPlace(place);
    });
  });
}

function updateMapTransform() {
  worldMap.style.transform = `translate(${mapOffsetX}px, ${mapOffsetY}px) scale(${zoomLevel})`;
}

document.getElementById("zoomIn")?.addEventListener("click", () => {
  zoomLevel = Math.min(2.2, zoomLevel + 0.2);
  updateMapTransform();
});

document.getElementById("zoomOut")?.addEventListener("click", () => {
  zoomLevel = Math.max(0.85, zoomLevel - 0.2);
  updateMapTransform();
});

document.getElementById("resetMap")?.addEventListener("click", () => {
  zoomLevel = 1;
  mapOffsetX = 0;
  mapOffsetY = 0;
  updateMapTransform();
});

saveFavourite?.addEventListener("click", () => {
  const favourites = getFavourites();
  if (!favourites.some(place => place.city === currentPlace.city)) {
    favourites.push(currentPlace);
    setFavourites(favourites);
    statusText.textContent = `${currentPlace.city} has been saved to royal favourites ⭐`;
  } else {
    statusText.textContent = `${currentPlace.city} is already in your royal favourites ⭐`;
  }
});

clearFavourites?.addEventListener("click", () => {
  setFavourites([]);
  statusText.textContent = "Royal favourites cleared.";
});

cityForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) {
    statusText.textContent = "Please enter a city first 👑";
    return;
  }
  try {
    await searchWeatherByCity(city);
  } catch (error) {
    console.error(error);
    statusText.textContent = "Sorry, the royal weather search could not find that city.";
  }
});

document.querySelectorAll("[data-city][data-lat][data-lon]").forEach((button) => {
  button.addEventListener("click", () => {
    const place = {
      city: button.dataset.city,
      country: button.dataset.country || "",
      lat: Number(button.dataset.lat),
      lon: Number(button.dataset.lon),
      x: Number((button.style.getPropertyValue("--x") || "50").replace("%","")),
      y: Number((button.style.getPropertyValue("--y") || "50").replace("%",""))
    };
    showWeatherForPlace(place);
  });
});

pinFilter?.addEventListener("input", () => renderCityList(pinFilter.value));

makeWeatherEffects("sun");
renderCityList();
renderFavourites();
showWeatherForPlace(currentPlace);
