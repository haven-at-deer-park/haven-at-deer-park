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
  { code: "en", shortLabel: "EN", name: "English", flag: "🇨🇦" },
  { code: "fr", shortLabel: "FR", name: "Français", flag: "🇫🇷" },
  { code: "es", shortLabel: "ES", name: "Español", flag: "🇪🇸" },
  { code: "de", shortLabel: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "zh-CN", shortLabel: "简", name: "简体中文", flag: "🇨🇳" },
  { code: "zh-TW", shortLabel: "繁", name: "繁體中文", flag: "🇹🇼" },
];

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);

  // This effect is to ensure hydration doesn't cause issues
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLanguageChange = (value: string) => {
    setLanguage(value);
  };

  const currentLang = languages.find((l) => l.code === language) || languages[0];

  if (!mounted) {
    return (
      <div className="flex items-center">
        <div
          className="w-[88px] h-10 flex items-center space-x-2 px-3 py-2 text-sm"
          aria-hidden="true"
        >
          <Globe className="h-4 w-4 shrink-0" />
          <span>EN</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center">
      <Select value={language} onValueChange={handleLanguageChange}>
        <SelectTrigger
          className="w-[96px] h-10 border-none bg-transparent focus:ring-0"
          aria-label="Select Language"
        >
          <div className="flex items-center space-x-1.5">
            <Globe className="h-4 w-4 shrink-0" />
            <SelectValue placeholder="Language">
              {currentLang.shortLabel}
            </SelectValue>
          </div>
        </SelectTrigger>
        <SelectContent align="start" className="w-[180px]">
          {languages.map((lang) => (
            <SelectItem key={lang.code} value={lang.code} className="cursor-pointer">
              <div className="flex items-center space-x-2">
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
