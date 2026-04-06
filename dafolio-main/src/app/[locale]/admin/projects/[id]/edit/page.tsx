"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "@/lib/axios";
import { Loader2, ArrowLeft, ImagePlus, X, Save, CheckCircle2, AlertCircle, Plus } from "lucide-react";
import Link from "next/link";
import { getImageUrl } from "@/lib/utils";

export default function EditProjectPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { locale, id } = useParams();

  const [formData, setFormData] = useState({
    name: { ru: "", uz: "", en: "" },
    description: { ru: "", uz: "", en: "" },
    type: "",
  });

  const [titleImg, setTitleImg] = useState<File | null>(null);
  const [titleImgPreview, setTitleImgPreview] = useState<string | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push(`/${locale}/admin/login`);
      return;
    }

    const fetchProject = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/${locale}/projects/${id}`);
        const p = response.data;
        
        // Load existing translatable data
        // Note: The backend 'getProjects' for a certain lang flattens it.
        // We need the full objects. Let's see if our custom API returns them if we don't pass lang?
        // Actually, current getProjectById uses formatProject(project, ..., req.lang).
        // If we want FULL untranslated data, we should probably have a different endpoint or a param.
        
        // For simplicity, I'll update the backend to NOT flatten if 'no-flatten' header is set?
        // Or if we reach it from /api/projects/:id (no-lang).
        
        const rawResponse = await axios.get(`/projects/${id}`); 
        const rawProject = rawResponse.data;
        
        setFormData({
            name: rawProject.name || { ru: "", uz: "", en: "" },
            description: rawProject.description || { ru: "", uz: "", en: "" },
            type: typeof rawProject.type === 'object' ? (rawProject.type?.ru || "") : (rawProject.type || ""),
        });

        setTitleImgPreview(rawProject.img.title_img);
        setExistingImages(rawProject.img.images || []);
        
      } catch (err) {
        console.error(err);
        setError("Не удалось загрузить данные проекта");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [locale, id, router]);

  const handleTextChange = (field: "name" | "description", lang: "ru" | "uz" | "en", value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  };

  const handleTypeChange = (value: string) => {
    setFormData((prev) => ({
        ...prev,
        type: value
    }));
  };

  const handleTitleImgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setTitleImg(file);
      setTitleImgPreview(URL.createObjectURL(file));
    }
  };

  const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setImages((prev) => [...prev, ...files]);
      const newPreviews = files.map((file) => URL.createObjectURL(file));
      setImagePreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const data = new FormData();
    data.append("name", JSON.stringify(formData.name));
    data.append("description", JSON.stringify(formData.description));
    data.append("type", formData.type);
    
    if (titleImg) {
      data.append("title_img", titleImg);
    }
    
    images.forEach((file) => {
      data.append("images", file);
    });

    try {
      const token = localStorage.getItem("adminToken");
      await axios.put(`/projects/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      setSuccess(true);
      setTimeout(() => router.push(`/${locale}/admin/dashboard`), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || "Ошибка при обновлении проекта");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
        </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4 p-10 bg-muted/20 rounded-[3rem] border border-border shadow-2xl">
          <CheckCircle2 className="w-20 h-20 text-primary mx-auto animate-bounce" />
          <h1 className="text-3xl font-bold">Изменения сохранены!</h1>
          <p className="text-muted-foreground">Проект обновлен.</p>
          <div className="pt-6 animate-pulse text-sm text-primary font-bold">Перенаправление в панель управления...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 selection:bg-primary/20">
      <div className="max-w-5xl mx-auto px-6">
        <header className="py-12 flex items-center justify-between">
           <Link 
            href={`/${locale}/admin/dashboard`}
            className="group flex items-center gap-2 text-sm font-semibold tracking-wide text-muted-foreground hover:text-primary transition-all duration-300"
          >
            <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
            <span>Назад</span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Редактирование проекта #{id}</h1>
        </header>

        <form onSubmit={handleSubmit} className="space-y-12">
           {/* Photos Section */}
           <section className="bg-muted/10 p-8 rounded-[2.5rem] border border-border/50 shadow-sm space-y-8">
            <h2 className="text-xl font-bold border-l-4 border-primary pl-4">Фотоматериалы</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Title Image */}
              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Главное фото (Обложка)</label>
                <div 
                  className="relative aspect-video rounded-3xl border-2 border-dashed border-border overflow-hidden flex items-center justify-center bg-background/50 hover:border-primary/50 transition-all cursor-pointer group"
                  onClick={() => document.getElementById('title_img_input')?.click()}
                >
                  {titleImgPreview ? (
                    <>
                    <img src={getImageUrl(titleImgPreview)} alt="Title Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                        <span className="text-white text-sm font-bold px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-center">Изменить обложку</span>
                    </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
                      <ImagePlus size={40} strokeWidth={1.5} />
                      <span className="text-sm font-medium">Выберите фото</span>
                    </div>
                  )}
                </div>
                <input 
                  type="file" 
                  id="title_img_input" 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleTitleImgChange} 
                />
              </div>

              {/* Gallery Images (Combined existing and new) */}
              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Галерея (Обновление заменит старые)</label>
                <div className="grid grid-cols-3 gap-4">
                  {/* If new images are chosen, show them; otherwise show current */}
                  {(imagePreviews.length > 0 ? imagePreviews : existingImages).map((preview, index) => (
                    <div key={index} className="relative aspect-square rounded-2xl overflow-hidden border border-border group bg-muted-foreground/10">
                      <Image src={getImageUrl(preview)} alt="Gallery Preview" fill className="object-cover" />
                    </div>
                  ))}
                  <button 
                    type="button"
                    onClick={() => document.getElementById('images_input')?.click()}
                    className="aspect-square rounded-2xl border-2 border-dashed border-border flex items-center justify-center bg-background/50 hover:border-primary/50 transition-all text-muted-foreground hover:text-primary group"
                  >
                    <Plus size={24} className="group-hover:scale-110 transition-transform" />
                  </button>
                </div>
                <p className="text-[10px] text-muted-foreground italic">* При выборе новых фото, все старые фото галереи будут заменены новыми.</p>
                <input 
                  type="file" 
                  id="images_input" 
                  className="hidden" 
                  multiple 
                  accept="image/*" 
                  onChange={handleImagesChange} 
                />
              </div>
            </div>
            
            <div className="space-y-2 bg-background/50 p-6 rounded-3xl border border-border">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Тип проекта (Общий для всех языков)</label>
                <input
                    type="text"
                    placeholder="Например: Жилой дом"
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-background border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium mt-2"
                    value={formData.type}
                    onChange={(e) => handleTypeChange(e.target.value)}
                />
            </div>
          </section>

          {/* I18n Content Sections */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {["ru", "uz", "en"].map((lang) => (
              <div key={lang} className="bg-muted/10 p-8 rounded-[2.5rem] border border-border/50 shadow-sm space-y-6">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-xs uppercase">{lang}</span>
                    <h2 className="text-lg font-bold">Информация ({lang.toUpperCase()})</h2>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Название</label>
                  <input
                    type="text"
                    required={lang === "ru"}
                    placeholder={`Название на ${lang}...`}
                    className="w-full px-5 py-3.5 rounded-2xl bg-background border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-bold"
                    value={formData.name[lang as "ru" | "uz" | "en"]}
                    onChange={(e) => handleTextChange("name", lang as "ru" | "uz" | "en", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Описание</label>
                  <textarea
                    rows={6}
                    placeholder={`Описание на ${lang}...`}
                    className="w-full px-5 py-3.5 rounded-2xl bg-background border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium resize-none shadow-inner"
                    value={formData.description[lang as "ru" | "uz" | "en"]}
                    onChange={(e) => handleTextChange("description", lang as "ru" | "uz" | "en", e.target.value)}
                  />
                </div>
              </div>
            ))}
          </section>

          {error && <p className="p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-2xl text-center text-sm font-medium flex items-center justify-center gap-2"><AlertCircle size={18} /> {error}</p>}

          <div className="pt-10 flex gap-6 sticky bottom-6 z-10">
            <button
              type="submit"
              disabled={saving}
              className="flex-grow flex items-center justify-center gap-3 bg-primary text-primary-foreground py-5 rounded-[2rem] font-bold text-xl hover:opacity-95 transition-all shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              {saving ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Save size={24} /> Обновить проект</>}
            </button>
            <Link 
              href={`/${locale}/admin/dashboard`}
              className="px-10 py-5 bg-muted rounded-[2rem] font-bold text-muted-foreground hover:bg-muted/80 transition-all flex items-center justify-center"
            >
                Отмена
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
