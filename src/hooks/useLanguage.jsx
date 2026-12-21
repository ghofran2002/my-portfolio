import { createContext, useContext, useEffect, useState } from "react"
import { translations } from "../data/translations"

const LanguageContext = createContext(null)
const STORAGE_KEY = "portfolio-language"

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en")

  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY)
    if (stored === "en" || stored === "fr") {
      setLang(stored)
    }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, lang)
      document.documentElement.lang = lang
    }
  }, [lang])

  const toggleLanguage = () => setLang((prev) => (prev === "en" ? "fr" : "en"))
  const setLanguage = (l) => {
    if (l === "en" || l === "fr") setLang(l)
  }

  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}