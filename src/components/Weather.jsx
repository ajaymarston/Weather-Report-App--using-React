import { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "b01bb655169ed77f938ad82e13a8beef";

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("City not found");
      } else {
        setError("Failed to fetch weather data");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">
      <section className="bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl p-8 w-full max-w-md text-white">
        <h1 className="text-3xl font-bold text-center mb-6">
          Weather Report
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            className="flex-1 px-4 py-2 rounded-xl bg-white/30 placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button
            onClick={fetchWeather}
            className="px-4 py-2 bg-white text-purple-700 font-semibold rounded-xl hover:bg-gray-200 transition"
          >
            Search
          </button>
        </div>

        {loading && (
          <p className="text-center">Loading...</p>
        )}

        {error && (
          <p className="text-red-300 text-center mb-4">{error}</p>
        )}

        {weather && (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-semibold">
              {weather.name}, {weather.sys.country}
            </h2>

            <p className="text-5xl font-bold">
              {Math.round(weather.main.temp)}°C
            </p>

            <p className="capitalize text-lg">
              {weather.weather[0].description}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
              <div className="bg-white/20 p-3 rounded-xl">
                Humidity
                <p className="font-bold">
                  {weather.main.humidity}%
                </p>
              </div>

              <div className="bg-white/20 p-3 rounded-xl">
                Wind
                <p className="font-bold">
                  {weather.wind.speed} m/s
                </p>
              </div>

              <div className="bg-white/20 p-3 rounded-xl">
                Pressure
                <p className="font-bold">
                  {weather.main.pressure} hPa
                </p>
              </div>

              <div className="bg-white/20 p-3 rounded-xl">
                Feels Like
                <p className="font-bold">
                  {Math.round(weather.main.feels_like)}°C
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default Weather;