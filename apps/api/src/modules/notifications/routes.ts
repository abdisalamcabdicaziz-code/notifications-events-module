import { Router } from "express";
import { listByUser, markRead, registerNotificationListeners } from "./service";

registerNotificationListeners();

export const notificationsRouter = Router();

notificationsRouter.get("/", (req, res) => {
  const userId = (req as { user?: { id: string } }).user?.id || String(req.headers["x-user-id"] || "demo-user");
  res.json(listByUser(userId));
});

notificationsRouter.patch("/:id/read", (req, res) => {
  const userId = (req as { user?: { id: string } }).user?.id || String(req.headers["x-user-id"] || "demo-user");
  const updated = markRead(req.params.id, userId);
  if (!updated) return res.status(404).json({ message: "Notification not found" });
  return res.json(updated);
});
