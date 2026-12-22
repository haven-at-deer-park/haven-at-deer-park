'use client';

import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type Language = {
  code: string;
  shortLabel: string;
  name: string;
  flag: string;
};

const languages: Language[] = [
  { code: "en", shortLabel: "EN", name: "English", flag: "CA" },
  { code: "fr", shortLabel: "FR", name: "Français", flag: "FR" },
  { code: "es", shortLabel: "ES", name: "Español", flag: "ES" },
  { code: "de", shortLabel: "DE", name: "Deutsch", flag: "DE" },
  { code: "zh-CN", shortLabel: "简", name: "简体中文", flag: "CN" },
  { code: "zh-TW", shortLabel: "繁", name: "繁體中文", flag: "TW" },
];

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentLang = languages.find((l) => l.code === language) || languages[0];

  if (!mounted) {
    return (
      <div
        className="h-9 w-[66px] inline-flex items-center justify-center gap-1 rounded-full border border-border/70 bg-secondary/70 px-2.5 text-xs font-mono"
        aria-hidden="true"
      >
        <Globe className="h-3.5 w-3.5 shrink-0" />
        <span>EN</span>
      </div>
    );
  }

  return (
    <Select value={language} onValueChange={setLanguage}>
      <SelectTrigger
        className="h-9 w-[74px] rounded-full border border-border/70 bg-secondary/70 px-2.5 text-xs font-mono text-foreground hover:border-primary/60 focus:ring-1 focus:ring-primary/40"
        aria-label="Select Language"
      >
        <div className="flex items-center gap-1.5">
          <Globe className="h-3.5 w-3.5 shrink-0 text-primary" />
          <SelectValue placeholder="EN">{currentLang.shortLabel}</SelectValue>
        </div>
      </SelectTrigger>
      <SelectContent align="end" className="w-[172px] bg-card border-border">
        {languages.map((lang) => (
          <SelectItem key={lang.code} value={lang.code} className="cursor-pointer text-sm">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-primary w-6">{lang.flag}</span>
              <span>{lang.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
