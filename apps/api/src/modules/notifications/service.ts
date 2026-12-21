import crypto from "crypto";
import { EventEmitter } from "events";
import type { CreateNotificationInput, Notification } from "./schema";

export const domainEvents = new EventEmitter();

const notificationsStore: Notification[] = [];

export function notify(input: CreateNotificationInput): Notification {
  const item: Notification = {
    id: crypto.randomUUID(),
    userId: input.userId,
    type: input.type,
    title: input.title,
    message: input.message,
    read: false,
    createdAt: new Date().toISOString(),
  };
  notificationsStore.unshift(item);
  return item;
}

export function listByUser(userId: string): Notification[] {
  return notificationsStore.filter((n) => n.userId === userId);
}

export function markRead(id: string, userId: string): Notification | null {
  const found = notificationsStore.find((n) => n.id === id && n.userId === userId);
  if (!found) return null;
  found.read = true;
  return found;
}

export function registerNotificationListeners() {
  domainEvents.on(
    "membership.joined",
    (payload: { userId: string; communityName: string }) => {
      notify({
        userId: payload.userId,
        type: "membership.joined",
        title: "Welcome to the community!",
        message: `You joined ${payload.communityName}.`,
      });
    }
  );
}
