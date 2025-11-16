import React from "react";

export default function EventDetailsModal({ visible, event, onClose, onDelete, onEdit }) {
  if (!visible || !event) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-2xl w-[92%] max-w-md animate-fadeIn relative">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 dark:text-gray-300 text-2xl"
        >
          ×
        </button>

        <div
          className="h-2.5 w-full rounded-full mb-4"
          style={{ backgroundColor: event.color || "#2563EB" }}
        />

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {event.title}
        </h2>

        <div className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          {event.date} • {event.time}
        </div>

        {event.description ? (
          <p className="text-gray-700 dark:text-gray-200 leading-relaxed mb-4">
            {event.description}
          </p>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 mb-4">No description.</p>
        )}

        {/* BUTTONS */}
        <div className="flex justify-end gap-3 mt-5">
          <button
            onClick={() => onEdit(event)}
            className="px-4 py-2 rounded-lg bg-blue-600 dark:bg-blue-500 text-white hover:opacity-90"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(event.id)}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:opacity-80"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
