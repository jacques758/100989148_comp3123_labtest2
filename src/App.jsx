import React, { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import UnitToggle from "./components/UnitToggle";

const API_BASE = "https://api.openweathermap.org/data/2.5/weather";

function normalizeCity(input) {
  return input.trim().replace(/\s+/g, " ");
}

export default function App() {
  const apiKey = process.env.REACT_APP_OWM_API_KEY;

  const [city, setCity] = useState("Toronto");
  const [unit, setUnit] = useState("metric"); // metric = °C, imperial = °F

  const [weather, setWeather] = useState(null); // <-- state for API data
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const unitsLabel = unit === "metric" ? "°C" : "°F";

  const url = useMemo(() => {
    const q = encodeURIComponent(city);
    return `${API_BASE}?q=${q}&appid=${apiKey}&units=${unit}`;
  }, [city, apiKey, unit]);

  
  useEffect(() => {
    if (!apiKey) {
      setError("Missing API key. Add REACT_APP_OWM_API_KEY to your .env file.");
      return;
    }

    let ignore = false;

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(url);
        const data = await res.json();

        if (!res.ok) {
          const msg = data?.message ? String(data.message) : "Failed to fetch weather.";
          throw new Error(msg);
        }

        if (!ignore) setWeather(data);
      } catch (e) {
        if (!ignore) {
          setWeather(null);
          setError(e?.message || "Something went wrong.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchWeather();
    return () => {
      ignore = true; 
    };
  }, [url, apiKey]);

  const handleSearch = (newCity) => {
    const next = normalizeCity(newCity);
    if (!next) return;
    setCity(next); 
  };

  const handleToggleUnit = () => {
    setUnit((u) => (u === "metric" ? "imperial" : "metric"));
  };

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <div className="titleBlock">
            <h1 className="title">Weather Now</h1>
            <p className="subtitle">Search any city and get real-time conditions.</p>
          </div>

          <UnitToggle unit={unit} onToggle={handleToggleUnit} />
        </header>

        <SearchBar onSearch={handleSearch} defaultValue={city} />

        <main className="main">
          {loading && (
            <div className="panel">
              <div className="skeletonLine" />
              <div className="skeletonLine short" />
              <div className="skeletonCard" />
            </div>
          )}

          {!loading && error && (
            <div className="panel error">
              <p className="errorTitle">Couldn’t load weather</p>
              <p className="errorText">
                {error.charAt(0).toUpperCase() + error.slice(1)}
              </p>
              <p className="hint">
                Try another city name (e.g., “Toronto”, “Paris”, “Tokyo”), or check your API key.
              </p>
            </div>
          )}

          {!loading && !error && weather && (
            <WeatherCard weather={weather} unitsLabel={unitsLabel} />
          )}

          {!loading && !error && !weather && (
            <div className="panel">
              <p className="hint">Search a city to get started.</p>
            </div>
          )}
        </main>

        <footer className="footer">
          <span>
            Data from OpenWeatherMap • Icons via <code>openweathermap.org/img/wn</code>
          </span>
        </footer>
      </div>
    </div>
  );
}
