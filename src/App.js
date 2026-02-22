import React, { useState } from "react";
import GanttChart from "./GanttChart";
import EventForm from "./EventForm";
import ConditionPanel from "./ConditionPanel";

export default function App() {
  const [events, setEvents] = useState([
    {
      id: "1",
      desc: "testing",
      duration: 10,
      needsToFinishBefore: "3",
      dueDate: null,
    },
    {
      id: "2",
      desc: "dev",
      duration: 20,
      needsToFinishBefore: "1",
      dueDate: null,
    },
    {
      id: "3",
      desc: "sit",
      duration: 1,
      needsToFinishBefore: "",
      dueDate: "2026-04-30",
    },
  ]);
  const [conditions, setConditions] = useState([]);

  // Update event or condition logic
  const updateEvents = (newEvents) => setEvents(newEvents);
  const updateConditions = (newConditions) => setConditions(newConditions);

  const [showEventModal, setShowEventModal] = useState(false);
  const [showConditionModal, setShowConditionModal] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", color: "#111", padding: 0 }}>
      <header style={{ background: "#2563eb", color: "#fff", padding: 16, marginBottom: 0 }}>
        <h1 style={{ margin: 0 }}>Event & Condition Gantt</h1>
      </header>
      <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
        <button onClick={() => setShowEventModal(true)} style={{ marginRight: 16, background: "#2563eb", color: "#fff", border: 0, padding: "8px 16px", borderRadius: 6, fontWeight: 600 }}>Add Event</button>
        <button onClick={() => setShowConditionModal(true)} style={{ background: "#2563eb", color: "#fff", border: 0, padding: "8px 16px", borderRadius: 6, fontWeight: 600 }}>Add Condition</button>

        {showEventModal && (
          <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.3)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 2px 16px #0002", padding: 32, minWidth: 320, maxWidth: 400 }}>
              <button onClick={() => setShowEventModal(false)} style={{ float: "right", background: "none", border: 0, fontSize: 22, color: "#2563eb", cursor: "pointer" }}>&times;</button>
              <EventForm events={events} setEvents={updateEvents} />
            </div>
          </div>
        )}
        {showConditionModal && (
          <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.3)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 2px 16px #0002", padding: 32, minWidth: 320, maxWidth: 400 }}>
              <button onClick={() => setShowConditionModal(false)} style={{ float: "right", background: "none", border: 0, fontSize: 22, color: "#2563eb", cursor: "pointer" }}>&times;</button>
              <ConditionPanel
                events={events}
                conditions={conditions}
                setConditions={updateConditions}
                alwaysShowForm={true}
              />
            </div>
          </div>
        )}
        <div style={{ marginTop: 32 }}>
          <GanttChart
            events={events}
            conditions={conditions}
            setEvents={updateEvents}
          />
        </div>
      </main>
    </div>
  );
}
