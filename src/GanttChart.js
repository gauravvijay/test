import React from "react";
import dayjs from "dayjs";

function computeSchedule(events, conditions) {
  // Map eventId to event
  const eventMap = Object.fromEntries(events.map(e => [e.id, e]));
  // Compute dependencies
  const dependencies = {};
  events.forEach(e => {
    if (e.dependency) {
      dependencies[e.id] = e.dependency;
    }
  });
  // Compute earliest and latest start/finish for each event
  const schedule = {};
  // Helper: get earliest finish for an event
  function getEarliestStart(eventId, visited = new Set()) {
    if (visited.has(eventId)) return dayjs(); // cycle protection
    visited.add(eventId);
    const event = eventMap[eventId];
    if (!event.dependency) return dayjs();
    const dep = eventMap[event.dependency];
    return getEarliestFinish(dep.id, visited).add(1, "day");
  }
  function getEarliestFinish(eventId, visited = new Set()) {
    const event = eventMap[eventId];
    return getEarliestStart(eventId, visited).add(event.duration, "day");
  }
  // Helper: get latest finish for an event
  function getLatestFinish(eventId, visited = new Set()) {
    if (visited.has(eventId)) return dayjs().add(30, "day"); // cycle protection
    visited.add(eventId);
    const event = eventMap[eventId];
    // If event has a due date, that's the latest finish
    if (event.dueDate) return dayjs(event.dueDate);
    // Find all events that depend on this event
    const dependents = events.filter(e => e.dependency === eventId);
    if (dependents.length === 0) return dayjs().add(30, "day");
    // The earliest of the latest starts of dependents
    let min = null;
    dependents.forEach(dep => {
      const depLatest = getLatestStart(dep.id, visited);
      if (!min || depLatest.isBefore(min)) min = depLatest;
    });
    return min;
  }
  function getLatestStart(eventId, visited = new Set()) {
    const event = eventMap[eventId];
    return getLatestFinish(eventId, visited).subtract(event.duration, "day");
  }
  events.forEach(e => {
    schedule[e.id] = {
      ...e,
      earliestStart: getEarliestStart(e.id),
      earliestFinish: getEarliestStart(e.id).add(e.duration, "day"),
      latestStart: getLatestStart(e.id),
      latestFinish: getLatestFinish(e.id),
    };
  });
  return schedule;
}

export default function GanttChart({ events, conditions }) {
  const schedule = computeSchedule(events, conditions);
  // Sort events top-down by latestStart
  const sorted = [...events].sort((a, b) => schedule[a.id].latestStart - schedule[b.id].latestStart);

  // Show conditions as timeline items
  const conditionRows = conditions.map((c) => {
    const event = events.find(e => e.id === c.eventId);
    if (!event) return null;
    let label = c.type === "dueDate"
      ? `Condition: ${event.desc} due date → ${c.state === "green" ? c.trueValue : c.falseValue}`
      : `Condition: ${event.desc} dependency → ${events.find(e => e.id === (c.state === "green" ? c.trueValue : c.falseValue))?.desc || "?"}`;
    return (
      <div key={c.id} className="gantt-row gantt-row-condition">
        <div className="gantt-col-desc">{label}</div>
        <div className="gantt-col-dur">—</div>
        <div className="gantt-col-timeline">
          <span className={"gantt-rhombus " + (c.state === "green" ? "rhombus-green" : "rhombus-red")}></span>
        </div>
        <div className="gantt-col-meta">Decision: <b>{c.state === "green" ? "True" : "False"}</b></div>
      </div>
    );
  });

  return (
    <div className="gantt-industrial">
      <h2 className="gantt-title">Gantt Chart</h2>
      <div className="gantt-table">
        <div className="gantt-header">
          <div className="gantt-col-desc">Task</div>
          <div className="gantt-col-dur">Duration</div>
          <div className="gantt-col-timeline">Timeline</div>
          <div className="gantt-col-meta">Details</div>
        </div>
        {conditionRows}
        {sorted.map((e) => (
          <div key={e.id} className="gantt-row" style={{height: 40 + 10 * e.duration}}>
            <div className="gantt-col-desc">{e.desc}</div>
            <div className="gantt-col-dur">{e.duration}d</div>
            <div className="gantt-col-timeline">
              <div className="gantt-bar-industrial" style={{height: 16 + 4 * e.duration}}>
                <span className="gantt-bar-label">
                  {schedule[e.id].latestStart.format("YYYY-MM-DD")} → {schedule[e.id].latestFinish.format("YYYY-MM-DD")}
                </span>
              </div>
            </div>
            <div className="gantt-col-meta">
              {e.dependency && (
                <span className="gantt-meta-dep">Depends on: {events.find(ev => ev.id === e.dependency)?.desc}</span>
              )}
              {e.dueDate && (
                <span className="gantt-meta-due">Due: {e.dueDate}</span>
              )}
              {conditions.filter(c => c.eventId === e.id).map((c) => (
                <span
                  key={c.id}
                  className={"gantt-rhombus " + (c.state === "green" ? "rhombus-green" : "rhombus-red")}
                  title={c.type}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
