'use client';

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", pathname);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="glass-card p-8 sm:p-12 max-w-md w-full text-center">
        <h1 className="font-serif text-7xl sm:text-8xl font-bold text-primary mb-3">404</h1>
        <h2 className="font-serif text-2xl font-bold mb-3">{t.notFound.title}</h2>
        <p className="text-sm text-muted-foreground mb-7">{t.notFound.description}</p>
        <Link href="/" className="btn-primary inline-flex items-center gap-2">
          <Home className="h-4 w-4" />
          {t.notFound.returnHome}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
