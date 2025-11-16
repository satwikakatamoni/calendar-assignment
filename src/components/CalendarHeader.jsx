import React from "react";

export default function CalendarHeader({
  currentDate,
  onPrev,
  onNext,
  onToday,
  onAddEvent,
  theme,
  setTheme,
}) {
  const month = currentDate.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
 <div className="flex items-center justify-between mb-10
    bg-white dark:bg-gray-900 
    text-gray-900 dark:text-white
    transition-all duration-300 p-4 rounded-2xl">

      {/* LEFT SIDE — Month Navigation */}
      <div className="flex items-center gap-4">
        <button
          onClick={onPrev}
          className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 
                     rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
            
          ←
        </button>

        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          {month}
        </h2>

        <button
          onClick={onNext}
          className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 
                     rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          →
        </button>
      </div>

      {/* RIGHT SIDE — ACTION BUTTONS */}
      <div className="flex items-center gap-4">

        {/* Today Button */}
        <button
          onClick={onToday}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 
                     text-gray-800 dark:text-gray-200 rounded-xl 
                     hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          Today
        </button>

        {/* Add Event Button */}
        <button
          onClick={onAddEvent}
          className="px-5 py-2 rounded-xl bg-blue-600 dark:bg-blue-500
                     text-white font-medium shadow hover:scale-105 transition"
        >
          + Add Event
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="p-2 text-lg rounded-xl bg-gray-900 dark:bg-white 
                     text-white dark:text-black shadow transition"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </div>
    </div>
  );
}
