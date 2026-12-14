import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "../data/translations";

const LangContext = createContext({ lang: "en", t: translations.en, toggle: () => {} });

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("inco-lang") === "hi" ? "hi" : "en"; } catch (e) { return "en"; }
  });
  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en-IN";
    try { localStorage.setItem("inco-lang", lang); } catch (e) { /* ignore */ }
  }, [lang]);
  const toggle = () => setLang((l) => (l === "en" ? "hi" : "en"));
  return <LangContext.Provider value={{ lang, t: translations[lang], toggle }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
