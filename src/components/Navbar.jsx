import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useLanguage } from "../hooks/useLanguage"

const sections = ["home", "about", "skills", "projects", "experience", "contact"]

export default function Navbar() {
  const { t, lang, toggleLanguage } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("home")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleNav = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            scrolled ? "glass shadow-lg shadow-purple-900/10" : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-2 group"
            aria-label="Go to top"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-purple-500/40 bg-gradient-to-br from-purple-600/30 to-pink-500/20 font-display text-lg font-bold text-white group-hover:border-purple-400 transition">
              GM
            </span>
            <span className="hidden sm:block font-display font-semibold text-white">
              Ghofran<span className="text-purple-400">.</span>
            </span>
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {sections.map((id) => (
              <li key={id}>
                <button
                  onClick={() => handleNav(id)}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active === id
                      ? "text-white"
                      : "text-text-2 hover:text-white"
                  }`}
                >
                  {t.nav[id]}
                  {active === id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-text-1 hover:border-purple-400/60 hover:text-white transition"
              aria-label="Toggle language"
            >
              <span className={lang === "en" ? "text-purple-300" : ""}>EN</span>
              <span className="mx-1 text-text-2">/</span>
              <span className={lang === "fr" ? "text-purple-300" : ""}>FR</span>
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden mt-2"
            >
              <ul className="glass rounded-2xl p-2 flex flex-col">
                {sections.map((id) => (
                  <li key={id}>
                    <button
                      onClick={() => handleNav(id)}
                      className={`w-full text-left rounded-xl px-4 py-3 text-sm font-medium transition ${
                        active === id
                          ? "bg-purple-500/15 text-white"
                          : "text-text-1 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {t.nav[id]}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}