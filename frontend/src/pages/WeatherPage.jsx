import Sidebar from "../components/Sidebar";
import WeatherCard from "../components/WeatherCard";

function WeatherPage() {

  return (

    <div className="flex">

      <Sidebar />

      <div className="ml-72 p-8 w-full bg-green-50 min-h-screen">

        <h1 className="text-4xl font-bold text-green-700 mb-8">

          Weather Forecast 🌦️

        </h1>

        <WeatherCard />

      </div>

    </div>
  );
}

export default WeatherPage;