import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Download, Mail, Terminal } from "lucide-react"
import GithubIcon, { LinkedinIcon } from "./GithubIcon"
import { useLanguage } from "../hooks/useLanguage"

const CODE_LINES = [
  { indent: 0, tokens: [{ t: "const", c: "text-purple-400" }, { t: " developer", c: "text-white" }, { t: " = ", c: "text-text-2" }, { t: "{", c: "text-text-2" }] },
  { indent: 1, tokens: [{ t: "name", c: "text-sky-300" }, { t: ": ", c: "text-text-2" }, { t: "'Ghofran Mejaouel'", c: "text-pink-400" }, { t: ",", c: "text-text-2" }] },
  { indent: 1, tokens: [{ t: "role", c: "text-sky-300" }, { t: ": ", c: "text-text-2" }, { t: "'Full-Stack Web Developer'", c: "text-pink-400" }, { t: ",", c: "text-text-2" }] },
  { indent: 1, tokens: [{ t: "stack", c: "text-sky-300" }, { t: ": ", c: "text-text-2" }, { t: "['React'", c: "text-pink-400" }, { t: ", ", c: "text-text-2" }, { t: "'Node.js'", c: "text-pink-400" }, { t: ", ", c: "text-text-2" }, { t: "'MongoDB'", c: "text-pink-400" }, { t: "]", c: "text-text-2" }, { t: ",", c: "text-text-2" }] },
  { indent: 1, tokens: [{ t: "focus", c: "text-sky-300" }, { t: ": ", c: "text-text-2" }, { t: "'Clean & scalable apps'", c: "text-pink-400" }, { t: ",", c: "text-text-2" }] },
  { indent: 0, tokens: [{ t: "}", c: "text-text-2" }] },
]

export default function Hero() {
  const { t } = useLanguage()
  const roles = t.hero.roles
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex % roles.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 70)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), 35)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, roleIndex, roles])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-pink-500/15 blur-3xl animate-pulse-glow [animation-delay:1s]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Availability */}
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-text-1">{t.hero.available}</span>
            </div>

            <p className="font-display text-sm sm:text-base tracking-[0.35em] text-purple-300/90 mb-4">
              {t.hero.greeting}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
              {t.hero.name}
            </h1>

            <h2 className="mt-4 font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-gradient min-h-[2.5rem]">
              {text}
              <span className="ml-0.5 inline-block w-[3px] h-[1.1em] align-middle bg-pink-400 animate-pulse" />
            </h2>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-text-2 leading-relaxed">
              {t.hero.description}
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:shadow-purple-700/40"
              >
                {t.hero.viewProjects}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 rounded-xl glass glass-hover px-6 py-3 font-semibold text-white transition"
              >
                <Download size={18} />
                {t.hero.downloadCV}
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-semibold text-text-1 hover:border-purple-400/60 hover:text-white transition"
              >
                <Mail size={18} />
                {t.hero.contactMe}
              </motion.button>
            </div>

            {/* Socials */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-text-2">Social</span>
              <span className="h-px w-8 bg-white/10" />
              <a
                href="https://github.com/ghofran2002"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-xl glass glass-hover text-text-1 hover:text-white transition"
              >
                <GithubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/your-profile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-xl glass glass-hover text-text-1 hover:text-white transition"
              >
                <LinkedinIcon size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right — terminal / code card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative neon-card glass rounded-3xl p-4 sm:p-5 shadow-2xl shadow-purple-900/20">
              {/* window bar */}
              <div className="flex items-center gap-2 mb-4">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
                <div className="ml-3 flex items-center gap-2 text-xs text-text-2">
                  <Terminal size={14} />
                  {t.hero.terminalTitle}
                </div>
              </div>

              {/* code block */}
              <div className="rounded-2xl bg-[#0a0614] border border-white/5 p-4 font-mono text-xs sm:text-sm leading-relaxed">
                {CODE_LINES.map((line, i) => (
                  <div key={i} className="flex">
                    <span className="mr-4 w-5 text-right text-text-2/50 select-none">{i + 1}</span>
                    <span style={{ paddingLeft: line.indent * 16 }}>
                      {line.tokens.map((tok, j) => (
                        <span key={j} className={tok.c}>
                          {tok.t}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>

              {/* terminal output */}
              <div className="mt-4 rounded-2xl bg-[#0a0614] border border-white/5 p-4 font-mono text-xs sm:text-sm leading-relaxed text-text-1">
                {t.hero.terminalLines.map((line, i) => (
                  <div key={i} className={line.startsWith("$") ? "text-purple-300" : "text-text-1"}>
                    {line}
                  </div>
                ))}
              </div>

              {/* floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-5 -right-5 hidden sm:flex items-center gap-2 rounded-xl glass px-3 py-2 text-xs font-semibold text-white shadow-lg"
              >
                <span className="h-2 w-2 rounded-full bg-sky-400" /> React
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-5 -left-5 hidden sm:flex items-center gap-2 rounded-xl glass px-3 py-2 text-xs font-semibold text-white shadow-lg"
              >
                <span className="h-2 w-2 rounded-full bg-green-400" /> Node.js
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 right-10 hidden lg:flex items-center gap-2 rounded-xl glass px-3 py-2 text-xs font-semibold text-white shadow-lg"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> MongoDB
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}