"use client";

import { useState, useEffect, useCallback } from "react";
import {
  type Lang,
  type TranslationKey,
  getT,
  getStoredLang,
  setStoredLang,
} from "./i18n";

/**
 * useI18n — client-side language hook.
 *
 * const { t, lang, setLang } = useI18n();
 * <p>{t("hero.subtitle")}</p>
 * <button onClick={() => setLang("en")}>EN</button>
 */
export function useI18n() {
  const [lang, setLangState] = useState<Lang>("vi");

  useEffect(() => {
    setLangState(getStoredLang());
  }, []);

  const setLang = useCallback((l: Lang) => {
    setStoredLang(l);
    setLangState(l);
  }, []);

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string>) =>
      getT(lang)(key, vars),
    [lang]
  );

  return { t, lang, setLang };
}
