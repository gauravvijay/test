import React, { useState } from "react";

export default function ConditionPanel({ events, conditions, setConditions, alwaysShowForm }) {
  // alwaysShowForm: if true, always show the form (for modal usage)
  const [showForm, setShowForm] = useState(alwaysShowForm ? true : false);
  const [form, setForm] = useState({ eventId: "", type: "dueDate", value: "", name: "" });

  // Toggle condition state
  const toggleCondition = (id) => {
    setConditions(
      conditions.map((c) =>
        c.id === id ? { ...c, state: c.state === "green" ? "red" : "green" } : c
      )
    );
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const addCondition = (e) => {
    e.preventDefault();
    if (!form.eventId) return;
    setConditions([
      ...conditions,
      {
        id: Date.now().toString(),
        eventId: form.eventId,
        type: form.type,
        value: form.value,
        name: form.name,
        state: "green",
      },
    ]);
    setShowForm(false);
    setForm({ eventId: "", type: "dueDate", value: "", name: "" });
  };

  return (
    <div className="industrial-panel">
      <h2>Conditions</h2>
      {!alwaysShowForm && (
        <button onClick={() => setShowForm(!showForm)} className="industrial-btn" style={{ marginBottom: 8 }}>
          {showForm ? "Cancel" : "Add Condition"}
        </button>
      )}
      {showForm && (
        <form onSubmit={addCondition} className="condition-form">
          <label style={{ display: "block", marginBottom: 4, color: "#222" }}>Condition Name
            <input name="name" value={form.name} onChange={handleFormChange} required style={{ width: "100%", marginBottom: 8, background: "#f5f5f5", color: "#222" }} />
          </label>
          <label style={{ display: "block", marginBottom: 4, color: "#222" }}>Event
            <select name="eventId" value={form.eventId} onChange={handleFormChange} required style={{ width: "100%", marginBottom: 8, background: "#f5f5f5", color: "#222" }}>
              <option value="">Select event</option>
              {events.map(ev => <option key={ev.id} value={ev.id}>{ev.desc}</option>)}
            </select>
          </label>
          <label style={{ display: "block", marginBottom: 4, color: "#222" }}>Type
            <select name="type" value={form.type} onChange={handleFormChange} style={{ width: "100%", marginBottom: 8, background: "#f5f5f5", color: "#222" }}>
              <option value="dueDate">Change Due Date</option>
              <option value="needsToFinishBefore">Needs to Finish Before</option>
            </select>
          </label>
          {form.type === "dueDate" ? (
            <label style={{ display: "block", marginBottom: 4, color: "#222" }}>New due date
              <input name="value" type="date" value={form.value} onChange={handleFormChange} required style={{ width: "100%", marginBottom: 8, background: "#f5f5f5", color: "#222" }} />
            </label>
          ) : (
            <label style={{ display: "block", marginBottom: 4, color: "#222" }}>Needs to finish before
              <select name="value" value={form.value} onChange={handleFormChange} required style={{ width: "100%", marginBottom: 8, background: "#f5f5f5", color: "#222" }}>
                <option value="">Needs to finish before...</option>
                {events.filter(ev => ev.id !== form.eventId).map(ev => <option key={ev.id} value={ev.id}>{ev.desc}</option>)}
              </select>
            </label>
          )}
          <button type="submit" className="industrial-btn">Save</button>
        </form>
      )}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {conditions.map((c) => (
          <li key={c.id} style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
            <span style={{ marginRight: 8, color: "#222", fontWeight: 500 }}>{c.name || "Condition"}</span>
            <span style={{ marginRight: 8, color: "#444" }}>{c.type} for {events.find(e => e.id === c.eventId)?.desc || "?"}</span>
            <button
              onClick={() => toggleCondition(c.id)}
              className={"gantt-rhombus " + (c.state === "green" ? "rhombus-green" : "rhombus-red")}
              aria-label="Toggle condition"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
