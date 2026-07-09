import Navbar from "../components/Navbar";
import UploadCard from "../components/UploadCard";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="flex justify-center items-center py-20 px-6">
        <UploadCard />
      </div>

    </div>
  );
}

export default Home;