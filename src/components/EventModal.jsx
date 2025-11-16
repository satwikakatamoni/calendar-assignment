import React from "react";

export default function EventModal({
  visible,
  onClose,
  selectedDate,
  events = [],
  openEventDetails,
}) {
  if (!visible || !selectedDate) return null;

  const formatted = selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 w-[92%] max-w-md animate-fadeIn relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 dark:text-gray-300 text-2xl"
        >
          ×
        </button>

        <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">
          Events on {formatted}
        </h2>

        {events.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-6">
            No events on this day.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {events.map((ev, idx) => (
              <button
                key={idx}
                onClick={() => openEventDetails(ev)}
                className="w-full text-left p-4 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: ev.color || "#2563EB" }}
                    />
                    <div>
                      <div className="font-semibold text-gray-800 dark:text-gray-100">
                        {ev.title}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {ev.time}
                      </div>
                    </div>
                  </div>
                </div>

                {ev.description && (
                  <div className="mt-3 text-gray-700 dark:text-gray-300 text-sm">
                    {ev.description}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
