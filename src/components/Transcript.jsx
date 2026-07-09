function Transcript({ conversation }) {
  if (!conversation) {
    return null;
  }

  const lines = conversation
    .split("\n")
    .filter((line) => line.trim() !== "");

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        🗣 Conversation Transcript
      </h2>

      <div className="space-y-4">

        {lines.map((line, index) => {

          const isAgent = line.startsWith("Speaker A");

          return (

            <div
              key={index}
              className={`flex ${
                isAgent ? "justify-start" : "justify-end"
              }`}
            >

              <div
                className={`max-w-2xl rounded-2xl px-5 py-3 shadow
                  ${
                    isAgent
                      ? "bg-blue-100"
                      : "bg-green-100"
                  }`}
              >

                <div className="font-bold mb-2">
                  {isAgent ? "🎧 Sales Agent" : "👤 Customer"}
                </div>

                <div>
                  {line.replace("Speaker A:", "").replace("Speaker B:", "")}
                </div>

              </div>

            </div>

          );
        })}

      </div>

    </div>
  );
}

export default Transcript;