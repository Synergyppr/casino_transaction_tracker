"use client";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { applyPropertyTheme, getSelectedProperty } from "../lib/propertyTheme";

const THEME_KEY = "casino_color_mode";
const THEME_EVENT = "casino-color-mode-change";

let transitionTimer: ReturnType<typeof setTimeout> | undefined;

function applyMode(mode: "light" | "dark") {
  const root = document.documentElement;
  if (transitionTimer) clearTimeout(transitionTimer);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.dataset.themeTransition = "true";
    // Commit transition styles before applying the new palette.
    void root.offsetWidth;
    transitionTimer = setTimeout(() => {
      delete root.dataset.themeTransition;
    }, 380);
  } else {
    delete root.dataset.themeTransition;
  }
  document.documentElement.dataset.theme = mode;
  document.documentElement.classList.toggle("dark", mode === "dark");
  applyPropertyTheme(getSelectedProperty());
}

function subscribe(callback: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key !== THEME_KEY && event.key !== null) return;
    applyMode(event.newValue === "light" ? "light" : "dark");
    callback();
  }
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, () => "dark");
  const isLight = mode === "light";

  function toggleMode() {
    const nextMode = isLight ? "dark" : "light";
    applyMode(nextMode);
    try {
      localStorage.setItem(THEME_KEY, nextMode);
    } catch {
      // The toggle remains available when browser storage is restricted.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      aria-pressed={isLight}
      className="flex w-full items-center justify-center gap-2 rounded-sm border border-border bg-secondary/60 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {isLight ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
      {isLight ? "Dark mode" : "Light mode"}
    </button>
  );
}
