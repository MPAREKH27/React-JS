import { useContext } from "react";
import UserContext from "../context/UserContext";
import { useTheme } from "../context/ThemeContext";

function UserCard() {
  const { username, loggedIn } = useContext(UserContext);
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <div
      style={{
        padding: "20px 24px",
        borderRadius: 14,
        background: dark ? "#1e1e2e" : "#f5f3ff",
        border: `1.5px solid ${dark ? "#4f46e5" : "#c4b5fd"}`,
        marginTop: 20,
      }}
    >
      <h3 style={{ margin: "0 0 12px", fontSize: 15, color: dark ? "#a78bfa" : "#5b21b6" }}>
        👤 UserContext (Task 1 &amp; 2)
      </h3>
      <table style={{ fontSize: 13, borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          {[
            ["username", username],
            ["loggedIn", String(loggedIn)],
          ].map(([k, v]) => (
            <tr key={k}>
              <td style={{ padding: "4px 12px 4px 0", color: "#7c3aed", fontFamily: "monospace" }}>
                {k}
              </td>
              <td style={{ padding: "4px 0", color: dark ? "#e2e8f0" : "#1e1b4b", fontWeight: 600 }}>
                {v}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ margin: "12px 0 0", fontSize: 12, color: dark ? "#64748b" : "#a1a1aa" }}>
        Provided via <code>UserContext.Provider</code> in <code>App.jsx</code>.
        Navbar reads it with <code>useContext(UserContext)</code>.
      </p>
    </div>
  );
}

export default UserCard;
