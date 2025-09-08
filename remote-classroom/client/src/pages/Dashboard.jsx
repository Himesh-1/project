import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

export default function Dashboard() {
  const [classes, setClasses] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Decode role from token payload (simplified way)
    const token = localStorage.getItem("token");
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setRole(payload.role || "");
    }

    // Fetch classes
    API.get("/classes")
      .then((res) => setClasses(res.data))
      .catch((err) => console.error(err));
  }, []);

  const createClass = async () => {
    try {
      const res = await API.post("/classes", {
        title,
        description,
        schedule: { start: new Date(), durationMin: 60 },
      });
      setClasses([...classes, res.data]);
      setTitle("");
      setDescription("");
    } catch (err) {
      alert(err.response?.data?.message || "Error creating class");
    }
  };

  const joinClass = async (id) => {
    try {
      await API.post(`/classes/${id}/join`);
      navigate(`/class/${id}`); // redirect after joining
    } catch (err) {
      alert(err.response?.data?.message || "Error joining class");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      {role === "teacher" && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Create Class</h2>
          <input
            className="border p-2 mr-2"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="border p-2 mr-2"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={createClass}
          >
            Create
          </button>
        </div>
      )}

      <h2 className="text-lg font-semibold mb-2">All Classes</h2>
      <ul className="space-y-2">
        {classes.map((c) => (
          <li
            key={c._id}
            className="border p-3 rounded flex justify-between items-center"
          >
            <Link
              to={`/class/${c._id}`}
              className="flex-1 hover:bg-gray-100 p-2 rounded"
            >
              <h3 className="font-bold">{c.title}</h3>
              <p>{c.description}</p>
            </Link>

            {role === "student" && (
              <button
                className="bg-green-500 text-white px-3 py-1 rounded ml-4"
                onClick={() => joinClass(c._id)}
              >
                Join
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
