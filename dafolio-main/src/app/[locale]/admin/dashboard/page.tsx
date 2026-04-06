"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "@/lib/axios";
import { Loader2, Plus, Edit, Trash2, LogOut, ExternalLink, Filter, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getImageUrl } from "@/lib/utils";

interface Project {
  id: number;
  name: string;
  type: string;
  img: {
    title_img: string;
    images: string[];
  };
}

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [types, setTypes] = useState<string[]>(["All"]);
  const router = useRouter();
  const { locale } = useParams();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push(`/${locale}/admin/login`);
      return;
    }

    fetchProjects();
  }, [locale, router]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/${locale}/projects`);
      setProjects(response.data);
      const uniqueTypes = ["All", ...new Set(response.data.map((p: Project) => p.type))];
      setTypes(uniqueTypes as string[]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Вы уверены, что хотите удалить этот проект?")) return;
    
    try {
      const token = localStorage.getItem("adminToken");
      await axios.delete(`/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      alert("Ошибка при удалении");
      
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    router.push(`/${locale}/admin/login`);
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = (project?.name || "").toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedType === "All" || (project?.type || "") === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-background p-6 md:p-10 selection:bg-primary/20">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Панель управления проектами портфолио</p>
          </div>
          <div className="flex gap-4">
            <Link 
              href={`/${locale}/admin/projects/add`}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-primary/20 transition-all hover:-translate-y-1"
            >
              <Plus size={20} strokeWidth={3} />
              Добавить проект
            </Link>
            <button
              onClick={handleLogout}
              className="bg-muted p-4 rounded-2xl hover:bg-muted/80 transition-all text-muted-foreground hover:text-foreground"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>

        {/* Stats & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="md:col-span-2 flex flex-col md:flex-row gap-6">
                 <div className="relative group flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
                    <input
                    type="text"
                    placeholder="Поиск по названию..."
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-muted/30 border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide shrink-0">
                    <Filter className="text-muted-foreground mx-2" size={18} />
                    {types.map((type) => (
                    <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all border whitespace-nowrap
                        ${selectedType === type 
                            ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20" 
                            : "bg-muted/30 border-transparent hover:bg-muted/50 text-muted-foreground"
                        }`}
                    >
                        {type === "All" ? "Все" : type}
                    </button>
                    ))}
                </div>
            </div>
            
            <div className="bg-muted/30 border border-border p-6 rounded-[2rem] flex flex-col justify-center text-center">
                <span className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Всего проектов</span>
                <span className="text-4xl font-black text-primary">{projects.length}</span>
            </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-4">
            <Loader2 className="w-16 h-16 text-primary animate-spin" />
            <p className="text-muted-foreground animate-pulse font-medium">Загрузка проектов...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                className="group relative flex flex-col bg-muted/20 rounded-[2.5rem] overflow-hidden border border-border/50 transition-all duration-500 hover:shadow-2xl hover:border-primary/20 hover:-translate-y-2"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={getImageUrl(project.img.title_img)}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Link
                      href={`/${locale}/admin/projects/${project.id}/edit`}
                      className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary transition-all border border-white/20 shadow-lg shadow-black/20"
                    >
                      <Edit size={18} />
                    </Link>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-destructive transition-all border border-white/20 shadow-lg shadow-black/20"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                   <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/10">
                      {project.type}
                    </span>
                  </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-4 line-clamp-1 flex items-center justify-between">
                    {project.name}
                    <Link href={`/${locale}/projects/${project.id}`} target="_blank">
                        <ExternalLink size={16} className="text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
                    </Link>
                  </h3>
                   <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium italic">ID: {project.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-40 bg-muted/20 rounded-[3rem] border border-dashed border-border/50">
            <p className="text-xl text-muted-foreground font-medium">Проекты не найдены</p>
            <button 
                onClick={() => {setSearch(""); setSelectedType("All")}}
                className="mt-6 text-primary font-bold hover:underline"
            >
                Сбросить поиск
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
