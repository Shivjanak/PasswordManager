import { useState } from "react";
import API from "../api/axios";

export default function PasswordForm({ refresh }) {
  const [form, setForm] = useState({
    website: "",
    username: "",
    password: "",
    description: "",
  });

  const handleSubmit = async () => {
    await API.post("/passwords", form);
    refresh();
  };

  return (
    <div className="bg-gray-100 p-4 rounded-xl">
      <input placeholder="Website" onChange={e => setForm({...form, website:e.target.value})} />
      <input placeholder="Username" onChange={e => setForm({...form, username:e.target.value})} />
      <input placeholder="Password" onChange={e => setForm({...form, password:e.target.value})} />
      <button onClick={handleSubmit}>Save</button>
    </div>
  );
}