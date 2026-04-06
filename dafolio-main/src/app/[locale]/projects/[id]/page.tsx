"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import axios from "axios";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronLeft, Maximize2, Loader2, ArrowRight } from "lucide-react";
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



export default function ProjectDetailPage() {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { locale, id } = useParams();
  const router = useRouter();

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/${locale}/projects/${id}`);
        setProject(response.data);
        if (response.data?.img?.title_img) {
          setSelectedImage(response.data.img.title_img);
        }
      } catch (error) {
        console.error("Failed to fetch project details", error);
        router.push(`/${locale}/projects`);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProject();
  }, [locale, id, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
          <p className="text-xl font-medium animate-pulse text-muted-foreground">Загрузка данных проекта...</p>
        </div>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="group flex items-center gap-2 mb-12 text-sm font-semibold tracking-wide text-muted-foreground hover:text-primary transition-all duration-300"
        >
          <ChevronLeft size={20} className="transition-transform group-hover:-translate-x-1" />
          <span>Назад к списку</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-start">
          {/* Left: Info Section */}
          <div className="space-y-10 order-2 lg:order-1">
            <div className="space-y-4">
               <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest border border-primary/20">
                {project.type}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                {project.name}
              </h1>
            </div>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {project.description}
              </p>
            </div>

            <div className="pt-10 border-t border-border/50">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Клиент</p>
                  <p className="font-semibold text-lg">Частный заказчик</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Год</p>
                  <p className="font-semibold text-lg">2024</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Локация</p>
                  <p className="font-semibold text-lg">Ташкент, Узб</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Gallery Section */}
          <div className="order-1 lg:order-2 space-y-8">
             <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-white/5 bg-muted/20 group">
              {selectedImage && (
                <img
                  src={getImageUrl(selectedImage)}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x px-1">
              {/* Combine title image and additional images for the gallery */}
              {[project.img.title_img, ...project.img.images].filter(Boolean).map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(img)}
                  className={`relative shrink-0 w-24 h-24 rounded-2xl overflow-hidden transition-all duration-300 snap-center border-2
                    ${selectedImage === img 
                      ? "ring-4 ring-primary ring-offset-4 ring-offset-background border-transparent scale-90" 
                      : "border-transparent opacity-60 hover:opacity-100 hover:scale-110"
                    }`}
                >
                  <img
                    src={getImageUrl(img)}
                    alt={`Preview ${index}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Full Image Grid for Gallery (Lower Down) */}
        <section className="space-y-12">
           <div className="flex items-center gap-4">
              <h2 className="text-3xl font-bold tracking-tight">Галерея Проекта</h2>
              <div className="h-px bg-border/50 flex-grow" />
           </div>
           <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {project.img.images.map((img, index) => (
                <div 
                  key={index} 
                  className="relative rounded-3xl overflow-hidden group cursor-zoom-in border border-white/5 shadow-xl hover:shadow-primary/5 transition-all duration-500"
                >
                  <img
                    src={getImageUrl(img)}
                    alt={`${project.name} gallery ${index}`}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                      <Maximize2 className="text-white w-6 h-6" />
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </section>

        {/* Project Navigation (Simplified) */}
        <div className="mt-40 border-t border-border/50 pt-20 text-center">
          <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest mb-4">Следующий проект</p>
          <Link 
            href={`/${locale}/projects`}
            className="group inline-flex items-center gap-4 text-4xl md:text-6xl font-bold hover:text-primary transition-all duration-300"
          >
            Ничего не пропустите
            <ArrowRight className="w-12 h-12 md:w-20 md:h-20 transition-transform group-hover:translate-x-6" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
