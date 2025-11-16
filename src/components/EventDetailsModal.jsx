import React from "react";

export default function EventDetailsModal({ visible, event, onClose }) {
  if (!visible || !event) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-96 p-6 rounded-2xl shadow-xl relative animate-fadeIn">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
        >
          ×
        </button>

        {/* Header */}
        <h2 className="text-xl font-bold mb-4">Event Details</h2>

        {/* Content */}
        <div className="flex flex-col gap-3">

          <div>
            <span className="font-semibold">Title: </span>
            {event.title}
          </div>

          <div>
            <span className="font-semibold">Time: </span>
            {event.time}
          </div>

          <div>
            <span className="font-semibold">Date: </span>
            {event.date}
          </div>

          <div>
            <span className="font-semibold">Description: </span>
            {event.description || "No description provided."}
          </div>

        </div>
      </div>
    </div>
  );
}
