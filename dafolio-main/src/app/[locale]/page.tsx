import Footer from "@/components/Footer";
import About from "@/components/home/About";
import ContactSection from "@/components/home/ContactSection";
import HeroSection from "@/components/home/HeroSection";
import Navbar from "@/components/Navbar";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("hero");
  return (
    <div>
      <Navbar />
      <HeroSection />
      <About/>
      <ContactSection/>
      <Footer/>
    </div>
  );
}
 