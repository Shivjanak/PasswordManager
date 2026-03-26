import { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "" });
  const nav = useNavigate();

  // 🌙 DEFAULT DARK MODE
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", form);
      nav("/");
    } catch (err) {
        console.log(err.response.data); // 👈 IMPORTANT
        alert(err.response.data.msg || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-black">

      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg w-80">

        <h2 className="text-2xl mb-4 text-center font-bold dark:text-white">
          Register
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
          onClick={handleRegister}
          className="bg-green-500 text-white w-full p-2 rounded mt-2 hover:bg-green-600"
        >
          Register
        </button>

        {/* 🔗 NAVIGATION LINK */}
        <p className="text-sm text-center mt-3 text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <Link to="/" className="text-blue-500">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}