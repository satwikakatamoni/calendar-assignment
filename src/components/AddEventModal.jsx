import React, { useState, useEffect } from "react";

export default function AddEventModal({
  visible,
  onClose,
  onAdd,
  onUpdate,
  editEvent,
  prefillDate,
  categories = [],
}) {
  const isEdit = !!editEvent;

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(prefillDate || "");
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(categories?.[0]?.key || "meeting");

  useEffect(() => {
    if (visible && editEvent) {
      setTitle(editEvent.title);
      setDate(editEvent.date);
      setTime(editEvent.time);
      setDescription(editEvent.description || "");
      setCategory(editEvent.category || "meeting");
    } else if (visible && prefillDate) {
      setDate(prefillDate);
    }
  }, [visible, editEvent, prefillDate]);

  if (!visible) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const obj = {
      title,
      date,
      time,
      description,
      category,
    };

    if (isEdit) {
      onUpdate(editEvent.id, obj);
    } else {
      onAdd(obj);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl w-[90%] max-w-lg animate-fadeIn">
        
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold dark:text-white">
            {isEdit ? "Edit Event" : "Add New Event"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 dark:text-gray-300 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event Title"
            className="p-2 border dark:border-gray-700 rounded-md dark:bg-gray-900 dark:text-white"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="p-2 border rounded-md dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="p-2 border rounded-md dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-2 border rounded-md dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          >
            {categories.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>

          <textarea
            value={description}
            rows={3}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            className="p-2 border rounded-md dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />

          <div className="flex justify-end gap-2 mt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border dark:border-gray-600 dark:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white"
            >
              {isEdit ? "Save Changes" : "Add Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
