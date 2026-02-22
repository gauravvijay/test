
import React from "react";
import dayjs from "dayjs";
import { computeSchedule } from "./computeSchedule";

// Export for test compatibility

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
      : `Condition: ${event.desc} needs to finish before → ${events.find(e => e.id === (c.state === "green" ? c.trueValue : c.falseValue))?.desc || "?"}`;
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
    <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 2px 16px #0001", padding: 24, marginTop: 0 }}>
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
              <div style={{height: 16 + 4 * e.duration, background: "#2563eb", borderRadius: 4, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>
                <span className="gantt-bar-label">
                  {schedule[e.id].latestStart.format("YYYY-MM-DD")} → {schedule[e.id].latestFinish.format("YYYY-MM-DD")}
                </span>
              </div>
            </div>
            <div className="gantt-col-meta">
              {e.needsToFinishBefore && (
                <span className="gantt-meta-dep">Needs to finish before: {events.find(ev => ev.id === e.needsToFinishBefore)?.desc}</span>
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
