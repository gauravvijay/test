import React, { useState } from "react";
import GanttChart from "./GanttChart";
import EventForm from "./EventForm";
import ConditionPanel from "./ConditionPanel";

export default function App() {
  const [events, setEvents] = useState([]);
  const [conditions, setConditions] = useState([]);

  // Update event or condition logic
  const updateEvents = (newEvents) => setEvents(newEvents);
  const updateConditions = (newConditions) => setConditions(newConditions);

  return (
    <div className="industrial-bg" style={{ minHeight: "100vh", padding: 0 }}>
      <header className="industrial-header">
        <h1>Event & Condition Gantt</h1>
      </header>
      <main className="industrial-main">
        <EventForm events={events} setEvents={updateEvents} />
        <ConditionPanel
          events={events}
          conditions={conditions}
          setConditions={updateConditions}
        />
      </main>
      <GanttChart
        events={events}
        conditions={conditions}
        setEvents={updateEvents}
      />
    </div>
  );
}
