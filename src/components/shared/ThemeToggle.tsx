import type { Theme } from "../../lib/theme";

export default function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label={`Switch to ${next} mode`}
      title={`Lights ${theme === "dark" ? "on" : "off"}`}
    >
      <span className="theme-toggle__disc" aria-hidden="true" />
      <span className="mono-label">{theme === "dark" ? "night" : "day"}</span>
    </button>
  );
}
