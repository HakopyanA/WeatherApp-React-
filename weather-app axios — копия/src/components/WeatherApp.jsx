import { useState } from "react";
import "./WeatherApp.css";

import SearchBar from "../components/SearchBar";
import WeatherInfo from "../components/WeatherInfo";

import { fetchWeather, getWeatherIcon } from "../services/weatherApi";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async () => {
    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await fetchWeather(trimmedCity);

      setWeather({
        city: data.name,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed),
        icon: getWeatherIcon(data.weather[0].main),
      });
    } catch (err) {
      setError(err.message.includes("not found") ? "City not found" : "Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <SearchBar city={city} setCity={setCity} search={search} loading={loading} />

      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">Loading...</p>}

      {weather && <WeatherInfo weather={weather} />}
    </div>
  );
}

export default WeatherApp;