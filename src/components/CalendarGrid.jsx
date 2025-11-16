import React from "react";
import {
  getMonthMatrix,
  isToday,
  isSameMonth,
  formatDateKey,
} from "../utils/dateHelpers";
import EventItem from "./EventItem";

export default function CalendarGrid({
  currentDate,
  events,
  selectedDate,
  setSelectedDate,
  openModalForDate,
  openEventDetails,
}) {
  const monthMatrix = getMonthMatrix(
    currentDate.getFullYear(),
    currentDate.getMonth()
  );

  const eventMap = {};
  if (Array.isArray(events)) {
    events.forEach((ev) => {
      const key = String(ev.date).trim();
      if (!eventMap[key]) eventMap[key] = [];
      eventMap[key].push(ev);
    });
  }

  return (
    <div>
      {/* Weekdays */}
      <div className="grid grid-cols-7 text-center font-semibold 
                      text-gray-500 dark:text-gray-300 mb-4">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="py-1 tracking-wide">{d}</div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-4">
        {monthMatrix.flat().map((day, idx) => {
          const key = formatDateKey(day);
          const dayEvents = eventMap[key] || [];

          return (
            <div
              key={idx}
              onClick={() => {
                setSelectedDate(day);
                openModalForDate(day);
              }}
              className={`
                p-4 h-36 rounded-2xl border cursor-pointer flex flex-col
                transition-all duration-300 overflow-hidden
                ${
                  isSameMonth(day, currentDate)
                    ? "bg-white dark:bg-gray-800"
                    : "bg-gray-100 dark:bg-gray-900 text-gray-400 dark:text-gray-500"
                }
                ${
                  selectedDate &&
                  day.toDateString() === selectedDate.toDateString()
                    ? "border-blue-400 dark:border-blue-600 shadow"
                    : "border-gray-200 dark:border-gray-700 hover:shadow-lg"
                }
              `}
            >

              {/* Day number */}
              <div className="flex justify-between items-start">
                <div
                  className={`${
                    isToday(day)
                      ? "bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center shadow"
                      : "text-gray-700 dark:text-gray-200 font-medium"
                  }`}
                >
                  {day.getDate()}
                </div>
              </div>

              {/* Events */}
              <div className="mt-3 flex flex-col gap-2 overflow-hidden">
                {dayEvents.slice(0, 3).map((ev, i) => (
                  <EventItem
                    key={i}
                    event={ev}
                    color={ev.color}
                    onClick={(e) => {
                      e.stopPropagation();
                      openEventDetails(ev);
                    }}
                  />
                ))}

                {dayEvents.length > 3 && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
