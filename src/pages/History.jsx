import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import {
  getHistory,
  deleteAnalysis,
} from "../api/api";

function History() {
  const [history, setHistory] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const response = await getHistory();
      setHistory(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this analysis?")) return;

    try {
      await deleteAnalysis(id);
      loadHistory();
    } catch (error) {
      console.error(error);
      alert("Unable to delete analysis.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-4xl font-bold">
              📞 Sales Call History
            </h1>

            <p className="text-gray-500 mt-2">
              Review all your previous AI sales call analyses.
            </p>

          </div>

          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            🎤 Analyze New Call
          </button>

        </div>

        {history.length === 0 ? (

          <div className="bg-white rounded-xl shadow-md p-10 text-center">

            <h2 className="text-2xl font-bold">
              No Analysis Available
            </h2>

            <p className="text-gray-500 mt-3">
              Upload a sales call to start generating AI insights.
            </p>

          </div>

        ) : (

          <div className="grid gap-6">

            {history.map((item) => (

              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
              >

                <div className="flex justify-between items-start">

                  <div className="space-y-3">

                    <h2 className="text-2xl font-bold text-blue-700">
                      ⭐ Overall Score: {item.analysis.overall_score}/100
                    </h2>

                    <p className="text-gray-600">
                      😊 Sentiment:
                      <span className="font-semibold ml-2">
                        {item.analysis.customer_sentiment}
                      </span>
                    </p>

                    <p className="text-gray-600">
                      📅 Date:
                      <span className="ml-2">
                        {new Date(item.created_at).toLocaleString()}
                      </span>
                    </p>

                    <p className="text-gray-600">
                      🎤 Audio:
                      <span className="ml-2">
                        {item.audio_path.split("\\").pop()}
                      </span>
                    </p>

                  </div>

                  <div className="flex flex-col gap-3">

                    <button
                      onClick={() =>
                        navigate("/dashboard", {
                          state: item,
                        })
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                    >
                      View Analysis
                    </button>

                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default History;