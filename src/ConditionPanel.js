import React, { useState } from "react";

export default function ConditionPanel({ events, conditions, setConditions }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ eventId: "", type: "dueDate", trueValue: "", falseValue: "" });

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
  };

  const addCondition = (e) => {
    e.preventDefault();
    if (!form.eventId) return;
    setConditions([
      ...conditions,
      {
        id: Date.now().toString(),
        eventId: form.eventId,
        type: form.type,
        trueValue: form.trueValue,
        falseValue: form.falseValue,
        state: "green",
      },
    ]);
    setShowForm(false);
    setForm({ eventId: "", type: "dueDate", trueValue: "", falseValue: "" });
  };

  return (
    <div className="industrial-panel">
      <h2>Conditions</h2>
      <button onClick={() => setShowForm(!showForm)} className="industrial-btn" style={{ marginBottom: 8 }}>
        {showForm ? "Cancel" : "Add Condition"}
      </button>
      {showForm && (
        <form onSubmit={addCondition} className="condition-form">
          <select name="eventId" value={form.eventId} onChange={handleFormChange} required>
            <option value="">Select event</option>
            {events.map(ev => <option key={ev.id} value={ev.id}>{ev.desc}</option>)}
          </select>
          <select name="type" value={form.type} onChange={handleFormChange}>
            <option value="dueDate">Change Due Date</option>
            <option value="dependency">Change Dependency</option>
          </select>
          {form.type === "dueDate" ? (
            <>
              <input name="trueValue" type="date" value={form.trueValue} onChange={handleFormChange} required placeholder="True: new due date" />
              <input name="falseValue" type="date" value={form.falseValue} onChange={handleFormChange} required placeholder="False: new due date" />
            </>
          ) : (
            <>
              <select name="trueValue" value={form.trueValue} onChange={handleFormChange} required>
                <option value="">True: new dependency</option>
                {events.filter(ev => ev.id !== form.eventId).map(ev => <option key={ev.id} value={ev.id}>{ev.desc}</option>)}
              </select>
              <select name="falseValue" value={form.falseValue} onChange={handleFormChange} required>
                <option value="">False: new dependency</option>
                {events.filter(ev => ev.id !== form.eventId).map(ev => <option key={ev.id} value={ev.id}>{ev.desc}</option>)}
              </select>
            </>
          )}
          <button type="submit" className="industrial-btn">Save</button>
        </form>
      )}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {conditions.map((c) => (
          <li key={c.id} style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
            <span style={{ marginRight: 8 }}>{c.type} for {events.find(e => e.id === c.eventId)?.desc || "?"}</span>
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
