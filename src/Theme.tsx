import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const system = matchMedia("(prefers-color-scheme: dark)");
const root = document.documentElement;
const key = "talentgro-theme";
let choice: string | null = null;
try {
  choice = localStorage.getItem(key);
} catch {
  // The current tab still supports theme changes when storage is blocked.
}

function applyTheme() {
  const fallback = system.matches ? "dark" : "light";
  root.dataset.theme = choice === "dark" || choice === "light" ? choice : fallback;
  window.dispatchEvent(new Event("themechange"));
}
function subscribe(update: () => void) {
  window.addEventListener("themechange", update);
  return () => window.removeEventListener("themechange", update);
}
system.addEventListener("change", applyTheme);
window.addEventListener("storage", (event) => {
  if (event.key !== key && event.key !== null) return;
  choice = event.newValue;
  applyTheme();
});
applyTheme();

export function useTheme() {
  return useSyncExternalStore(subscribe, () =>
    root.dataset.theme === "dark" ? "dark" : "light"
  );
}

export function ThemeSwitch() {
  const dark = useTheme() === "dark";
  const next = dark ? "light" : "dark";
  const Icon = dark ? Sun : Moon;
  const label = `Switch to ${next} mode`;
  return (
    <button
      className="themeSwitch"
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        choice = next;
        applyTheme();
        try {
          localStorage.setItem(key, next);
        } catch {
          // Keep the in-memory preference.
        }
      }}
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  );
}
