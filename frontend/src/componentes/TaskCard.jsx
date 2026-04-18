import React, { useState } from "react";
import { deleteTask, runTask } from "../utils/api";
import TaskLogs from "./TaskLogs"; // ✅ import fix

const STATUS_STYLES = {
  pending: "bg-yellow-400/20 text-yellow-300",
  running: "bg-blue-400/20 text-blue-300",
  completed: "bg-green-400/20 text-green-300",
  failed: "bg-red-400/20 text-red-300",
};

function TaskCard({ task, onDelete, onUpdate }) {
  // ✅ FIXED PROPS
  const [loading, setLoading] = useState("");
  const [showLogs, setShowLogs] = useState(false);

  const realTask = task?.task || task; // safe handling

  const handleDelete = async () => {
    if (!window.confirm("Delete this task?")) return;

    setLoading("delete");

    try {
      console.log(realTask._id, "idddddddddd");

      //  API CALL WITH ID
      await deleteTask(realTask._id);

      //  UI update
      if (typeof onDelete === "function") {
        onDelete(realTask._id);
      }
    } catch (err) {
      console.error("Delete error:", err);
    } finally {
      setLoading("");
    }
  };

  //  RUN TASK
  const handleRun = async () => {
    setLoading("run");

    try {
      const taskId = realTask?._id || realTask?.id;

      if (!taskId) {
        console.error("❌ Task ID missing", realTask);
        return;
      }

      const { data } = await runTask(taskId);

      console.log("Run response:", data);

      const updatedTask = data?.task || data;

      if (typeof onUpdate === "function") {
        onUpdate(updatedTask);
      } else {
        console.error("❌ onUpdate is not a function");
      }
    } catch (err) {
      console.error("Run error:", err);
    } finally {
      setLoading("");
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 shadow-lg hover:shadow-xl transition">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold text-white">{realTask.title}</h4>

        <span
          className={`px-3 py-1 text-xs rounded-full font-semibold ${
            STATUS_STYLES[realTask.status] || STATUS_STYLES.pending
          }`}
        >
          {realTask.status}
        </span>
      </div>

      {/* DESCRIPTION */}
      {realTask.description && (
        <p className="text-sm text-gray-200 mt-2">{realTask.description}</p>
      )}

      {/* RESULT */}
      {realTask.result && (
        <div className="text-sm text-green-200 bg-green-500/20 border border-green-400/30 rounded-lg px-3 py-2 mt-3">
          <strong>Output:</strong> {realTask.result}
        </div>
      )}

      {/* ACTIONS */}
      <div className="flex gap-2 mt-4">
        {/* RUN */}
        <button
          onClick={handleRun}
          disabled={loading === "run" || realTask.status === "running"}
          className="px-3 py-1 text-sm rounded-lg bg-indigo-500 hover:bg-indigo-600 transition disabled:opacity-50"
        >
          {loading === "run" ? "Starting..." : "Run"}
        </button>

        {/* LOGS */}
        <button
          onClick={() => setShowLogs(!showLogs)}
          className="px-3 py-1 text-sm rounded-lg bg-white/20 hover:bg-white/30 transition"
        >
          {showLogs ? "Hide Logs" : "Logs"}
        </button>

        {/* DELETE */}
        <button
          onClick={handleDelete}
          disabled={loading === "delete"}
          className="px-3 py-1 text-sm rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 transition disabled:opacity-50"
        >
          {loading === "delete" ? "Deleting..." : "Delete"}
        </button>
      </div>

      {/* LOGS PANEL */}
      {showLogs && (
        <div className="mt-4">
          <TaskLogs task={realTask} />
        </div>
      )}
    </div>
  );
}

export default TaskCard;
