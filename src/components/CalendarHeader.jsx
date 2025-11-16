import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CalendarHeader({ currentDate, onPrev, onNext }) {
  const month = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  return (
    <div className="flex items-center justify-between mb-8">

      <button
        onClick={onPrev}
        className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full shadow-sm transition transform hover:scale-110"
      >
        <ChevronLeft size={20} />
      </button>

      <h2 className="text-3xl font-semibold tracking-wide text-gray-800">
        {month} {year}
      </h2>

      <button
        onClick={onNext}
        className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full shadow-sm transition transform hover:scale-110"
      >
        <ChevronRight size={20} />
      </button>

    </div>
  );
}
