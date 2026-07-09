import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeAudio } from "../api/api";

function UploadCard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) {
      alert("Please select an audio file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await analyzeAudio(formData);

      console.log(response.data);

      navigate("/dashboard", {
        state: response.data,
      });

    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        alert("Analysis failed.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-2xl">

      <h2 className="text-3xl font-bold mb-4">
        Upload Sales Call
      </h2>

      <p className="text-gray-500 mb-6">
        Upload a WAV, MP3, or M4A sales call recording.
      </p>

      <input
        type="file"
        accept=".wav,.mp3,.m4a"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-6 block w-full border rounded-lg p-3"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl w-full"
      >
        {loading ? "Analyzing..." : "Analyze Sales Call"}
      </button>

    </div>
  );
}

export default UploadCard;