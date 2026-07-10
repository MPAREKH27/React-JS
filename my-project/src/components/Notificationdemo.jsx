import { useTheme } from "../context/ThemeContext";
import { useNotifications } from "../context/NotificationContext";

// TASK 5 — WhatsApp-style notification count demo
function NotificationDemo() {
  const { count, increment, clear } = useNotifications();
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <div
      style={{
        padding: "20px 24px",
        borderRadius: 14,
        background: dark ? "#1e1b4b" : "#f0fdf4",
        border: `1.5px solid ${dark ? "#4f46e5" : "#86efac"}`,
        marginTop: 20,
      }}
    >
      <h3 style={{ margin: "0 0 12px", color: dark ? "#a5f3fc" : "#166534", fontSize: 15 }}>
        💬 WhatsApp-style Notifications
      </h3>
      <div
        style={{
          fontSize: 48,
          fontWeight: 800,
          color: dark ? "#34d399" : "#16a34a",
          lineHeight: 1,
        }}
      >
        {count}
      </div>
      <div style={{ fontSize: 12, color: dark ? "#6ee7b7" : "#4ade80", marginBottom: 16 }}>
        unread messages
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={increment}
          style={{
            padding: "8px 18px",
            borderRadius: 8,
            border: "none",
            background: "#4f46e5",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          + New Message
        </button>
        <button
          onClick={clear}
          style={{
            padding: "8px 18px",
            borderRadius: 8,
            border: "none",
            background: "#dc2626",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Mark all read
        </button>
      </div>
    </div>
  );
}

export default NotificationDemo;
