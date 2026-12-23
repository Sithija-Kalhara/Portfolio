"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Lang } from "@/data/site";

const LangContext = createContext<Lang>("en");

export function LangProvider({ value, children }: { value: Lang; children: ReactNode }) {
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** const t = useT(); t("English", "日本語") */
export function useT() {
  const lang = useLang();
  return (en: string, ja: string) => (lang === "ja" ? ja : en);
}
