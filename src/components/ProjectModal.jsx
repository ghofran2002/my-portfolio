import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle2, Clock, ExternalLink } from "lucide-react"
import GithubIcon from "./GithubIcon"
import { useLanguage } from "../hooks/useLanguage"

export default function ProjectModal({ project, onClose }) {
  const { t, lang } = useLanguage()

  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass border border-purple-400/25 p-6 sm:p-8"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-text-1 hover:text-white hover:border-purple-400/50 transition"
              aria-label={t.projects.close}
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div className="mb-5">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    project.status === "completed"
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/25"
                      : "bg-amber-500/15 text-amber-300 border border-amber-400/25"
                  }`}
                >
                  {project.status === "completed" ? (
                    <CheckCircle2 size={12} />
                  ) : (
                    <Clock size={12} />
                  )}
                  {t.projects.status[project.status]}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white pr-10">
                {project.title[lang]}
              </h3>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h4 className="text-xs uppercase tracking-widest text-purple-300/80 font-semibold mb-2">
                {t.projects.projectOverview}
              </h4>
              <p className="text-text-1 leading-relaxed">{project.description[lang]}</p>
            </div>

            {/* Highlights */}
            <div className="mb-6">
              <h4 className="text-xs uppercase tracking-widest text-purple-300/80 font-semibold mb-3">
                {t.projects.highlights}
              </h4>
              <ul className="space-y-2">
                {project.highlights[lang].map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-text-1">
                    <CheckCircle2 size={16} className="mt-0.5 text-purple-400 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div className="mb-6">
              <h4 className="text-xs uppercase tracking-widest text-purple-300/80 font-semibold mb-3">
                {t.projects.techStack}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-purple-400/25 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 hover:opacity-95 transition"
                >
                  <GithubIcon size={16} />
                  {project.githubLabel === "backendRepo"
                    ? t.projects.backendRepo
                    : t.projects.github}
                  <ExternalLink size={14} />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-2.5 text-sm text-text-2">
                  <GithubIcon size={16} />
                  {t.projects.github}: —
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}