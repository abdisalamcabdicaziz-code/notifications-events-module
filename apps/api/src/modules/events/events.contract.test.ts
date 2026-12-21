import assert from "node:assert/strict";
import { eventsManifest, isEventsEnabled } from "./manifest";

export function runEventsContractTest() {
  assert.equal(eventsManifest.id, "events");
  assert.equal(eventsManifest.basePath, "/api/events");
  assert.equal(eventsManifest.featureFlag, "EVENTS_MODULE_ENABLED");
  assert.ok(eventsManifest.endpoints.includes("GET /api/events"));
  assert.ok(eventsManifest.endpoints.includes("POST /api/events"));

  process.env.EVENTS_MODULE_ENABLED = "false";
  assert.equal(isEventsEnabled(), false);

  process.env.EVENTS_MODULE_ENABLED = "true";
  assert.equal(isEventsEnabled(), true);

  console.log("Events module contract test passed.");
}

runEventsContractTest();
