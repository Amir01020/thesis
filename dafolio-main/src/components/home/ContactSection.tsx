"use client";
import { useTranslations } from "next-intl";

export default function ContactSection() {
  const t = useTranslations("contact");

  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-5"
      style={{
        backgroundImage: "url('/form-bg.png')", // Rasm manzilingizni tekshiring
      }}
    >
      {/* Overlay (agar fon rasmini biroz qorong'ulashtirish kerak bo'lsa) */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Form Card */}
      <div className="relative z-10 w-full max-w-2xl bg-white/10 backdrop-blur-xs border-16 border-white rounded-[2.5rem] p-8 md:p-12 text-white text-center shadow-2xl">
        
        <h2 className="text-3xl md:text-4xl font-medium mb-4">
          {t("title")}
        </h2>
        
        <p className="text-sm md:text-base text-gray-100 mb-8 max-w-md mx-auto leading-relaxed">
          {t("description")}
        </p>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Ism */}
          <input
            type="text"
            placeholder={t("placeholderName")}
            className="w-full bg-white text-gray-800 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-white/50 transition-all"
          />
          
          {/* Email */}
          <input
            type="email"
            placeholder={t("placeholderEmail")}
            className="w-full bg-white text-gray-800 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-white/50 transition-all"
          />

          {/* Telefon */}
          <input
            type="tel"
            placeholder={t("placeholderPhone")}
            className="w-full bg-white text-gray-800 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-white/50 transition-all"
          />

          {/* Project Type (Select) */}
          <div className="relative">
            <select
              className="w-full bg-white text-gray-400 rounded-xl px-5 py-3 outline-none appearance-none focus:text-gray-800 transition-all cursor-pointer"
              defaultValue=""
            >
              <option value="" disabled>{t("placeholderProject")}</option>
              <option value="design">Child's room </option>
              <option value="architecture">Commercial</option>
              <option value="architecture">Bedroom</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Xabar */}
          <textarea
            placeholder={t("placeholderMessage")}
            rows={4}
            className="w-full bg-white text-gray-800 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-white/50 transition-all md:col-span-2 resize-none"
          ></textarea>

          {/* Submit Tugmasi */}
          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-4 rounded-full mt-4 hover:bg-gray-200 transition-colors md:col-span-2 uppercase tracking-wide"
          >
            {t("submit")}
          </button>
        </form>
      </div>
    </section>
  );
}