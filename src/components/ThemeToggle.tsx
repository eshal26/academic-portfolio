"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { LuMoon, LuSun } from "react-icons/lu";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label="Toggle dark mode"
      className="no-print inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-muted transition hover:border-accent hover:text-accent"
    >
      {mounted ? (dark ? <LuSun size={15} /> : <LuMoon size={15} />) : <span className="h-[15px] w-[15px]" />}
    </button>
  );
}
