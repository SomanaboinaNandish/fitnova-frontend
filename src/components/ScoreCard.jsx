function ScoreCard({ title, score, color }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h3 className="text-lg font-semibold text-gray-600 mb-3">
        {title}
      </h3>

      <div className={`text-4xl font-bold ${color}`}>
        {score}
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 mt-5">
        <div
          className={`h-3 rounded-full ${color.replace("text", "bg")}`}
          style={{ width: `${score}%` }}
        />
      </div>

    </div>
  );
}

export default ScoreCard;