import React from "react";

export default function EventModal({ visible, onClose, selectedDate, events }) {
  if (!visible || !selectedDate) return null;

  const formatted = selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md animate-fadeIn">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Events on {formatted}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            &times;
          </button>
        </div>

        {/* Event List */}
        {events.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No events on this day.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {events.map((ev, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl text-white shadow-sm"
                style={{ backgroundColor: ev.color }}
              >
                <div className="font-semibold">{ev.title}</div>
                <div className="text-sm opacity-90">{ev.time}</div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
