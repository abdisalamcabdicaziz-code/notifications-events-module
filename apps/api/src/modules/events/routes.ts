import crypto from "crypto";
import { Router } from "express";
import { isEventsEnabled } from "./manifest";

export interface EventRecord {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  createdAt: string;
}

const eventsStore: EventRecord[] = [];
export const eventsRouter = Router();

eventsRouter.use((_req, res, next) => {
  if (!isEventsEnabled()) {
    return res.status(404).json({ message: "Events module is disabled" });
  }
  return next();
});

eventsRouter.get("/", (_req, res) => {
  res.json(eventsStore);
});

eventsRouter.get("/:id", (req, res) => {
  const event = eventsStore.find((e) => e.id === req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  return res.json(event);
});

eventsRouter.post("/", (req, res) => {
  const { title, description = "", date, location = "Online" } = req.body || {};
  if (!title || !date) {
    return res.status(400).json({ message: "title and date are required" });
  }

  const created: EventRecord = {
    id: crypto.randomUUID(),
    title: String(title),
    description: String(description),
    date: String(date),
    location: String(location),
    createdAt: new Date().toISOString(),
  };

  eventsStore.push(created);
  return res.status(201).json(created);
});
