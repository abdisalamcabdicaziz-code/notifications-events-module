# Notifications & Events Module

Weekly assignment connecting frontend and backend with a shared `apiFetch`, notifications (`membership.joined` listener + header bell), and the Events module with manifest, feature flag, contract test, and registered web pages.

## Modules
- `apps/web/src/core/api.ts` — shared `apiFetch` helper
- `apps/api/src/modules/notifications/` — schema, service (`notify` + listener), routes
- `apps/web/src/components/NotificationBell.tsx` — header bell UI
- `apps/api/src/modules/events/` — manifest, feature flag (`EVENTS_MODULE_ENABLED`), routes, contract test
- `apps/web/src/modules/events/` — `EventsPage` and module registration
