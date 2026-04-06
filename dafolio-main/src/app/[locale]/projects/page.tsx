"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import axios from "axios";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, Filter, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getImageUrl } from "@/lib/utils";

interface Project {
  id: number;
  name: string;
  description: string;
  type: string;
  img: {
    title_img: string;
    images: string[];
  };
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [types, setTypes] = useState<string[]>(["All"]);
  const { locale } = useParams();
  const t = useTranslations("projects_page");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        // Use the backend URL (assuming port 5000)
        const response = await axios.get(`http://localhost:5000/api/${locale}/projects`);
        setProjects(response.data);
        
        // Extract unique types for filtering
        const uniqueTypes = ["All", ...new Set(response.data.map((p: Project) => p.type))];
        setTypes(uniqueTypes as string[]);
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [locale]);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = (project?.name || "").toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedType === "All" || (project?.type || "") === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center tracking-tight">
          {t("title")}
        </h1>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
          <div className="relative w-full md:max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 transition-colors group-focus-within:text-primary" />
            <input
              type="text"
              placeholder={t("search_placeholder")}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-muted-foreground/60 shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            <div className="flex items-center gap-2 text-muted-foreground mr-2 shrink-0">
              <Filter size={18} />
              <span className="text-sm font-medium">{t("filter_by")}</span>
            </div>
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all shrink-0 border whitespace-nowrap
                  ${selectedType === type 
                    ? "bg-primary text-primary-foreground border-primary shadow-md scale-105" 
                    : "bg-muted/30 border-transparent hover:bg-muted/60 text-muted-foreground"
                  }`}
              >
                {type === "All" ? t("all_categories") : type}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="text-muted-foreground animate-pulse font-medium">Загрузка проектов...</p>
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {filteredProjects.map((project) => (
              <Link 
                href={`/${locale}/projects/${project.id}`} 
                key={project.id}
                className="group relative flex flex-col bg-muted/20 rounded-[2.5rem] overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)] hover:-translate-y-2 dark:hover:shadow-[0_20px_50px_-20px_rgba(255,255,255,0.05)]"
              >
                <div className="relative h-64 w-full overflow-hidden">
                   {project.img.title_img ? (
                    <img
                      src={getImageUrl(project.img.title_img)}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground italic">
                      No Image
                    </div>
                  )}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider border border-white/10">
                      {project.type}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                     <span className="text-white text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 underline underline-offset-4">
                       {t("view_project")}
                     </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col items-center text-center">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-1">{project.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-muted/20 rounded-[3rem] border border-dashed border-border/60">
            <p className="text-xl text-muted-foreground font-medium">{t("no_projects")}</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
