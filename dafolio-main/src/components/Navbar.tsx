"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import ModeToggle from "./ModeToggle";
import LanguageSwitch from "./LanguageSwitch";
import { useTranslations } from "next-intl";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = useTranslations("nav");

  const navItems = [
    { name: t("home"), href: "/" },
    { name: t("projects"), href: "/projects" },
    { name: t("pricing"), href: "/pricing" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[95%] max-w-8xl -translate-x-1/2 transition-all duration-300">
      <nav 
        className={`relative flex items-center justify-between px-6 py-4 transition-all duration-300 
          ${isScrolled 
            ? "rounded-full bg-black/10 backdrop-blur-md border border-white/10 shadow-lg" 
            : "bg-transparent border-transparent"
          }`}
      >

        <span className="text-2xl font-semibold text-white whitespace-nowrap">
          designArchFolio
        </span>

        <ul className="hidden xl:flex items-center gap-2">
          {navItems.map((item) => (
            <li key={item.name} className="flex-shrink-0">
              <Link
                href={item.href}
                className="rounded-full px-5 py-3 text-sm text-white bg-muted/30 transition hover:bg-background/20 whitespace-nowrap"
              >
                {item.name}
              </Link>
            </li>
          ))}

          <li className="flex-shrink-0">
            <LanguageSwitch />
          </li>

          <li className="flex-shrink-0">
            <ModeToggle />
          </li>

          <li className="flex-shrink-0">
            <Link
              href="/contact"
              className="rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium transition hover:opacity-90 whitespace-nowrap"
            >
              {t("contact")}
            </Link>
          </li>
        </ul>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden text-white transition p-2"
        >
          {isOpen ? (
            <X size={28} className="transition-transform duration-300 rotate-90" />
          ) : (
            <Menu size={28} className="transition-transform duration-300" />
          )}
        </button>

        <div
          className={`
            absolute top-full left-0 w-full mt-4
            rounded-2xl
            bg-background/80 backdrop-blur-lg
            border border-border shadow-xl
            transform transition-all duration-300 ease-out
            ${isOpen
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 -translate-y-4 scale-95 pointer-events-none"}
          `}
        >
          <ul className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-full px-5 py-3 bg-muted/30 transition hover:bg-background/20"
                >
                  {item.name}
                </Link>
              </li>
            ))}

            <div className="flex items-center gap-4">
              <li><LanguageSwitch mobile /></li>
              <li><ModeToggle mobile /></li>
            </div>

            <li>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block rounded-full bg-primary text-primary-foreground px-5 py-3 text-center font-medium transition hover:opacity-90"
              >
                {t("contact")}
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}