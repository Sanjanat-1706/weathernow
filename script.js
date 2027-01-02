// ---------- 1. DATA ----------
// All temperatures are stored in Celsius. We only convert when showing them.
const sampleWeather = {
  city: "Guwahati",
  current: { temp: 35, condition: "rain", wind: 8, humidity: 65 },
  daily: [
    { date: "2026-12-28", condition: "sunny",  max: 29, min: 18 },
    { date: "2026-12-29", condition: "cloudy", max: 27, min: 17 },
    { date: "2026-12-30", condition: "rain",   max: 24, min: 16 },
    { date: "2026-12-31", condition: "rain",   max: 23, min: 16 },
    { date: "2027-01-01", condition: "cloudy", max: 25, min: 15 },
    { date: "2027-01-02", condition: "sunny",  max: 27, min: 15 },
    { date: "2027-01-03", condition: "sunny",  max: 28, min: 16 }
  ]
};

// ---------- 2. STATE ----------
let unit = "C";                 // "C" or "F"
let cityName = sampleWeather.city;

// ---------- 3. HELPER FUNCTIONS ----------
function toFahrenheit(c) {
  return c * 9 / 5 + 32;
}

// Returns the number to display, e.g. "28°C" or "82°F"
function formatTemp(c) {
  const value = unit === "C" ? c : toFahrenheit(c);
  return Math.round(value) + "°" + unit;
}

function getWeatherEmoji(condition) {
  const emojis = {
    sunny: "☀️",
    cloudy: "☁️",
    rain: "🌧",
    thunderstorm: "⛈",
    snow: "❄️"
  };
  return emojis[condition] || "🌡"; // fallback if unknown
}

function getDayName(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", { weekday: "short" });
}

// ---------- 4. RENDER FUNCTIONS ----------
const currentCard = document.getElementById("current-card");
const forecastRow = document.getElementById("forecast-row");

function renderCurrent(data) {
  currentCard.innerHTML = `
    <h2 class="current-city">${cityName}</h2>
    <p class="current-icon">${getWeatherEmoji(data.condition)}</p>
    <p class="current-temp">${formatTemp(data.temp)}</p>
    <p class="current-condition">${data.condition}</p>
    <div class="current-details">
      <p>Wind: ${data.wind} km/h</p>
      <p>Humidity: ${data.humidity}%</p>
    </div>
  `;
}

function renderForecast(days) {
  forecastRow.innerHTML = days.map(day => `
    <article class="forecast-card">
      <h3>${getDayName(day.date)}</h3>
      <p class="icon">${getWeatherEmoji(day.condition)}</p>
      <p>${formatTemp(day.max)} / ${formatTemp(day.min)}</p>
    </article>
  `).join("");
}

// Stretch goal: change page background by condition
function updateBackground(condition) {
  document.body.className = condition;
}

// Draws the whole page again (used at start and whenever something changes)
function render() {
  renderCurrent(sampleWeather.current);
  renderForecast(sampleWeather.daily);
  updateBackground(sampleWeather.current.condition);
  unitButton.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
}

// ---------- 5. EVENTS ----------
const unitButton = document.getElementById("unit-toggle");
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const message = document.getElementById("message");

unitButton.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  render();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();                 // stop the page from reloading
  const typed = cityInput.value.trim();   // trim removes extra spaces

  if (typed === "") {
    message.textContent = "Please type a city name.";
    return;
  }

  message.textContent = "";
  cityName = typed;                       // for now we only change the name
  render();
  cityInput.value = "";
});

// ---------- 6. START ----------
render();
