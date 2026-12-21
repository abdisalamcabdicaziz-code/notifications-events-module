import { FormEvent, useEffect, useState } from "react";
import { apiFetch } from "../../core/api";

interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
}

export function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("Online");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function loadEvents() {
    try {
      const data = await apiFetch<EventItem[]>("/api/events");
      setEvents(data);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const created = await apiFetch<EventItem>("/api/events", {
        method: "POST",
        body: JSON.stringify({ title, date, location, description }),
      });
      setEvents((prev) => [...prev, created]);
      setTitle("");
      setDate("");
      setDescription("");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div>
      <h1>Events</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8, maxWidth: 400 }}>
        <input placeholder="Event title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button type="submit">Create Event</button>
      </form>

      <ul>
        {events.map((ev) => (
          <li key={ev.id}>
            <strong>{ev.title}</strong> — {ev.date} ({ev.location})
            {ev.description && <p>{ev.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
