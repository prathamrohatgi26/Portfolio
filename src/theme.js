import { useEffect, useState } from "react";

// The theme lives on <html data-theme>, set before first paint by the script in
// index.html. Components read it with useTheme(); setTheme() saves the choice and
// tells every subscriber.

const EVENT = "themechange";

export const getTheme = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export const setTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {
    // private mode or blocked storage: the theme still applies for this visit
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: theme }));
};

export const useTheme = () => {
  const [theme, setState] = useState(getTheme);

  useEffect(() => {
    const onChange = () => setState(getTheme());
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  return theme;
};
