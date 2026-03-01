"use client";
const API = process.env.NEXT_PUBLIC_API_URL;
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

interface Task {
    id: string;
    title: string;
    description: string;
    status: boolean;
}

export default function Dashboard() {
    const router = useRouter();

    const [tasks, setTasks] = useState<Task[]>([]);
    const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [filter, setFilter] =
        useState<"all" | "completed" | "pending">("all");

    const [editTask, setEditTask] = useState<Task | null>(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");

    // ================= FETCH =================
    const fetchTasks = async (token: string) => {
        setLoading(true);
        const res = await api.getTasks(token);
        setTasks(res.tasks || []);
        setLoading(false);
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
            return;
        }
        fetchTasks(token);
    }, []);

    // ================= FILTER =================
    useEffect(() => {
        let updated = [...tasks];

        if (filter === "completed")
            updated = updated.filter((t) => t.status);
        if (filter === "pending")
            updated = updated.filter((t) => !t.status);

        if (search.trim()) {
            updated = updated.filter((t) =>
                t.title.toLowerCase().includes(search.toLowerCase())
            );
        }

        setFilteredTasks(updated);
    }, [tasks, filter, search]);

    // ================= CREATE =================
    const handleCreate = async () => {
        const token = localStorage.getItem("token");
        if (!token || !title.trim()) return;

        await api.createTask(token, {
            title,
            description,
        });

        setTitle("");
        setDescription("");

        // Refetch safely
        fetchTasks(token);
    };
    // ================= TOGGLE =================
    const handleToggle = async (task: Task) => {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await fetch(
             `${API}/tasks/${task.id}/toggle`,
            {
                method: "PATCH",
                headers: { Authorization: `Bearer ${token}` },
            }
        );

        const updatedTask = await res.json();

        setTasks((prev) =>
            prev.map((t) =>
                t.id === updatedTask.id ? updatedTask : t
            )
        );
    };

    // ================= DELETE =================
    const handleDelete = async (taskId: string) => {
        const token = localStorage.getItem("token");
        if (!token) return;

        await fetch(`${API}/tasks/${taskId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        });

        setTasks((prev) =>
            prev.filter((t) => t.id !== taskId)
        );
    };

    // ================= EDIT =================
    const handleEditOpen = (task: Task) => {
        setEditTask(task);
        setEditTitle(task.title);
        setEditDescription(task.description);
    };

    const handleEditSave = async () => {
        const token = localStorage.getItem("token");
        if (!token || !editTask) return;

        const res = await fetch(
           `${API}/tasks/${editTask.id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title: editTitle,
                    description: editDescription,
                }),
            }
        );

        const updatedTask = await res.json();

        setTasks((prev) =>
            prev.map((t) =>
                t.id === updatedTask.id ? updatedTask : t
            )
        );

        setEditTask(null);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    return (
        <div className="min-h-screen bg-[#fff6f2] p-8">
            <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-[#f3d5ff]">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-[#b76df0]">
                        Task Dashboard
                    </h1>
                    <button
                        onClick={handleLogout}
                        className="bg-[#ff9aa2] hover:bg-[#ff7f8c] text-white px-4 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                </div>

                {/* Create */}
                <div className="flex flex-col md:flex-row gap-3 mb-6">
                    <input
                        className="border border-[#e4c1ff] p-2 rounded-lg w-full text-black focus:ring-2 focus:ring-[#d291ff]"
                        placeholder="Task Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <input
                        className="border border-[#e4c1ff] p-2 rounded-lg w-full text-black focus:ring-2 focus:ring-[#d291ff]"
                        placeholder="Description"
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                    />
                    <button
                        onClick={handleCreate}
                        className="bg-[#b76df0] hover:bg-[#a855f7] text-white px-6 rounded-lg"
                    >
                        Add
                    </button>
                </div>

                {/* Search */}
                <input
                    className="border border-[#e4c1ff] p-2 rounded-lg w-full mb-6 text-black focus:ring-2 focus:ring-[#d291ff]"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {/* Tasks */}
                {loading && <p className="text-black">Loading...</p>}

                <div className="space-y-4">
                    {filteredTasks
                        .filter((task) => task && task.id)
                        .map((task) => (
                            <div
                                key={task.id}
                                className={`p-4 rounded-xl shadow-md flex justify-between items-center ${task.status
                                        ? "bg-[#f3e8ff] border-2 border-[#b76df0]"
                                        : "bg-[#fff1e6]"
                                    }`}
                            >
                                <div>
                                    <h3
                                        className={`font-bold text-lg ${task.status
                                                ? "line-through text-[#9b59b6]"
                                                : "text-black"
                                            }`}
                                    >
                                        {task.title}
                                    </h3>
                                    <p className="text-black text-sm">
                                        {task.description}
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleToggle(task)}
                                        className="bg-[#ffd166] hover:bg-[#ffc43d] text-black px-3 py-1 rounded"
                                    >
                                        Toggle
                                    </button>

                                    <button
                                        onClick={() => handleEditOpen(task)}
                                        className="bg-[#6ec6ff] hover:bg-[#4dabf7] text-white px-3 py-1 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(task.id)
                                        }
                                        className="bg-[#ff6b6b] hover:bg-[#fa5252] text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                </div>

                {/* Modal */}
                {editTask && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-xl w-96 shadow-2xl">
                            <h2 className="text-xl font-bold mb-4 text-[#b76df0]">
                                Edit Task
                            </h2>

                            <input
                                className="border border-[#e4c1ff] p-2 rounded w-full mb-3 text-black"
                                value={editTitle}
                                onChange={(e) =>
                                    setEditTitle(e.target.value)
                                }
                            />

                            <input
                                className="border border-[#e4c1ff] p-2 rounded w-full mb-3 text-black"
                                value={editDescription}
                                onChange={(e) =>
                                    setEditDescription(e.target.value)
                                }
                            />

                            <div className="flex justify-end gap-3">
                                <button
                                    onClick={() => setEditTask(null)}
                                    className="bg-gray-300 px-4 py-2 rounded"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleEditSave}
                                    className="bg-[#b76df0] text-white px-4 py-2 rounded"
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}