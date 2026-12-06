import React from "react";
import { setTheme, useTheme } from "../../theme";
import "./theme.css";

const FADE_MS = 700; // matches the colour transition in theme.css

const ThemeToggle = () => {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      root.classList.add("theme-transition"); // colours fade instead of snapping
      setTimeout(() => root.classList.remove("theme-transition"), FADE_MS);
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <i className={theme === "dark" ? "bx bx-sun" : "bx bx-moon"}></i>
    </button>
  );
};

export default ThemeToggle;
