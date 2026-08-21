import StatCard from "./StatCard";

function WeatherCard({ weather }) {
  return (
    <div className="weather-card">

      <img
        className="weather-icon"
        src={weather.current.condition.icon}
        alt=""
      />

      <h2>
        {weather.location.name}
      </h2>

      <h3>
        {weather.location.country}
      </h3>

      <div className="temp">
        {weather.current.temp_c}°C
      </div>

      <p className="condition">
        {weather.current.condition.text}
      </p>

      <div className="stats-grid">

        <StatCard
          title="Humidity"
          value={`${weather.current.humidity}%`}
        />

        <StatCard
          title="Wind"
          value={`${weather.current.wind_kph} km/h`}
        />

        <StatCard
          title="Feels Like"
          value={`${weather.current.feelslike_c}°C`}
        />

        <StatCard
          title="UV Index"
          value={weather.current.uv}
        />

      </div>

    </div>
  );
}

export default WeatherCard;