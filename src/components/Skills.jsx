import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "../hooks/useLanguage"
import { skills, skillCategories } from "../data/skills"

export default function Skills() {
  const { t } = useLanguage()
  const [active, setActive] = useState("all")

  const filtered = useMemo(
    () => (active === "all" ? skills : skills.filter((s) => s.category === active)),
    [active]
  )

  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-purple-300/80 uppercase">
            02 — {t.skills.title}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {t.skills.title}
          </h2>
          <p className="mt-3 text-text-2 max-w-2xl mx-auto">{t.skills.subtitle}</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {skillCategories.map((cat) => {
            const Icon = cat.icon
            const isActive = active === cat.id
            const label = cat.labelKey.split(".").reduce((obj, key) => obj?.[key], t.skills)
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-purple-900/30"
                    : "glass text-text-1 hover:text-white hover:border-purple-400/40"
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            )
          })}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="neon-card glass rounded-2xl p-5 flex flex-col items-center justify-center gap-3 text-center group"
              >
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl border transition group-hover:scale-110"
                  style={{
                    borderColor: `${skill.color}55`,
                    backgroundColor: `${skill.color}14`,
                  }}
                >
                  <span
                    className="font-display font-bold text-lg"
                    style={{ color: skill.color }}
                  >
                    {skill.name.charAt(0)}
                  </span>
                </div>
                <span className="font-medium text-sm text-white">{skill.name}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}