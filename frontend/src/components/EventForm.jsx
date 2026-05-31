import { useState } from "react";
import { DEFAULT_EVENT, RISK_LEVELS } from "../constants.js";

export default function EventForm({ onCreate, loading }) {
  const [form, setForm] = useState(DEFAULT_EVENT);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "zone" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await onCreate(form);
    setForm(DEFAULT_EVENT);
  }

  return (
    <form className="eventForm" onSubmit={handleSubmit}>
      <div className="formGrid">
        <label>
          Zone
          <input name="zone" type="number" min="1" value={form.zone} onChange={updateField} required />
        </label>
        <label>
          Risk
          <select name="risk" value={form.risk} onChange={updateField}>
            {RISK_LEVELS.map((risk) => (
              <option key={risk} value={risk}>
                {risk}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Alert Message
        <textarea name="message" value={form.message} onChange={updateField} rows="3" required />
      </label>

      <button className="primaryButton" type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create Event"}
      </button>
    </form>
  );
}
