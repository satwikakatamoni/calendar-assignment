import React from "react";

export default function EventItem({ event, color, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-2 py-1 text-[12px] rounded-md truncate shadow 
                 cursor-pointer hover:opacity-80 border border-black/10 w-full text-left"
      style={{
        backgroundColor: color,
        color: "white",
      }}
    >
      <b>{event.time}</b> — {event.title}
    </button>
  );
}
