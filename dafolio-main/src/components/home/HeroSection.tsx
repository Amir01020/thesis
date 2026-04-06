"use client";
import { useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-end text-white px-5 sm:px-8 md:px-12 lg:px-16 pb-10 sm:pb-14 md:pb-16 "
      style={{
        backgroundImage: "url('/hero.png')",
      }}
    >
      <div className="relative z-10 w-full max-w-6xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight mb-6 md:mb-8 max-w-3xl">
          {t("title")}
        </h1>
        <div
          className="flex flex-col gap-4 sm:flex-row sm:gap-12 text-sm sm:text-base md:text-lg"
        >
          <p className="sm:w-40">
            {t("desc1")}
          </p>

          <p className="max-w-xl">
            {t("desc2")}
          </p>
        </div>

      </div>
    </section>
  );
}