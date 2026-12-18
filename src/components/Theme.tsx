"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { Icon } from "./Icon";

type Theme = "dark" | "light";
const Ctx = createContext<{ theme: Theme; setTheme: (t: Theme) => void }>({ theme: "dark", setTheme: () => {} });

export const themeScript = `try{var t=localStorage.getItem('forma-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){}`;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, set] = useState<Theme>("dark");
  useEffect(() => {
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
