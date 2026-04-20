"use client";

import { useI18n } from "@/lib/useI18n";
import { SUPPORTED_LANGS, LANG_LABELS, type Lang } from "@/lib/i18n";

type Props = {
  /** "pill" = compact toggle, "dropdown" = select element */
  variant?: "pill" | "dropdown";
  className?: string;
};

export default function LangSwitcher({ variant = "pill", className = "" }: Props) {
  const { lang, setLang } = useI18n();

  if (variant === "dropdown") {
    return (
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        aria-label="Select language"
        className={`bg-transparent border border-white/20 rounded-lg px-2 py-1 text-xs text-gray-300 focus:outline-none focus:border-neon-blue cursor-pointer ${className}`}
      >
        {SUPPORTED_LANGS.map((l) => (
          <option key={l} value={l} className="bg-[#0a0a1a]">
            {LANG_LABELS[l]}
          </option>
        ))}
      </select>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`flex items-center rounded-lg overflow-hidden border border-white/20 ${className}`}
    >
      {SUPPORTED_LANGS.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={`Switch to ${LANG_LABELS[l]}`}
          className={`px-2.5 py-1 text-xs font-medium transition-all ${
            lang === l
              ? "bg-neon-blue text-black"
              : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
