import { useState } from "react";

import API from "../services/api";

import PriceChart from "./PriceChart";

function CropPriceCard() {

  const [stateName, setStateName] =
    useState("");

  const [district, setDistrict] =
    useState("");

  const [commodity, setCommodity] =
    useState("");

  const [prices, setPrices] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  // Districts

  const districtOptions = {

    Karnataka: [
      "Mysore",
      "Bangalore",
      "Mandya",
      "Davangere",
      "Hassan",
      "Mangalore",
      "Belgaum",
      "Hubli"
    ],

    Punjab: [
      "Ludhiana",
      "Pathankot",
      "Amritsar"
    ],

    Maharashtra: [
      "Mumbai",
      "Pune",
      "Nagpur"
    ],

    Kerala: [
      "Kochi",
      "Kannur",
      "Kozhikode"
    ],

    "Tamil Nadu": [
      "Chennai",
      "Madurai",
      "Coimbatore"
    ]
  };

  // Fetch Prices

  const fetchPrices = async () => {

    try {

      setLoading(true);

      setError("");

      setPrices([]);

      let query =
        "/crops/prices?";

      if (stateName.trim()) {

        query +=
          `state=${encodeURIComponent(
            stateName
          )}&`;
      }

      if (district.trim()) {

        query +=
          `district=${encodeURIComponent(
            district
          )}&`;
      }

      if (commodity.trim()) {

        query +=
          `commodity=${encodeURIComponent(
            commodity
          )}`;
      }

      const res =
        await API.get(query);

      if (
        Array.isArray(res.data)
      ) {

        setPrices(res.data);

      } else {

        setPrices([]);
      }

    } catch (err) {

      console.log(err);

      setError(
        "Failed to fetch crop prices"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 p-3 sm:p-4 md:p-8">

      {/* Main Container */}

      <div className="backdrop-blur-xl bg-white/30 border border-white/20 shadow-2xl rounded-[30px] md:rounded-[40px] p-4 sm:p-6 md:p-10">

        {/* Header */}

        <div className="mb-8 md:mb-10">

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-green-800 mb-3 md:mb-4 leading-tight">

            Smart Crop Market 🌾

          </h2>

          <p className="text-gray-700 text-sm sm:text-base md:text-lg">

            Live crop mandi prices across India.

          </p>

        </div>

        {/* Search */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 md:mb-10">

          {/* State */}

          <select
            value={stateName}
            onChange={(e) => {

              setStateName(
                e.target.value
              );

              setDistrict("");
            }}
            className="backdrop-blur-lg bg-white/40 border border-white/30 shadow-lg p-4 rounded-2xl outline-none text-sm md:text-base"
          >

            <option value="">
              Select State
            </option>

            <option>
              Karnataka
            </option>

            <option>
              Punjab
            </option>

            <option>
              Maharashtra
            </option>

            <option>
              Kerala
            </option>

            <option>
              Tamil Nadu
            </option>

          </select>

          {/* District */}

          <select
            value={district}
            onChange={(e) =>
              setDistrict(
                e.target.value
              )
            }
            className="backdrop-blur-lg bg-white/40 border border-white/30 shadow-lg p-4 rounded-2xl outline-none text-sm md:text-base"
          >

            <option value="">
              Select District
            </option>

            {stateName &&
              districtOptions[
                stateName
              ]?.map(
                (
                  districtName,
                  index
                ) => (

                <option
                  key={index}
                  value={districtName}
                >

                  {districtName}

                </option>

              ))
            }

          </select>

          {/* Commodity */}

          <input
            type="text"
            placeholder="Commodity"
            value={commodity}
            onChange={(e) =>
              setCommodity(
                e.target.value
              )
            }
            className="backdrop-blur-lg bg-white/40 border border-white/30 shadow-lg p-4 rounded-2xl outline-none text-sm md:text-base"
          />

          {/* Search Button */}

          <button
            onClick={fetchPrices}
            className="bg-green-700 hover:bg-green-800 text-white font-bold rounded-2xl shadow-xl transition-all duration-300 py-4"
          >

            Search

          </button>

        </div>

        {/* Example Searches */}

        <div className="backdrop-blur-lg bg-white/30 border border-white/20 rounded-3xl p-4 md:p-6 mb-8 md:mb-10 shadow-lg">

          <h3 className="text-xl md:text-2xl font-bold text-green-700 mb-4">

            Example Searches 🚀

          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-gray-700 text-sm md:text-base">

            <div>
              🌾 Karnataka + Mysore + Drumstick
            </div>

            <div>
              🌾 Karnataka + Davangere + Beans
            </div>

            <div>
              🌾 Punjab + Pathankot + Tomato
            </div>

          </div>

        </div>

        {/* Skeleton Loading */}

        {loading && (

          <>

            {/* Chart Skeleton */}

            <div className="backdrop-blur-lg bg-white/30 rounded-3xl p-6 mb-8 animate-pulse">

              <div className="h-8 bg-white/50 rounded w-1/3 mb-6"></div>

              <div className="h-[300px] bg-white/40 rounded-3xl"></div>

            </div>

            {/* Analytics Skeleton */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

              {[1, 2, 3].map(
                (item) => (

                <div
                  key={item}
                  className="backdrop-blur-lg bg-white/30 rounded-3xl p-8 animate-pulse"
                >

                  <div className="h-6 bg-white/50 rounded mb-4"></div>

                  <div className="h-12 bg-white/50 rounded"></div>

                </div>

              ))}

            </div>

            {/* Cards Skeleton */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

              {[1, 2, 3, 4, 5, 6].map(
                (item) => (

                <div
                  key={item}
                  className="backdrop-blur-lg bg-white/30 rounded-3xl p-6 animate-pulse"
                >

                  <div className="h-8 bg-white/50 rounded mb-6"></div>

                  <div className="space-y-4">

                    <div className="h-4 bg-white/50 rounded"></div>

                    <div className="h-4 bg-white/50 rounded"></div>

                    <div className="h-4 bg-white/50 rounded"></div>

                    <div className="h-4 bg-white/50 rounded"></div>

                  </div>

                </div>

              ))}

            </div>

          </>

        )}

        {/* Error */}

        {error && (

          <div className="bg-red-100/80 backdrop-blur-lg text-red-700 p-5 rounded-3xl shadow-lg mb-8">

            {error}

          </div>

        )}

        {/* No Data */}

        {!loading &&
          prices.length === 0 &&
          !error && (

          <div className="bg-yellow-100/70 backdrop-blur-lg text-yellow-900 p-6 md:p-8 rounded-3xl shadow-lg">

            <h2 className="text-2xl md:text-3xl font-bold mb-3">

              No Crop Data Found 🌾

            </h2>

            <p className="text-sm md:text-base">

              Try another state, district, or commodity.

            </p>

          </div>

        )}

        {/* Results */}

        {!loading &&
          prices.length > 0 && (

          <>

            {/* Chart */}

            <div className="backdrop-blur-xl bg-white/30 border border-white/20 rounded-3xl shadow-2xl p-3 md:p-6 mb-8 md:mb-10 overflow-x-auto">

              <PriceChart prices={prices} />

            </div>

            {/* Analytics */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 md:mb-10">

              <div className="backdrop-blur-xl bg-green-200/30 border border-white/20 rounded-3xl p-6 md:p-8 shadow-xl">

                <h3 className="text-lg md:text-xl font-bold text-green-700 mb-3">

                  Total Markets

                </h3>

                <p className="text-4xl md:text-5xl font-black text-green-900">

                  {prices.length}

                </p>

              </div>

              <div className="backdrop-blur-xl bg-blue-200/30 border border-white/20 rounded-3xl p-6 md:p-8 shadow-xl">

                <h3 className="text-lg md:text-xl font-bold text-blue-700 mb-3">

                  Highest Price

                </h3>

                <p className="text-3xl md:text-5xl font-black text-blue-900 break-words">

                  ₹

                  {Math.max(
                    ...prices.map(
                      (item) =>
                        Number(
                          item.Max_Price
                        )
                    )
                  )}

                </p>

              </div>

              <div className="backdrop-blur-xl bg-red-200/30 border border-white/20 rounded-3xl p-6 md:p-8 shadow-xl">

                <h3 className="text-lg md:text-xl font-bold text-red-700 mb-3">

                  Lowest Price

                </h3>

                <p className="text-3xl md:text-5xl font-black text-red-900 break-words">

                  ₹

                  {Math.min(
                    ...prices.map(
                      (item) =>
                        Number(
                          item.Min_Price
                        )
                    )
                  )}

                </p>

              </div>

            </div>

            {/* Cards */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

              {prices.map(
                (item, index) => (

                <div
                  key={index}
                  className="backdrop-blur-xl bg-white/30 border border-white/20 shadow-2xl rounded-3xl p-5 md:p-7 hover:scale-[1.02] transition duration-300"
                >

                  <h3 className="text-2xl md:text-3xl font-black text-green-700 mb-5 break-words">

                    {item.Commodity}

                  </h3>

                  <div className="space-y-3 text-gray-700 text-sm md:text-base">

                    <p>

                      <strong>State:</strong>
                      {" "}
                      {item.State}

                    </p>

                    <p>

                      <strong>District:</strong>
                      {" "}
                      {item.District}

                    </p>

                    <p>

                      <strong>Market:</strong>
                      {" "}
                      {item.Market}

                    </p>

                    <p>

                      <strong>Variety:</strong>
                      {" "}
                      {item.Variety}

                    </p>

                    <p className="text-green-700 font-bold">

                      Min:
                      {" "}
                      ₹{item.Min_Price}

                    </p>

                    <p className="text-blue-700 font-bold">

                      Max:
                      {" "}
                      ₹{item.Max_Price}

                    </p>

                    <p className="text-red-700 font-black text-xl md:text-2xl">

                      ₹{item.Modal_Price}

                    </p>

                    <p className="text-xs md:text-sm text-gray-500">

                      {item.Arrival_Date}

                    </p>

                  </div>

                </div>

              ))}

            </div>

          </>

        )}

      </div>

    </div>
  );
}

export default CropPriceCard;