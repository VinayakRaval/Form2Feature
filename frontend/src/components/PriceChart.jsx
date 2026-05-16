import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend

} from "recharts";

function PriceChart({ prices = [] }) {

  // Safe Chart Data

  const chartData = prices.map(
    (item, index) => ({

      id: index + 1,

      commodity:
        item?.Commodity || "Unknown",

      minPrice:
        Number(
          item?.Min_Price || 0
        ),

      maxPrice:
        Number(
          item?.Max_Price || 0
        ),

      modalPrice:
        Number(
          item?.Modal_Price || 0
        )

    })
  );

  console.log(chartData);

  // No Data

  if (
    chartData.length === 0
  ) {

    return (

      <div className="bg-white p-6 rounded-2xl shadow-xl mt-8">

        <h2 className="text-2xl font-bold text-green-700 mb-4">

          Crop Price Trends 📈

        </h2>

        <p className="text-gray-500">

          No chart data available.

        </p>

      </div>
    );
  }

  return (

    <div className="bg-white p-6 rounded-2xl shadow-xl mt-8 w-full">

      <h2 className="text-3xl font-bold text-green-700 mb-6">

        Crop Price Trends 📈

      </h2>

      {/* IMPORTANT */}

      <div className="w-full h-[400px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 10,
              bottom: 10
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="commodity"
            />

            <YAxis />

            <Tooltip />

            <Legend />

            {/* Min Price */}

            <Line
              type="monotone"
              dataKey="minPrice"
              stroke="#22c55e"
              strokeWidth={3}
              activeDot={{ r: 8 }}
            />

            {/* Max Price */}

            <Line
              type="monotone"
              dataKey="maxPrice"
              stroke="#3b82f6"
              strokeWidth={3}
            />

            {/* Modal Price */}

            <Line
              type="monotone"
              dataKey="modalPrice"
              stroke="#ef4444"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default PriceChart;