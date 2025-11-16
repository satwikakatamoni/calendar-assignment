import React from "react";

export default function EventItem({ event, color, onClick }) {
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick && onClick();
      }}
      className="flex items-center gap-3 p-2 rounded-md cursor-pointer
                 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-150"
    >
      {/* small color bar/dot */}
      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />

      <div className="min-w-0">
        <div className="text-[13px] font-medium text-gray-800 dark:text-gray-100 truncate">
          {event.title}
        </div>
        <div className="text-[11px] text-gray-500 dark:text-gray-400">{event.time}</div>
      </div>
    </div>
  );
}
