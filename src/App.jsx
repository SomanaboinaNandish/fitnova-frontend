import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdvisorDashboard from "./pages/AdvisorDashboard";
import TeamLeaderDashboard from "./pages/TeamLeaderDashboard";
import DirectorDashboard from "./pages/DirectorDashboard";
import History from "./pages/History";

import PrivateRoute from "./routes/PrivateRoute";

function App() {
  return (
    <Routes>

      {/* Public */}

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* Advisor */}

      <Route
        path="/advisor"
        element={
          <PrivateRoute>
            <AdvisorDashboard />
          </PrivateRoute>
        }
      />

      {/* Team Leader */}

      <Route
        path="/team"
        element={
          <PrivateRoute>
            <TeamLeaderDashboard />
          </PrivateRoute>
        }
      />

      {/* Director */}

      <Route
        path="/director"
        element={
          <PrivateRoute>
            <DirectorDashboard />
          </PrivateRoute>
        }
      />

      {/* History */}

      <Route
        path="/history"
        element={
          <PrivateRoute>
            <History />
          </PrivateRoute>
        }
      />

    </Routes>
  );
}

export default App;