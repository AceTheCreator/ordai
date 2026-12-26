"use client";

import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "ordai-theme";
const THEME_COLOR: Record<Theme, string> = { dark: "#0a0a0a", light: "#f6f4ef" };

/**
 * Inline <head> script: applies the saved theme before first paint so there is
 * no flash. Dark is the default; a saved choice wins.
 */
export const themeScript = `(function(){try{if(localStorage.getItem('${STORAGE_KEY}')!=='light')return;document.documentElement.dataset.theme='light';var f=function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','${THEME_COLOR.light}')};f();document.addEventListener('DOMContentLoaded',f)}catch(e){}})();`;

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* private mode: the choice just won't persist */
  }
  // let the new colors paint before re-enabling transitions
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
}

/** Segmented DARK / LIGHT control. The active highlight comes from CSS (.theme-opt), so SSR markup never mismatches. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const choose = (t: Theme) => {
    applyTheme(t);
    setTheme(t);
  };

  return (
    <div role="group" aria-label="Color theme" className="label flex items-center gap-3">
      <span className="text-bone/40">Theme</span>
      <div className="flex border border-line-2">
        {(["dark", "light"] as const).map((t) => (
          <button
            key={t}
            type="button"
            data-opt={t}
            aria-pressed={theme === null ? undefined : theme === t}
            onClick={() => choose(t)}
            className="theme-opt px-3 py-2 uppercase transition-colors"
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
