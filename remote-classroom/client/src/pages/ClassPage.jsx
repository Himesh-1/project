import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import { saveAs } from "file-saver";

export default function ClassPage() {
    const { id } = useParams();
    const [classData, setClassData] = useState(null);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState("materials");
    const [materials, setMaterials] = useState([]);
    const [file, setFile] = useState(null);
    const [isTeacher, setIsTeacher] = useState(false);

    // fetch class details and user role
    useEffect(() => {
        const fetchClassDetails = async () => {
            try {
                const [classRes, profileRes] = await Promise.all([
                    API.get(`/classes/${id}`),
                    API.get("/auth/profile"), // Assuming you have a profile route
                ]);
                setClassData(classRes.data);
                setIsTeacher(profileRes.data.role === "teacher");
            } catch (err) {
                setError("Failed to load class details.");
            }
        };
        fetchClassDetails();
    }, [id]);

    // fetch materials
    useEffect(() => {
        API.get(`/materials/${id}`)
            .then((res) => setMaterials(res.data))
            .catch((err) => console.error("Error loading materials:", err));
    }, [id]);

    // upload material
    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);
        formData.append("classId", id);

        try {
            await API.post("/materials", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setFile(null);
            // reload list
            const res = await API.get(`/materials/${id}`);
            setMaterials(res.data);
        } catch (err) {
            console.error("Upload failed:", err.response ? err.response.data : err);
        }
    };

    const handleDownload = async (materialId, filename) => {
        try {
            const res = await API.get(`/materials/${materialId}/download`, {
                responseType: 'blob'
            });
            saveAs(res.data, filename);
        } catch (err) {
            console.error("Download failed:", err);
        }
    }

    if (error) return <p className="p-6 text-red-500">{error}</p>;
    if (!classData) return <p className="p-6">Loading...</p>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold">{classData.title}</h1>
            <p className="mb-4">{classData.description || "No description provided."}</p>

            {/* Tabs */}
            <div className="space-x-4 mb-6">
                <button
                    className={`px-4 py-2 rounded ${activeTab === "materials" ? "bg-blue-600 text-white" : "bg-gray-200"
                        }`}
                    onClick={() => setActiveTab("materials")}
                >
                    Materials
                </button>
                <button
                    className={`px-4 py-2 rounded ${activeTab === "doubts" ? "bg-green-600 text-white" : "bg-gray-200"
                        }`}
                    onClick={() => setActiveTab("doubts")}
                >
                    Doubts
                </button>
                <button
                    className={`px-4 py-2 rounded ${activeTab === "assignments" ? "bg-purple-600 text-white" : "bg-gray-200"
                        }`}
                    onClick={() => setActiveTab("assignments")}
                >
                    Assignments
                </button>
            </div>

            {/* Tab content */}
            {activeTab === "materials" && (
                <div>
                    {/* Teacher upload form */}
                    {isTeacher && (
                        <form onSubmit={handleUpload} className="mb-4">
                            <input
                                type="file"
                                onChange={(e) => setFile(e.target.files[0])}
                                className="mb-2"
                            />
                            <button
                                type="submit"
                                className="bg-blue-500 text-white px-4 py-2 rounded"
                            >
                                Upload
                            </button>
                        </form>
                    )}

                    {/* List of materials */}
                    <ul className="space-y-2">
                        {materials.map((m) => (
                            <li key={m._id} className="border p-2 rounded flex justify-between">
                                <span>{m.filename}</span>
                                <button
                                    onClick={() => handleDownload(m._id, m.filename)}
                                    className="text-blue-600 underline"
                                >
                                    Download
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {activeTab === "doubts" && <p>❓ Doubts will go here...</p>}
            {activeTab === "assignments" && <p>📝 Assignments will go here...</p>}
        </div>
    );
}
