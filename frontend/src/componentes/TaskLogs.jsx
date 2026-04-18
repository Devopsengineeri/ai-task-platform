export default function TaskLogs({ task }) {
  if (!task) return null;

  const logs = [
    {
      time: task.createdAt,
      event: "Task created",
      status: "pending",
    },

    ...(task.status !== "pending"
      ? [
          {
            time: task.updatedAt,
            event: "Task started",
            status: "running",
          },
        ]
      : []),

    ...(task.status === "completed"
      ? [
          {
            time: task.updatedAt,
            event: "Task completed",
            status: "completed",
          },
        ]
      : []),

    ...(task.status === "failed"
      ? [
          {
            time: task.updatedAt,
            event: "Task failed",
            status: "failed",
          },
        ]
      : []),
  ];

  const statusStyles = {
    pending: "bg-yellow-400 shadow-yellow-300",
    running: "bg-blue-500 shadow-blue-400",
    completed: "bg-green-500 shadow-green-400",
    failed: "bg-red-500 shadow-red-400",
  };

  const statusIcons = {
    pending: "⏳",
    running: "⚡",
    completed: "✅",
    failed: "❌",
  };

  return (
    <div className="mt-8 p-6 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl text-white max-w-lg mx-auto">
      {/* Heading */}
      <h2 className="text-xl font-semibold mb-6 tracking-wide">
        Task Timeline
      </h2>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-3 top-0 w-[2px] h-full bg-white/20"></div>

        <div className="space-y-6">
          {logs.map((log, i) => (
            <div key={i} className="flex items-start gap-4 group">
              {/* Dot + Icon */}
              <div className="relative flex items-center justify-center">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-lg ${statusStyles[log.status]}`}
                >
                  {statusIcons[log.status]}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="text-sm font-medium group-hover:text-indigo-300 transition">
                  {log.event}
                </p>

                <p className="text-xs text-gray-300 mt-1">
                  {log.time ? new Date(log.time).toLocaleString() : "--"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Output Section */}
      {task.result && (
        <div className="mt-6 p-4 rounded-xl bg-green-500/20 border border-green-400 text-green-200 text-sm shadow-inner">
          <strong className="block mb-1">Output:</strong>
          {task.result}
        </div>
      )}
    </div>
  );
}
