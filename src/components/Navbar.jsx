import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  let role = "advisor";

  if (token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      role = payload.role;
    } catch (error) {
      console.error(error);
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token");

    alert("Logged out successfully!");

    navigate("/login");
  };

  const dashboardPath =
    role === "sales_director"
      ? "/director"
      : role === "team_leader"
      ? "/team"
      : "/advisor";

  const dashboardName =
    role === "sales_director"
      ? "Director Dashboard"
      : role === "team_leader"
      ? "Team Dashboard"
      : "Advisor Dashboard";

  return (
    <nav className="bg-blue-700 shadow-md">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to={dashboardPath}
          className="text-2xl font-bold text-white"
        >
          FitNova AI Sales Intelligence
        </Link>

        <div className="flex items-center space-x-6">

          <Link
            to={dashboardPath}
            className="text-white hover:text-gray-200"
          >
            {dashboardName}
          </Link>

          <Link
            to="/history"
            className="text-white hover:text-gray-200"
          >
            History
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;