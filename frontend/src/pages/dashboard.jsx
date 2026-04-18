import React, { useEffect, useState } from "react";
import TaskCard from "../componentes/TaskCard.jsx";
import TaskForm from "../componentes/TaskForm.jsx";
import { getTasks } from "../utils/api.js";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  // 🔐 AUTH + INITIAL LOAD
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    // decode user
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setUser(payload);
    } catch (err) {
      console.error("Token decode error:", err);
    }

    fetchTasks();
  }, []);

  // 📦 FETCH TASKS
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await getTasks();

      // safe handling of response
      const tasksData = res?.data?.tasks || res?.data || [];

      if (Array.isArray(tasksData)) {
        setTasks(tasksData);
      } else {
        console.error("Invalid tasks format:", tasksData);
        setTasks([]);
      }
    } catch (err) {
      console.error("Fetch tasks error:", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  // 🚪 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // ➕ CREATE TASK
  const handleTaskCreated = (newTask) => {
    if (!newTask) return;
    setTasks((prev) => [newTask, ...prev]);
  };

  // ❌ DELETE TASK
  const handleTaskDeleted = (taskId) => {
    setTasks((prev) => prev.filter((t) => t._id !== taskId));
  };

  // 🔄 UPDATE TASK (RUN / STATUS CHANGE)
  const handleTaskUpdated = (updatedTask) => {
    if (!updatedTask?._id) return;

    setTasks((prev) =>
      prev.map((t) => (t._id === updatedTask._id ? updatedTask : t)),
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white p-6">
      {/* 🔝 NAVBAR */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-wide">Task Manager 🚀</h1>

        <div className="flex items-center gap-4">
          {user && (
            <span className="text-sm text-gray-200">👋 {user.email}</span>
          )}

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* ➕ TASK FORM */}
      <div className="mb-8">
        <TaskForm onTaskCreated={handleTaskCreated} />
      </div>

      {/* 📋 TASK LIST */}
      {loading ? (
        <p className="text-center text-lg animate-pulse">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="text-center text-lg text-gray-200">
          No tasks yet. Create one 👆
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDelete={handleTaskDeleted}
              onUpdate={handleTaskUpdated}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
