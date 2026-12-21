export interface Notification {
  id: string;
  userId: string;
  type: "membership.joined" | "event.created" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface CreateNotificationInput {
  userId: string;
  type: Notification["type"];
  title: string;
  message: string;
}
