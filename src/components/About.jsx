import { motion } from "framer-motion"
import { User, GraduationCap, MapPin, Sparkles, Briefcase } from "lucide-react"
import { useLanguage } from "../hooks/useLanguage"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-purple-300/80 uppercase">
            01 — {t.about.title}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {t.about.title}
          </h2>
          <p className="mt-3 text-text-2 max-w-2xl mx-auto">{t.about.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Profile card */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="neon-card glass rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-purple-600/40 to-pink-500/30 border border-purple-400/30">
                  <User size={22} className="text-purple-200" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {t.about.profileTitle}
                </h3>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <User size={16} className="mt-0.5 text-purple-300 shrink-0" />
                  <div>
                    <dt className="text-text-2 text-xs uppercase tracking-wider">{t.about.fields.name}</dt>
                    <dd className="text-white font-medium">{t.hero.name}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Briefcase size={16} className="mt-0.5 text-purple-300 shrink-0" />
                  <div>
                    <dt className="text-text-2 text-xs uppercase tracking-wider">{t.about.fields.role}</dt>
                    <dd className="text-white font-medium">{t.about.roleValue}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap size={16} className="mt-0.5 text-purple-300 shrink-0" />
                  <div>
                    <dt className="text-text-2 text-xs uppercase tracking-wider">{t.about.fields.education}</dt>
                    <dd className="text-white font-medium">{t.about.educationValue}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 text-purple-300 shrink-0" />
                  <div>
                    <dt className="text-text-2 text-xs uppercase tracking-wider">{t.about.fields.location}</dt>
                    <dd className="text-white font-medium">{t.about.locationValue}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Interests */}
            <div className="neon-card glass rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-purple-500/15 border border-purple-400/20">
                  <Sparkles size={18} className="text-purple-200" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {t.about.interestsTitle}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {t.about.interests.map((interest) => (
                  <motion.li
                    key={interest}
                    variants={item}
                    className="rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-100"
                  >
                    {interest}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Text + stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 space-y-6"
          >
            <div className="neon-card glass rounded-3xl p-6 sm:p-8 space-y-4 text-text-1 leading-relaxed">
              <p>{t.about.paragraph1}</p>
              <p>{t.about.paragraph2}</p>
              <p>{t.about.paragraph3}</p>
              <p>{t.about.paragraph4}</p>
            </div>

            {/* Stats */}
            <div>
              <h3 className="font-display text-sm uppercase tracking-widest text-text-2 mb-3">
                {t.about.statsTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {t.about.stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="neon-card glass rounded-2xl p-5 text-center"
                  >
                    <div className="font-display text-3xl font-bold text-gradient">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-text-2">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-text-2/70">{t.about.statsNote}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}