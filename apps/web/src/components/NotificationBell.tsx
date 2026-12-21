import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../core/api";

export function NotificationBell({ user }: { user: unknown }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    const load = () => {
      if (document.visibilityState !== "visible") return;
      apiFetch<{ count: number }>("/notifications/unread-count")
        .then((r) => setCount(r.count))
        .catch(() => undefined);
    };
    load();
    const timer = setInterval(load, 30_000);
    return () => clearInterval(timer);
  }, [user]);

  if (!user) return null;
  return (
    <Link to="/notifications" aria-label={`${count} unread notifications`}>
      🔔 {count || ""}
    </Link>
  );
}
