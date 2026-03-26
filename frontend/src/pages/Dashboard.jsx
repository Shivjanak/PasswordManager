import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    website: "",
    username: "",
    password: "",
    description: "",
  });
  const [show, setShow] = useState({});
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    const res = await API.get("/passwords");
    setData(res.data);
  };

  useEffect(() => {
  const theme = localStorage.getItem("theme");

  if (theme === "light") {
    document.documentElement.classList.remove("dark");
  } else {
    document.documentElement.classList.add("dark");
  }

  fetchData();
}, []);

  const add = async () => {
    await API.post("/passwords", form);
    setForm({ website: "", username: "", password: "", description: "" });
    fetchData();
  };

  const del = async (id) => {
    await API.delete(`/passwords/${id}`);
    fetchData();
  };

  const toggleShow = (id) => {
    setShow({ ...show, [id]: !show[id] });
  };

  const filtered = data.filter((item) =>
    item.website.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-black text-black dark:text-white">

      <Navbar />

      <div className="p-4 md:p-6">

        {/* SEARCH */}
        <input
          className="w-full p-3 mb-4 rounded-lg border dark:bg-gray-800 dark:border-gray-700"
          placeholder="🔍 Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* FORM */}
        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">

          <input className="p-2 border rounded dark:bg-gray-800"
            placeholder="Website"
            value={form.website}
            onChange={(e)=>setForm({...form, website:e.target.value})}
          />

          <input className="p-2 border rounded dark:bg-gray-800"
            placeholder="Username"
            value={form.username}
            onChange={(e)=>setForm({...form, username:e.target.value})}
          />

          <input className="p-2 border rounded dark:bg-gray-800"
            placeholder="Password"
            value={form.password}
            onChange={(e)=>setForm({...form, password:e.target.value})}
          />

          <input className="p-2 border rounded dark:bg-gray-800"
            placeholder="Description"
            value={form.description}
            onChange={(e)=>setForm({...form, description:e.target.value})}
          />

          <button
            onClick={add}
            className="col-span-1 md:col-span-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            ➕ Save
          </button>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

          {filtered.map((d) => (
            <div
              key={d._id}
              className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-lg font-bold">{d.website}</h2>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                👤 {d.username}
              </p>

              <p className="mt-2">
                🔑 {show[d._id] ? d.password : "••••••"}
                <button
                  onClick={() => toggleShow(d._id)}
                  className="ml-2 text-blue-500"
                >
                  {show[d._id] ? "Hide" : "Show"}
                </button>
              </p>

              {d.description && (
                <p className="text-xs mt-2 text-gray-400">
                  📝 {d.description}
                </p>
              )}

              <div className="flex justify-between mt-3">
                <button
                  onClick={() => navigator.clipboard.writeText(d.password)}
                  className="text-green-500 text-sm"
                >
                  Copy
                </button>

                <button
                  onClick={() => del(d._id)}
                  className="text-red-500 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}