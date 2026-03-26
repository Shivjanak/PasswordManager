import { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const nav = useNavigate();

    // 🌙 DEFAULT DARK MODE
    useEffect(() => {
    document.documentElement.classList.add("dark");

    if (localStorage.getItem("token")) {
        nav("/dashboard");
    }
    }, []);

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-black">

      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg w-80">

        <h2 className="text-2xl mb-4 text-center font-bold dark:text-white">
          Login
        </h2>

        <input
          className="w-full mb-2 p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="w-full mb-2 p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full p-2 rounded mt-2 hover:bg-blue-600"
        >
          Login
        </button>

        {/* 🔗 NAVIGATION LINK */}
        <p className="text-sm text-center mt-3 text-gray-500 dark:text-gray-400">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-500">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}