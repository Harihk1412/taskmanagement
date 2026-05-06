import React from "react";

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const getStatusColor = (status) => {
    const colors = {
      "To Do": "bg-red-100 text-red-700 border-red-300",
      "In Progress": "bg-yellow-100 text-yellow-700 border-yellow-300",
      Done: "bg-green-100 text-green-700 border-green-300",
    };
    return colors[status] || "bg-gray-100 text-gray-700 border-gray-300";
  };

  const getStatusIcon = (status) => {
    const icons = {
      "To Do": "📋",
      "In Progress": "⚡",
      Done: "✅",
    };
    return icons[status] || "📌";
  };

  return (
    <div className="card animate-fadeIn hover:shadow-2xl group overflow-hidden">
      {/* Card Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 border-b border-gray-100">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="font-black text-gray-900 text-lg group-hover:text-blue-600 transition-colors line-clamp-2">
              {task.title}
            </h3>
            <p className="text-xs text-gray-600 mt-1 font-semibold">
              Created on {new Date(task.createdAt).toLocaleDateString()}
            </p>
          </div>
          <button
            onClick={onDelete}
            className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-all duration-200 transform hover:scale-110 opacity-0 group-hover:opacity-100"
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4">
        <p className="text-gray-700 text-sm leading-relaxed line-clamp-3 mb-4 font-semibold">
          {task.description || "No description provided"}
        </p>

        {/* Status Badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm font-black text-gray-800">Status:</span>
          <span className={`text-sm font-black px-3 py-1 rounded-full border-2 ${getStatusColor(task.status)}`}>
            {getStatusIcon(task.status)} {task.status}
          </span>
        </div>

        {/* Status Buttons */}
        <div className="flex gap-2 flex-wrap">
          {["To Do", "In Progress", "Done"].map((status) => (
            <button
              key={status}
              onClick={() => onStatusChange(task._id, status)}
              className={`text-xs font-black px-3 py-2 rounded-lg transition-all duration-200 ${
                task.status === status
                  ? "bg-blue-600 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200 transform hover:scale-105"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📌</span>
          <span className="text-xs text-gray-700 font-black">Task ID: {task._id.slice(0, 8)}...</span>
        </div>
      </div>
    </div>
  );
}
