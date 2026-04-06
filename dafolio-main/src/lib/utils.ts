import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getImageUrl(path: string | null | undefined) {
  if (!path) return "/placeholder.png";
  if (path.startsWith("http") || path.startsWith("blob:")) return path;
  
  const baseUrl = (process.env.NEXT_PUBLIC_UPLOADS_URL || "http://localhost:5000/uploads").replace(/\/$/, "");
  
  // If the path already has /uploads or uploads/ remove it for appending to baseUrl
  // but baseUrl already ends with /uploads so we need the filename part only.
  // Actually, let's keep it simple: the backend sends FILENAMES only.
  // But just in case it sends something else, we clean it.
  
  const filename = path.split("/").pop(); // Get last part of path
  if (!filename) return "/placeholder.png";
  
  return `${baseUrl}/${filename}`;
}
