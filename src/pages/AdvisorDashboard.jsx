import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import ScoreCard from "../components/ScoreCard";
import Transcript from "../components/Transcript";
import { submitFeedback } from "../api/api";

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState("");
  const [sending, setSending] = useState(false);

  const data = location.state;

  if (!data) {
    return <Navigate to="/" />;
  }

  const analysis = data.analysis;

  const handleFeedback = async () => {
    if (!feedback.trim()) {
      alert("Please enter your feedback.");
      return;
    }

    try {
      setSending(true);

      await submitFeedback({
        analysis_id: data.analysis_id || data._id,
        feedback,
      });

      alert("Feedback submitted successfully!");

      setFeedback("");

    } catch (error) {
      console.error(error);
      alert("Unable to submit feedback.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Sales Call Analysis
        </h1>

        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          🎤 Analyze Another Call
        </button>

      </div>

      {/* Overall Score */}

      <div className="bg-blue-700 text-white rounded-2xl shadow-lg p-8 mb-8">

        <h2 className="text-xl">
          Overall Score
        </h2>

        <div className="text-6xl font-bold mt-4">
          {analysis.overall_score}/100
        </div>

      </div>

      {/* Score Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <ScoreCard
          title="Communication"
          score={analysis.communication_score}
          color="text-green-600"
        />

        <ScoreCard
          title="Rapport"
          score={analysis.rapport_building}
          color="text-blue-600"
        />

        <ScoreCard
          title="Objection Handling"
          score={analysis.objection_handling}
          color="text-orange-600"
        />

        <ScoreCard
          title="Closing"
          score={analysis.closing_score}
          color="text-red-600"
        />

      </div>

      {/* Sentiment */}

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">

        <h2 className="text-xl font-semibold mb-3">
          Customer Sentiment
        </h2>

        <p className="text-2xl">
          😊 {analysis.customer_sentiment}
        </p>

      </div>

      {/* Summary */}

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">

        <h2 className="text-2xl font-bold mb-4">
          Summary
        </h2>

        <p className="text-gray-700 leading-8">
          {analysis.summary}
        </p>

      </div>

      {/* Strengths */}

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">

        <h2 className="text-2xl font-bold text-green-700 mb-4">
          ✅ Strengths
        </h2>

        <ul className="list-disc ml-6 space-y-2">

          {analysis.strengths.map((item, index) => (
            <li key={index}>{item}</li>
          ))}

        </ul>

      </div>

      {/* Weaknesses */}

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">

        <h2 className="text-2xl font-bold text-red-700 mb-4">
          ❌ Weaknesses
        </h2>

        <ul className="list-disc ml-6 space-y-2">

          {analysis.weaknesses.map((item, index) => (
            <li key={index}>{item}</li>
          ))}

        </ul>

      </div>
            {/* Recommendations */}

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">

        <h2 className="text-2xl font-bold text-blue-700 mb-4">
          💡 Recommendations
        </h2>

        <ul className="list-disc ml-6 space-y-2">

          {analysis.recommendations.map((item, index) => (
            <li key={index}>{item}</li>
          ))}

        </ul>

      </div>
      {/* AI Detected Issues */}

{analysis.issues && analysis.issues.length > 0 && (

<div className="bg-white rounded-xl shadow-md p-6 mb-8">

<h2 className="text-2xl font-bold mb-6">
🚨 AI Detected Issues
</h2>

<div className="space-y-4">

{analysis.issues.map((issue,index)=>(

<div
key={index}
className="border rounded-lg p-5 bg-gray-50"
>

<div className="flex justify-between">

<span
className={`font-bold ${
issue.severity==="High"
? "text-red-600"
: issue.severity==="Medium"
? "text-yellow-600"
: "text-green-600"
}`}
>
{issue.severity}
</span>

<span className="text-gray-500">
{issue.timestamp}
</span>

</div>

<p className="italic mt-3">
"{issue.quote}"
</p>

<p className="mt-2 text-gray-700">
{issue.reason}
</p>

</div>

))}

</div>

</div>

)}

      {/* Transcript */}

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">

        <h2 className="text-2xl font-bold mb-6">
          🗣 Conversation Transcript
        </h2>

        <Transcript conversation={data.conversation} />

      </div>

      {/* Feedback */}

      <div className="bg-white rounded-xl shadow-md p-6">

        <h2 className="text-2xl font-bold mb-4">
          💬 Feedback
        </h2>

        <p className="text-gray-600 mb-4">
          Think the AI made an incorrect assessment? Help us improve by reporting it.
        </p>

        <textarea
          rows={5}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Describe what you think is incorrect..."
          className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex justify-end mt-4">

          <button
            onClick={handleFeedback}
            disabled={sending}
            className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg transition"
          >
            {sending
              ? "Submitting..."
              : "🚩 Report Incorrect Analysis"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;