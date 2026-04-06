"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";

const languages = ["en", "ru", "uz"];

export default function LanguageSwitch({ mobile = false }) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();


  const changeLang = (locale: string) => {
    router.replace(pathname, { locale });
    setOpen(false);
  };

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

  if (mobile) {
    return (
      <div className="grid grid-cols-3 gap-2 w-full p-1.5 bg-muted/20 rounded-full border border-white/5">
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => changeLang(lang)}
            className={`py-2.5 px-4 text-[13px] font-bold uppercase rounded-full transition-all duration-300 ${currentLocale === lang
              ? "bg-white text-black shadow-md scale-100"
              : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
          >
            {lang}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="rounded-full px-5 py-3 text-sm text-white bg-muted/30 transition hover:bg-background/20 uppercase"
      >
        {currentLocale}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-24 rounded-xl bg-background/90 border border-border shadow-md backdrop-blur-md overflow-hidden z-[60]">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => changeLang(lang)}
              className="block w-full px-4 py-2 text-left text-sm uppercase hover:bg-muted text-foreground"
            >
              {lang}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
