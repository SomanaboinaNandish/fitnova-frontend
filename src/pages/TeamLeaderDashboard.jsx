import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getHistory } from "../api/api";

function TeamLeaderDashboard() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await getHistory();
      setHistory(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const totalCalls = history.length;

  const averageScore =
    totalCalls > 0
      ? (
          history.reduce(
            (sum, item) => sum + item.analysis.overall_score,
            0
          ) / totalCalls
        ).toFixed(1)
      : 0;

  const needsCoaching = history.filter(
    (item) => item.analysis.overall_score < 60
  ).length;

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-10">
          👨‍💼 Team Leader Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-xl font-bold">
              Total Calls
            </h2>

            <p className="text-5xl mt-4">
              {totalCalls}
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-xl font-bold">
              Average Score
            </h2>

            <p className="text-5xl mt-4 text-blue-600">
              {averageScore}
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-xl font-bold">
              Needs Coaching
            </h2>

            <p className="text-5xl mt-4 text-red-600">
              {needsCoaching}
            </p>
          </div>

        </div>

        <div className="bg-white rounded-xl shadow mt-10 p-6">

          <h2 className="text-2xl font-bold mb-6">
            Recent Calls
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left py-3">
                  User
                </th>

                <th className="text-left">
                  Score
                </th>

                <th className="text-left">
                  Sentiment
                </th>

              </tr>

            </thead>

            <tbody>

              {history.map((item) => (

                <tr key={item._id} className="border-b">

                  <td className="py-3">
                    {item.user_email}
                  </td>

                  <td>
                    {item.analysis.overall_score}
                  </td>

                  <td>
                    {item.analysis.customer_sentiment}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default TeamLeaderDashboard;