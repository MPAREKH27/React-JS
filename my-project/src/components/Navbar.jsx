import { useContext } from "react";
import UserContext from "../context/UserContext";
import { useTheme } from "../context/ThemeContext";
import { useNotifications } from "../context/NotificationContext";

// TASK 2 — Navbar reads username via useContext(UserContext)
function Navbar() {
  const { username, loggedIn } = useContext(UserContext);
  const { theme } = useTheme();
  const { count } = useNotifications();

  const dark = theme === "dark";

  const styles = {
    nav: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 28px",
      height: 56,
      background: dark ? "#1e1e2e" : "#4f46e5",
      color: "#fff",
      fontFamily: "'Inter', sans-serif",
      boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
      position: "sticky",
      top: 0,
      zIndex: 10,
    },
    brand: { fontWeight: 700, fontSize: 18, letterSpacing: "-0.4px" },
    right: { display: "flex", alignItems: "center", gap: 18 },
    badge: {
      background: "#ef4444",
      color: "#fff",
      borderRadius: "999px",
      fontSize: 11,
      fontWeight: 700,
      padding: "1px 7px",
      marginLeft: 4,
    },
    avatar: {
      width: 32,
      height: 32,
      borderRadius: "50%",
      background: dark ? "#7c3aed" : "#818cf8",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700,
      fontSize: 13,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: loggedIn ? "#22c55e" : "#6b7280",
      display: "inline-block",
      marginRight: 6,
    },
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>⚡ ContextKit</span>
      <div style={styles.right}>
        <span>
          🔔<span style={styles.badge}>{count}</span>
        </span>
        <span>
          <span style={styles.dot} />
          {loggedIn ? "Online" : "Offline"}
        </span>
        <div style={styles.avatar}>{username[0]}</div>
        <span style={{ fontSize: 14 }}>{username}</span>
      </div>
    </nav>
  );
}

export default Navbar;
