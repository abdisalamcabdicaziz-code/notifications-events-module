import { useEffect, useState } from "react";
import { apiFetch } from "../core/api";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  read: boolean;
}

export function NotificationBell() {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [open, setOpen] = useState(false);

  async function load() {
    try {
      const data = await apiFetch<NotificationItem[]>("/api/notifications");
      setItems(data);
    } catch {
      setItems([]);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleRead(id: string) {
    await apiFetch(`/api/notifications/${id}/read`, { method: "PATCH" });
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  const unreadCount = items.filter((n) => !n.read).length;

  return (
    <div style={{ position: "relative" }}>
      <button type="button" onClick={() => setOpen((v) => !v)}>
        🔔 {unreadCount > 0 ? `(${unreadCount})` : ""}
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "110%",
            width: 280,
            background: "#fff",
            border: "1px solid #ddd",
            padding: 12,
            zIndex: 20,
          }}
        >
          <strong>Notifications</strong>
          {items.length === 0 ? (
            <p>No notifications yet.</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {items.map((n) => (
                <li key={n.id} style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>
                  <div style={{ fontWeight: n.read ? "normal" : "bold" }}>{n.title}</div>
                  <small>{n.message}</small>
                  {!n.read && (
                    <div>
                      <button type="button" onClick={() => handleRead(n.id)}>
                        Mark read
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
