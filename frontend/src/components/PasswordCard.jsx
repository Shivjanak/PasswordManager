import { useState } from "react";
import API from "../api/axios";

export default function PasswordCard({ data, refresh }) {
  const [show, setShow] = useState(false);

  const handleDelete = async () => {
    await API.delete(`/passwords/${data._id}`);
    refresh();
  };

  return (
    <div className="p-4 border rounded-xl shadow">
      <h3 className="font-bold">{data.website}</h3>
      <p>{data.username}</p>

      <p>
        {show ? data.password : "••••••"}
        <button onClick={() => setShow(!show)}>👁</button>
      </p>

      <button
        onClick={() => navigator.clipboard.writeText(data.password)}
        className="text-blue-500"
      >
        Copy
      </button>

      <button onClick={handleDelete} className="text-red-500">
        Delete
      </button>
    </div>
  );
}