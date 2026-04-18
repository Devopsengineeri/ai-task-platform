import React, { useState } from "react";
import { createTask } from "../utils/api";

function TaskForm(onTaskCreated) {
  const [form, setForm] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlerChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await createTask(form);
      setForm({ title: "", description: "" });
      onTaskCreated(data); // pass new task up to dashboard
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 w-full max-w-md text-white">
        <h2 className="text-2xl font-bold text-center mb-6">Create Task 🚀</h2>

        {error && (
          <p className="text-red-300 text-sm mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <input
            type="text"
            name="title"
            placeholder="Task Title"
            value={form.title}
            onChange={handlerChange}
            required
            className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-xl placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />

          {/* Description */}
          <textarea
            name="description"
            placeholder="Task Description"
            value={form.description}
            onChange={handlerChange}
            required
            rows="4"
            className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-xl placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-purple-300"
          />

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 hover:scale-105 transition duration-300 font-semibold disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
