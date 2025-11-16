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

  // Group events by date
  const eventMap = {};

  if (Array.isArray(events)) {
    events.forEach((ev) => {
      const key = ev.date;
      if (!eventMap[key]) eventMap[key] = [];
      eventMap[key].push(ev);
    });
  }

  return (
    <div>
      {/* WEEKDAYS */}
      <div className="grid grid-cols-7 text-center font-semibold text-gray-500 mb-4">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="py-1">{d}</div>
        ))}
      </div>

      {/* DAYS */}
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
                p-4 h-36 rounded-xl border cursor-pointer 
                bg-white overflow-hidden flex flex-col
                ${isSameMonth(day, currentDate) ? "" : "bg-gray-100 text-gray-400"}
                ${
                  selectedDate &&
                  day.toDateString() === selectedDate.toDateString()
                    ? "bg-blue-50 border-blue-400 shadow"
                    : "border-gray-200 hover:shadow-md"
                }
              `}
            >
              <div>
                <div
                  className={`${
                    isToday(day)
                      ? "bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center shadow"
                      : "text-gray-700 font-medium"
                  }`}
                >
                  {day.getDate()}
                </div>
              </div>

              {/* EVENT ITEMS */}
              <div className="mt-3 flex flex-col gap-1 overflow-hidden">
                {dayEvents.slice(0, 3).map((ev, index) => (
                  <EventItem
                    key={index}
                    event={ev}
                    color={ev.color}
                    onClick={(e) => {
                      e.stopPropagation(); // stops day click
                      console.log("Event pill clicked:", ev);
                      openEventDetails(ev);
                    }}
                  />
                ))}

                {dayEvents.length > 3 && (
                  <div className="text-xs text-gray-500">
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
