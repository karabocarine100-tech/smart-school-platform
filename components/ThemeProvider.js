"use client";

// components/ThemeProvider.js
// Minimal Light / Dark Mode context persisted via localStorage (ss_theme).

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getTheme, setTheme as persistTheme } from "@/lib/storage";

const ThemeContext = createContext({ theme: "light", toggleTheme: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("light");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = getTheme();
      setThemeState(saved);
      document.documentElement.classList.toggle("dark", saved === "dark");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    persistTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    setThemeState(next);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
