import React, { useState } from "react";

export default function EventForm({ events, setEvents }) {
  const [desc, setDesc] = useState("");
  const [duration, setDuration] = useState(1);
  const [needsToFinishBefore, setNeedsToFinishBefore] = useState("");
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
        needsToFinishBefore,
        dueDate: dueDate || null,
      },
    ]);
    setDesc("");
    setDuration(1);
    setNeedsToFinishBefore("");
    setDueDate("");
  };

  return (
    <form onSubmit={addEvent} style={{ background: "#fffde7", padding: 16, borderRadius: 8, minWidth: 260 }}>
      <h2>Add Event</h2>
      <label style={{ display: "block", marginBottom: 4 }}>Description
        <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} required style={{ width: "100%", marginBottom: 8 }} />
      </label>
      <label style={{ display: "block", marginBottom: 4 }}>Duration (days)
        <input type="number" min="1" placeholder="Duration (days)" value={duration} onChange={e => setDuration(e.target.value)} required style={{ width: "100%", marginBottom: 8 }} />
      </label>
      <label style={{ display: "block", marginBottom: 4 }}>Needs to finish before
        <select value={needsToFinishBefore} onChange={e => setNeedsToFinishBefore(e.target.value)} style={{ width: "100%", marginBottom: 8 }}>
          <option value="">No 'needs to finish before'</option>
          {events.map(ev => <option key={ev.id} value={ev.id}>{ev.desc}</option>)}
        </select>
      </label>
      <label style={{ display: "block", marginBottom: 4 }}>Due date
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} style={{ width: "100%", marginBottom: 8 }} />
      </label>
      <button type="submit" style={{ background: "var(--accent)", border: 0, padding: 8, borderRadius: 4 }}>Add</button>
    </form>
  );
}
