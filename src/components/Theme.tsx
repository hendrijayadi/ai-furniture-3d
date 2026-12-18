"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { Icon } from "./Icon";

type Theme = "dark" | "light";
const Ctx = createContext<{ theme: Theme; setTheme: (t: Theme) => void }>({ theme: "dark", setTheme: () => {} });

export const themeScript = `try{var t=localStorage.getItem('forma-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark';var a=localStorage.getItem('forma-accent');if(a)document.documentElement.dataset.accent=a}catch(e){}`;

export const accents = [
  { id: "amber", label: "Amber", color: "#f59a55" },
  { id: "sage", label: "Sage", color: "#7fa67a" },
  { id: "ocean", label: "Ocean", color: "#4d8fdb" },
  { id: "rose", label: "Rose", color: "#e06a7e" },
  { id: "graphite", label: "Graphite", color: "#8e8e93" },
];
export function setAccent(id: string) {
  document.documentElement.dataset.accent = id;
  try { localStorage.setItem("forma-accent", id); } catch {}
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, set] = useState<Theme>("dark");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with the pre-paint theme script after hydration
    set(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);
  const setTheme = useCallback((t: Theme) => {
    set(t);
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("forma-theme", t); } catch {}
  }, []);
  return <Ctx.Provider value={{ theme, setTheme }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  return (
    <button className={`icon-btn glass ${className}`} aria-label="Toggle light and dark mode" title="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      <Icon icon={theme === "dark" ? Sun03Icon : Moon02Icon} size={18} />
    </button>
  );
}
