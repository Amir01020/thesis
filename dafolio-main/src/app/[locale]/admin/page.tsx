"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const { locale } = useParams();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      router.replace(`/${locale}/admin/dashboard`);
    } else {
      router.replace(`/${locale}/admin/login`);
    }
  }, [locale, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
