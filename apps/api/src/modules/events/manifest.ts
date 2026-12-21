export const manifest = {
  id: "events",
  name: "Events",
  emits: ["event.rsvped"],
  listens: [],
  permissions: [
    "community:admin creates events",
    "community:moderator creates events",
  ],
};
