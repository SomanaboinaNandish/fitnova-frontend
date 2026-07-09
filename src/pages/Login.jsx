import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { loginUser } from "../api/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await loginUser(form);

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      alert("Login Successful!");

      const token = response.data.access_token;

localStorage.setItem("token", token);

// Decode JWT payload
const payload = JSON.parse(
  atob(token.split(".")[1])
);

const role = payload.role;

alert("Login Successful!");

if (role === "advisor") {
  navigate("/advisor");
}
else if (role === "team_leader") {
  navigate("/team");
}
else if (role === "sales_director") {
  navigate("/director");
}
else {
  navigate("/");
}

    } catch (error) {
      console.error(error);

      alert("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-8">
          Login
        </h1>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded-lg p-3"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border rounded-lg p-3"
            onChange={handleChange}
            required
          />

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white w-full p-3 rounded-lg"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-6">
          Don't have an account?

          <Link
            to="/register"
            className="text-blue-600 ml-2"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;