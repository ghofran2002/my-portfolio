import { useState } from "react"
import { motion } from "framer-motion"
import { ExternalLink, CheckCircle2, Clock, ArrowUpRight } from "lucide-react"
import GithubIcon from "./GithubIcon"
import { useLanguage } from "../hooks/useLanguage"
import { projects } from "../data/projects"
import ProjectModal from "./ProjectModal"

export default function Projects() {
  const { t, lang } = useLanguage()
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-purple-300/80 uppercase">
            03 — {t.projects.title}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {t.projects.title}
          </h2>
          <p className="mt-3 text-text-2 max-w-2xl mx-auto">{t.projects.subtitle}</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="neon-card glass rounded-3xl overflow-hidden flex flex-col group"
            >
              {/* Visual */}
              <div className="relative h-44 overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                    }}
                  />
                ) : null}
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-br ${project.gradient}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), transparent 55%), radial-gradient(circle at 70% 70%, rgba(255,255,255,0.2), transparent 55%)",
                }} />
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${
                      project.status === "completed"
                        ? "bg-emerald-500/25 text-emerald-200 border border-emerald-400/30"
                        : "bg-amber-500/25 text-amber-200 border border-amber-400/30"
                    }`}
                  >
                    {project.status === "completed" ? (
                      <CheckCircle2 size={11} />
                    ) : (
                      <Clock size={11} />
                    )}
                    {t.projects.status[project.status]}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-display text-lg font-bold text-white leading-snug drop-shadow">
                    {project.title[lang]}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-sm text-text-2 leading-relaxed line-clamp-3">
                  {project.description[lang]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-text-1"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-text-2">
                      +{project.tech.length - 5}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                  <button
                    onClick={() => setSelected(project)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-3 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 hover:opacity-95 transition"
                  >
                    {t.projects.viewDetails}
                    <ArrowUpRight size={15} />
                  </button>

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.projects.github} — ${project.title[lang]}`}
                      className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-text-1 hover:text-white hover:border-purple-400/50 transition"
                    >
                      <GithubIcon />
                    </a>
                  ) : (
                    <span
                      title={`${t.projects.github}: —`}
                      aria-label={`${t.projects.github} not provided`}
                      className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-text-2/50 cursor-not-allowed"
                    >
                      <GithubIcon size={17} />
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-text-2/70">{t.projects.note}</p>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}