import { useEffect, useState } from "react";

import API from "../services/api";

function WeatherCard() {

  const [weather, setWeather] =
    useState(null);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [city, setCity] =
    useState("Mysore");

  // Karnataka Cities + Towns

  const karnatakaCities = [

    "Mysore",
    "Bangalore",
    "Mandya",
    "Mangalore",
    "Hubli",
    "Belgaum",
    "Tumkur",
    "Hassan",
    "Shimoga",
    "Davangere",
    "Raichur",
    "Bidar",
    "Udupi",
    "Hangal"

  ];

  // India Cities

  const indiaCities = [

    "Delhi",
    "Mumbai",
    "Chennai",
    "Hyderabad",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Bhopal"

  ];

  // Initial Weather

  useEffect(() => {

    fetchWeather(city);

  }, []);

  // Fetch Weather by City

  const fetchWeather = async (
    selectedCity
  ) => {

    try {

      setLoading(true);

      setError("");

      setWeather(null);

      const formattedCity =
        selectedCity.trim();

      const res =
        await API.get(
          `/weather/${formattedCity}`
        );

      setWeather(res.data);

    } catch (err) {

      console.log(err);

      setError(
        "Weather not found. Try correct village/city spelling."
      );

    } finally {

      setLoading(false);
    }
  };

  // Location Weather

  const getLocationWeather = () => {

    if (
      !navigator.geolocation
    ) {

      setError(
        "Geolocation not supported."
      );

      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        try {

          const lat =
            position.coords.latitude;

          const lon =
            position.coords.longitude;

          const res =
            await API.get(

              `/weather/location?lat=${lat}&lon=${lon}`

            );

          setWeather(res.data);

          setError("");

        } catch (err) {

          console.log(err);

          setError(
            "Failed to fetch location weather."
          );

        } finally {

          setLoading(false);
        }
      },

      (error) => {

        console.log(error);

        setLoading(false);

        if (
          error.code === 1
        ) {

          setError(
            "Please turn on location permission."
          );

        } else {

          setError(
            "Unable to get your location."
          );
        }
      }
    );
  };

  // Search

  const handleSearch = () => {

    if (!city.trim()) {

      setError(
        "Please enter village or city."
      );

      return;
    }

    fetchWeather(city);
  };

  return (

    <div className="bg-white rounded-3xl shadow-2xl p-4 md:p-8">

      {/* Header */}

      <div className="mb-8">

        <h2 className="text-3xl md:text-5xl font-bold text-green-700 mb-3">

          Live Weather Dashboard 🌦️

        </h2>

        <p className="text-gray-600 text-sm md:text-lg">

          Check live weather for villages, farms, towns, and cities.

        </p>

      </div>

      {/* Search */}

      <div className="flex flex-col md:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="Enter Village / City"
          value={city}
          onChange={(e) =>
            setCity(e.target.value)
          }
          className="border border-gray-300 p-4 rounded-2xl flex-1 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          onClick={handleSearch}
          className="bg-green-700 text-white px-8 py-4 rounded-2xl hover:bg-green-800 transition font-semibold"
        >

          Check Weather

        </button>

        {/* Location Button */}

        <button
          onClick={getLocationWeather}
          className="bg-blue-700 text-white px-8 py-4 rounded-2xl hover:bg-blue-800 transition font-semibold"
        >

          Use My Location 📍

        </button>

      </div>

      {/* Karnataka Cities */}

      <div className="bg-green-50 p-5 rounded-2xl mb-6">

        <h3 className="text-xl font-bold text-green-700 mb-4">

          Karnataka Cities 🌾

        </h3>

        <div className="flex flex-wrap gap-3">

          {karnatakaCities.map(
            (item) => (

            <button
              key={item}
              onClick={() => {

                setCity(item);

                fetchWeather(item);
              }}
              className="bg-white border border-green-200 hover:bg-green-700 hover:text-white transition px-4 py-2 rounded-xl shadow-sm"
            >

              {item}

            </button>

          ))}

        </div>

      </div>

      {/* India Cities */}

      <div className="bg-blue-50 p-5 rounded-2xl mb-8">

        <h3 className="text-xl font-bold text-blue-700 mb-4">

          India Major Cities 🇮🇳

        </h3>

        <div className="flex flex-wrap gap-3">

          {indiaCities.map(
            (item) => (

            <button
              key={item}
              onClick={() => {

                setCity(item);

                fetchWeather(item);
              }}
              className="bg-white border border-blue-200 hover:bg-blue-700 hover:text-white transition px-4 py-2 rounded-xl shadow-sm"
            >

              {item}

            </button>

          ))}

        </div>

      </div>

      {/* Loading */}

      {loading && (

        <div className="text-center py-10">

          <div className="animate-spin rounded-full h-14 w-14 border-b-4 border-green-700 mx-auto"></div>

          <p className="mt-5 text-green-700 font-bold text-lg">

            Loading Weather...

          </p>

        </div>

      )}

      {/* Error */}

      {error && (

        <div className="bg-red-100 text-red-700 p-5 rounded-2xl mb-6">

          {error}

        </div>

      )}

      {/* Weather Result */}

      {!loading && weather && (

        <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-3xl shadow-lg border border-green-100">

          <h2 className="text-4xl font-bold text-green-700 mb-6">

            {weather.name} 🌍

          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="bg-white p-5 rounded-2xl shadow">

              <h3 className="font-bold text-lg mb-2">

                Temperature

              </h3>

              <p className="text-3xl font-bold text-red-500">

                {weather.main.temp} °C

              </p>

            </div>

            <div className="bg-white p-5 rounded-2xl shadow">

              <h3 className="font-bold text-lg mb-2">

                Feels Like

              </h3>

              <p className="text-3xl font-bold text-orange-500">

                {weather.main.feels_like} °C

              </p>

            </div>

            <div className="bg-white p-5 rounded-2xl shadow">

              <h3 className="font-bold text-lg mb-2">

                Humidity

              </h3>

              <p className="text-3xl font-bold text-blue-500">

                {weather.main.humidity}%

              </p>

            </div>

            <div className="bg-white p-5 rounded-2xl shadow">

              <h3 className="font-bold text-lg mb-2">

                Wind Speed

              </h3>

              <p className="text-3xl font-bold text-green-500">

                {weather.wind.speed} m/s

              </p>

            </div>

            <div className="bg-white p-5 rounded-2xl shadow">

              <h3 className="font-bold text-lg mb-2">

                Pressure

              </h3>

              <p className="text-3xl font-bold text-purple-500">

                {weather.main.pressure} hPa

              </p>

            </div>

            <div className="bg-white p-5 rounded-2xl shadow">

              <h3 className="font-bold text-lg mb-2">

                Condition

              </h3>

              <p className="text-2xl font-bold text-gray-700 capitalize">

                {weather.weather[0].description}

              </p>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default WeatherCard;