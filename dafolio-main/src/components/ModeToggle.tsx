"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";

const themes = ["light", "dark", "system"];

export default function ModeToggle({ mobile = false }) {
  const { setTheme, theme: currentTheme } = useTheme();

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!mounted) return null;

  if (mobile) {
    return (
      <div className="grid grid-cols-3 gap-2 w-full p-1.5 bg-muted/20 rounded-full border border-white/5">
        {themes.map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={`py-2.5 text-[13px] font-medium capitalize rounded-full transition-all duration-300 ${
              currentTheme === t
                ? "bg-white text-black shadow-md scale-100"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="rounded-full px-5 py-3 text-sm text-white bg-muted/30 transition hover:bg-background/20 whitespace-nowrap"
      >
        Theme
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-32 rounded-xl bg-background/90 border border-border shadow-md backdrop-blur-md overflow-hidden z-[60]">
          {themes.map((t) => (
            <button
              key={t}
              onClick={() => {
                setTheme(t);
                setOpen(false);
              }}
              className="block w-full px-4 py-2 text-left text-sm capitalize hover:bg-muted text-foreground"
            >
              {t}
            </button>
          ))}
        </div>
      )}
    </div>
  );
} 