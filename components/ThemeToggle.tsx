"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleTheme();
      }}
      className="theme-toggle group relative z-[55]"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
    >
      <span className="theme-toggle-track" data-mode={isDark ? "dark" : "light"}>
        <span
          className={`theme-toggle-label theme-toggle-label-left ${isDark ? "opacity-100" : "opacity-0"}`}
          aria-hidden="true"
        >
          Dark
        </span>
        <span
          className={`theme-toggle-label theme-toggle-label-right ${isDark ? "opacity-0" : "opacity-100"}`}
          aria-hidden="true"
        >
          Light
        </span>
        <span
          className={`theme-toggle-knob ${isDark ? "theme-toggle-knob-dark" : "theme-toggle-knob-light"}`}
          aria-hidden="true"
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-white/80" strokeWidth={2} />
          ) : (
            <Sun className="w-3.5 h-3.5 text-[#059669]" strokeWidth={2} />
          )}
        </span>
      </span>
    </button>
  );
}
