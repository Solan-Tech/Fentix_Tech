import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import RecentSearches from "./components/RecentSearches";
import Footer from "./components/Footer";

import { fetchWeather }
from "./services/weatherService";

import "./styles/style.css";

function App() {

  const [weather, setWeather] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [searches, setSearches] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "searches"
        )
      ) || []
    );

  const searchWeather =
    async (city) => {

      try {

        setLoading(true);
        setError("");

        const data =
          await fetchWeather(city);

        setWeather(data);

        const updated = [
          city,
          ...searches.filter(
            (s) => s !== city
          ),
        ].slice(0, 5);

        setSearches(updated);

        localStorage.setItem(
          "searches",
          JSON.stringify(updated)
        );

      } catch {

        setError(
          "City not found!"
        );

      } finally {

        setLoading(false);

      }
    };

  return (

    <div className="app">

      <Header />

      <SearchBar
        onSearch={searchWeather}
      />

      {loading && (
        <div className="loader"></div>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {weather && (
        <WeatherCard
          weather={weather}
        />
      )}

      {searches.length > 0 && (
        <RecentSearches
          searches={searches}
          onSearch={searchWeather}
        />
      )}

      <Footer />

    </div>

  );
}

export default App;