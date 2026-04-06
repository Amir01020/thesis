"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { FaInstagram, FaTwitter, FaFacebookF } from "react-icons/fa";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#262626] text-white px-6 py-6 md:px-16 md:py-10">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-10">
          
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-2">
             
              <span className="text-xl font-semibold tracking-tight">designArchFolio</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-light leading-tight">
              {t("title")}
            </h2>
            <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition-all">
              {t("bookCall")}
            </button>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="space-y-10">
              <div>
                <p className="text-gray-400 text-sm mb-2">{t("callUs")}</p>
                <p className="text-xl md:text-2xl font-medium">+1 (555) 123-4567</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-2">{t("address")}</p>
                <p className="text-gray-400 leading-relaxed italic">
                  23 Design Avenue<br />
                  Cityscape Heights<br />
                  United States
                </p>
              </div>
            </div>

            <div className="space-y-10">
              <div>
                <p className="text-gray-400 text-sm mb-2">{t("email")}</p>
                <p className="text-xl md:text-2xl font-medium">hello@designarch.com</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-2">{t("legal")}</p>
                <ul className="text-gray-400 space-y-2">
                  <li><Link href="/privacy" className="hover:text-white transition-colors">{t("privacy")}</Link></li>
                  <li><Link href="/terms" className="hover:text-white transition-colors">{t("terms")}</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-gray-500 text-sm order-3 md:order-1">
            © {year} designArchFolio. {t("rights")}
          </div>

    

          <div className="flex gap-5 text-gray-400 order-2 md:order-3">
            <a href="#" className="hover:text-white transition-colors"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><FaTwitter size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><FaFacebookF size={20} /></a>
          </div>

        </div>

      </div>
    </footer>
  );
}