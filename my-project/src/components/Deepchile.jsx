import { useTheme } from "../context/ThemeContext";

// TASK 4 — Prop drilling eliminated
// Level1 and Level2 receive NO theme prop at all

function Level3() {
  // Reads theme DIRECTLY from context — no props passed down
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <div
      style={{
        marginTop: 12,
        padding: "14px 18px",
        borderRadius: 10,
        background: dark ? "#2d2b55" : "#e0e7ff",
        border: `1.5px dashed ${dark ? "#7c3aed" : "#6366f1"}`,
        fontSize: 13,
        color: dark ? "#c4b5fd" : "#3730a3",
        fontFamily: "monospace",
      }}
    >
      <strong>DeepChild (Level 3)</strong> — reads <code>theme</code> via{" "}
      <code>useTheme()</code> directly. No prop drilling through Level1 → Level2
      → Level3. Current theme: <strong>{theme}</strong>
    </div>
  );
}

function Level2() {
  // No theme prop — just renders Level3
  return <Level3 />;
}

function Level1() {
  // No theme prop — just renders Level2
  return <Level2 />;
}

export default Level1;
