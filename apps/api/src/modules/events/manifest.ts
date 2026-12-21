export const eventsManifest = {
  id: "events",
  name: "Events Module",
  version: "1.0.0",
  featureFlag: "EVENTS_MODULE_ENABLED",
  basePath: "/api/events",
  endpoints: [
    "GET /api/events",
    "POST /api/events",
    "GET /api/events/:id",
  ],
};

export function isEventsEnabled(): boolean {
  return process.env.EVENTS_MODULE_ENABLED !== "false";
}
