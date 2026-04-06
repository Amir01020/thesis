"use client";

import { useTranslations } from "next-intl";

const About = () => {
  const t = useTranslations("about");
  const year = new Date().getFullYear();

  return (
    <section className="py-20 px-6 w-full bg-background transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex justify-between items-center mb-10">
          <h4 className="text-foreground font-bold">About</h4>
          <h4 className="text-foreground font-bold">© {year} </h4>
        </div>

        <h2 className="text-3xl !text-center md:text-4xl lg:text-5xl leading-[1.25] tracking-tight  md:text-left">
         
          <span className="text-foreground">
            {t("title_part1")}
          </span>
          
          <span className="text-muted-foreground/70">
            {t("title_part2")}
          </span>

        </h2>
      </div>
    </section>
  );
};

export default About;