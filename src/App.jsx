import React, { useState, useEffect } from "react";
import CalendarHeader from "./components/CalendarHeader";
import CalendarGrid from "./components/CalendarGrid";
import EventModal from "./components/EventModal";
import EventDetailsModal from "./components/EventDetailsModal";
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

  const colors = ["#2563EB", "#7C3AED", "#059669", "#D97706", "#DC2626"];

  // Global colored events
  const getColoredEvents = () => {
    return events.map((ev, idx) => ({
      ...ev,
      color: colors[idx % colors.length],
    }));
  };

  useEffect(() => {
    setEvents(eventsData);
  }, []);

  const goNext = () => setCurrentDate(addMonths(currentDate, 1));
  const goPrev = () => setCurrentDate(subMonths(currentDate, 1));

  // DAY CLICK HANDLER
  const openModalForDate = (date) => {
    const dateKey = format(date, "yyyy-MM-dd");

    const filtered = getColoredEvents().filter((ev) => ev.date === dateKey);
    setEventsForSelectedDay(filtered);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  // EVENT PILL CLICK HANDLER
  const openEventDetails = (event) => {
    console.log("Opening event details for:", event);
    setSelectedEvent(event);
    setEventModalOpen(true);
  };

  const closeEventDetails = () => setEventModalOpen(false);

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-6xl">

        <CalendarHeader
          currentDate={currentDate}
          onPrev={goPrev}
          onNext={goNext}
        />

        <CalendarGrid
          currentDate={currentDate}
          events={getColoredEvents()}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          openModalForDate={openModalForDate}
          openEventDetails={openEventDetails}
        />
      </div>

      <EventModal
        visible={isModalOpen}
        onClose={closeModal}
        selectedDate={selectedDate}
        events={eventsForSelectedDay}
      />

      <EventDetailsModal
        visible={eventModalOpen}
        event={selectedEvent}
        onClose={closeEventDetails}
      />
    </div>
  );
}
