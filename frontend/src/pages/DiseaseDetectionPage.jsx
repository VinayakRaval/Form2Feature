import Sidebar from "../components/Sidebar";

function DiseaseDetectionPage() {

  return (

    <div className="flex">

      <Sidebar />

      <div className="ml-72 p-8 w-full bg-green-50 min-h-screen">

        <h1 className="text-4xl font-bold text-green-700 mb-8">

          Disease Detection 🦠

        </h1>

        <div className="bg-white p-8 rounded-2xl shadow-lg">

          <p className="text-lg text-gray-700">

            Upload crop images for disease prediction.

          </p>

        </div>

      </div>

    </div>
  );
}

export default DiseaseDetectionPage;