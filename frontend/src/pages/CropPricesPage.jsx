import Sidebar from "../components/Sidebar";
import CropPriceCard from "../components/CropPriceCard";

function CropPricesPage() {

  return (

    <div className="flex">

      <Sidebar />

      <div className="ml-72 p-8 w-full bg-green-50 min-h-screen">

        <h1 className="text-4xl font-bold text-green-700 mb-8">

          Crop Market Prices 🌾

        </h1>

        <CropPriceCard />

      </div>

    </div>
  );
}

export default CropPricesPage;

