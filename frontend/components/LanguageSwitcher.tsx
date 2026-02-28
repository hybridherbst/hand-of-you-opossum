"use client";

import { useLanguage } from "@/components/LanguageProvider";
import type { Language } from "@/lib/i18n";

const LANGUAGES: Language[] = ["en", "de"];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.15em]">
      {LANGUAGES.map((lang, i) => (
        <span key={lang} className="flex items-center gap-1">
          {i > 0 && <span className="text-fg/20">/</span>}
          <button
            onClick={() => setLanguage(lang)}
            className={`transition-colors ${
              language === lang
                ? "text-fg/70"
                : "text-fg/25 hover:text-fg/50"
            }`}
          >
            {lang}
          </button>
        </span>
      ))}
    </div>
  );
}
