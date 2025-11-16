import React, { useState, useEffect } from "react";
import CalendarHeader from "./components/CalendarHeader";
import CalendarGrid from "./components/CalendarGrid";
import EventModal from "./components/EventModal";
import EventDetailsModal from "./components/EventDetailsModal";
import AddEventModal from "./components/AddEventModal";
import eventsData from "./data/events.json";
import { addMonths, subMonths, format } from "date-fns";

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [eventsForSelectedDay, setEventsForSelectedDay] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editEvent, setEditEvent] = useState(null);

  // DARK MODE STATE
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const colors = ["#2563EB", "#7C3AED", "#059669", "#D97706", "#DC2626"];

  const categories = [
    { key: "meeting", label: "Meeting", color: "#2563EB" },
    { key: "work", label: "Work", color: "#7C3AED" },
    { key: "personal", label: "Personal", color: "#059669" },
    { key: "deadline", label: "Deadline", color: "#D97706" },
  ];

  const getColoredEvents = () => {
    return events.map((ev, idx) => ({
      ...ev,
      color: ev.color || colors[idx % colors.length],
    }));
  };

  useEffect(() => {
    setEvents(eventsData);
  }, []);

  const goNext = () => setCurrentDate(addMonths(currentDate, 1));
  const goPrev = () => setCurrentDate(subMonths(currentDate, 1));

  const openModalForDate = (date) => {
    const dateKey = format(date, "yyyy-MM-dd");
    const filtered = getColoredEvents().filter((ev) => ev.date === dateKey);
    setEventsForSelectedDay(filtered);
    setIsModalOpen(true);
  };

  const addEvent = (newEvent) => {
    const id = Date.now();
    const catObj = categories.find((c) => c.key === newEvent.category);
    const color = catObj ? catObj.color : "#2563EB";

    const eventToAdd = { ...newEvent, id, color };
    setEvents((prev) => [...prev, eventToAdd]);
    setAddModalOpen(false);
  };

  const updateEvent = (id, updated) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, ...updated } : ev))
    );
    setAddModalOpen(false);
    setEventModalOpen(false);
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    setEventModalOpen(false);
  };

  return (
    <div
      className="
      min-h-screen p-10 flex justify-center
      bg-gradient-to-br from-blue-50 to-violet-100 
      dark:from-gray-950 dark:to-black
      transition-all duration-500
      "
    >
      <div
        className="
        backdrop-blur-xl bg-white/70 dark:bg-gray-900/40
        border border-white/30 dark:border-gray-700 
        rounded-3xl p-10 shadow-xl w-full max-w-6xl 
        transition-all duration-500
        "
      >
        <CalendarHeader
          currentDate={currentDate}
          onPrev={goPrev}
          onNext={goNext}
          onToday={() => setCurrentDate(new Date())}
          onAddEvent={() => {
            setEditEvent(null);
            setAddModalOpen(true);
          }}
          theme={theme}
          setTheme={setTheme}
        />

        <CalendarGrid
          currentDate={currentDate}
          events={getColoredEvents()}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          openModalForDate={openModalForDate}
          openEventDetails={(ev) => {
            setSelectedEvent(ev);
            setEventModalOpen(true);
          }}
        />
      </div>

      <EventModal
        visible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedDate={selectedDate}
        events={eventsForSelectedDay}
        openEventDetails={(ev) => {
          setSelectedEvent(ev);
          setEventModalOpen(true);
        }}
      />

      <EventDetailsModal
        visible={eventModalOpen}
        event={selectedEvent}
        onClose={() => setEventModalOpen(false)}
        onDelete={deleteEvent}
        onEdit={(ev) => {
          setEditEvent(ev);
          setAddModalOpen(true);
        }}
      />

      <AddEventModal
        visible={addModalOpen}
        onClose={() => {
          setAddModalOpen(false);
          setEditEvent(null);
        }}
        onAdd={addEvent}
        onUpdate={updateEvent}
        editEvent={editEvent}
        prefillDate={selectedDate ? format(selectedDate, "yyyy-MM-dd") : null}
        categories={categories}
      />
    </div>
  );
}
