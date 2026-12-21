import { motion } from "framer-motion"
import { GraduationCap, CheckCircle2 } from "lucide-react"
import { useLanguage } from "../hooks/useLanguage"

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-purple-300/80 uppercase">
            04 — {t.experience.title}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {t.experience.title}
          </h2>
          <p className="mt-3 text-text-2 max-w-2xl mx-auto">{t.experience.subtitle}</p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* vertical line */}
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/60 via-pink-500/40 to-transparent sm:-translate-x-1/2" />

          {/* Education node */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="relative pl-14 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-8 mb-12"
          >
            <div className="absolute left-0 sm:left-1/2 top-2 sm:-translate-x-1/2 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 shadow-lg shadow-purple-900/40 z-10">
              <GraduationCap size={18} className="text-white" />
            </div>

            <div className="sm:col-start-1 sm:text-right sm:pr-8">
              <span className="text-xs uppercase tracking-widest text-purple-300/80 font-semibold">
                {t.experience.educationTitle}
              </span>
            </div>

            <div className="sm:col-start-2 sm:pl-8 mt-2 sm:mt-0">
              <div className="neon-card glass rounded-2xl p-5">
                <h3 className="font-display text-lg font-semibold text-white leading-snug">
                  {t.experience.degree}
                </h3>
                <p className="mt-1.5 text-sm text-text-2">{t.experience.school}</p>
              </div>
            </div>
          </motion.div>

          {/* Activities node */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative pl-14 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-8"
          >
            <div className="absolute left-0 sm:left-1/2 top-2 sm:-translate-x-1/2 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 shadow-lg shadow-purple-900/40 z-10">
              <CheckCircle2 size={18} className="text-white" />
            </div>

            <div className="sm:col-start-1 sm:text-right sm:pr-8">
              <span className="text-xs uppercase tracking-widest text-purple-300/80 font-semibold">
                {t.experience.activitiesTitle}
              </span>
            </div>

            <div className="sm:col-start-2 sm:pl-8 mt-2 sm:mt-0">
              <div className="neon-card glass rounded-2xl p-5">
                <ul className="space-y-2.5">
                  {t.experience.activities.map((activity) => (
                    <li key={activity} className="flex items-start gap-2.5 text-sm text-text-1">
                      <CheckCircle2 size={15} className="mt-0.5 text-purple-400 shrink-0" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}