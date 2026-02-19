import React, { useState } from "react";

export default function EventForm({ events, setEvents }) {
  const [desc, setDesc] = useState("");
  const [duration, setDuration] = useState(1);
  const [dependency, setDependency] = useState("");
  const [dueDate, setDueDate] = useState("");

  const addEvent = (e) => {
    e.preventDefault();
    if (!desc || duration < 1) return;
    setEvents([
      ...events,
      {
        id: Date.now().toString(),
        desc,
        duration: Number(duration),
        dependency,
        dueDate: dueDate || null,
      },
    ]);
    setDesc("");
    setDuration(1);
    setDependency("");
    setDueDate("");
  };

  return (
    <form onSubmit={addEvent} style={{ background: "#fffde7", padding: 16, borderRadius: 8, minWidth: 260 }}>
      <h2>Add Event</h2>
      <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} required style={{ width: "100%", marginBottom: 8 }} />
      <input type="number" min="1" placeholder="Duration (days)" value={duration} onChange={e => setDuration(e.target.value)} required style={{ width: "100%", marginBottom: 8 }} />
      <select value={dependency} onChange={e => setDependency(e.target.value)} style={{ width: "100%", marginBottom: 8 }}>
        <option value="">No dependency</option>
        {events.map(ev => <option key={ev.id} value={ev.id}>{ev.desc}</option>)}
      </select>
      <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} style={{ width: "100%", marginBottom: 8 }} />
      <button type="submit" style={{ background: "var(--accent)", border: 0, padding: 8, borderRadius: 4 }}>Add</button>
    </form>
  );
}
