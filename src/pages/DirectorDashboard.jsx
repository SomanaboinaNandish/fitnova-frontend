import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getHistory } from "../api/api";

function DirectorDashboard() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const response = await getHistory();
    setHistory(response.data);
  };

  const totalCalls = history.length;

  const averageScore =
    totalCalls
      ? (
          history.reduce(
            (sum, item) =>
              sum + item.analysis.overall_score,
            0
          ) / totalCalls
        ).toFixed(1)
      : 0;

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-10">
          🏢 Sales Director Dashboard
        </h1>

        <div className="grid grid-cols-2 gap-6">

          <div className="bg-white rounded-xl shadow p-8">

            <h2 className="text-xl font-bold">
              Organization Calls
            </h2>

            <p className="text-6xl mt-4">
              {totalCalls}
            </p>

          </div>

          <div className="bg-white rounded-xl shadow p-8">

            <h2 className="text-xl font-bold">
              Organization Average
            </h2>

            <p className="text-6xl mt-4 text-blue-600">
              {averageScore}
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default DirectorDashboard;