import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, Send, AlertCircle, CheckCircle2 } from "lucide-react"
import GithubIcon, { LinkedinIcon } from "./GithubIcon"
import { useLanguage } from "../hooks/useLanguage"

// Configure these placeholders — the form will NOT pretend to send until you wire a service.
const CONTACT_CONFIG = {
  email: "ghofranmejaouel@gmail.com",
  github: "https://github.com/ghofran2002",
  linkedin: "https://www.linkedin.com/in/ghofran-mejaouel-14ba34271/",
  // Set to true only after wiring EmailJS or your own backend API.
  emailServiceConfigured: false,
}

const initialForm = { name: "", email: "", subject: "", message: "" }

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | sending | success | notConfigured

  const validate = () => {
    const e = {}
    const f = t.contact.form
    if (!form.name.trim()) e.name = f.errors.required
    if (!form.email.trim()) e.email = f.errors.required
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = f.errors.email
    if (!form.subject.trim()) e.subject = f.errors.required
    if (!form.message.trim()) e.message = f.errors.required
    else if (form.message.trim().length < 10) e.message = f.errors.messageMin
    return e
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (status !== "idle") setStatus("idle")
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const validation = validate()
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    // NOTE: No sending service is wired yet. Do not fake success.
    if (!CONTACT_CONFIG.emailServiceConfigured) {
      setStatus("notConfigured")
      return
    }

    // Example future integration:
    // setStatus("sending")
    // await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)
    // setStatus("success")
    setStatus("notConfigured")
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-purple-300/80 uppercase">
            05 — {t.contact.title}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-text-2 max-w-2xl mx-auto">{t.contact.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={onSubmit}
              noValidate
              className="neon-card glass rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  label={t.contact.form.name}
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder={t.contact.form.namePlaceholder}
                  error={errors.name}
                />
                <Field
                  label={t.contact.form.email}
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder={t.contact.form.emailPlaceholder}
                  error={errors.email}
                />
              </div>

              <Field
                label={t.contact.form.subject}
                name="subject"
                value={form.subject}
                onChange={onChange}
                placeholder={t.contact.form.subjectPlaceholder}
                error={errors.subject}
              />

              <Field
                label={t.contact.form.message}
                name="message"
                as="textarea"
                rows={5}
                value={form.message}
                onChange={onChange}
                placeholder={t.contact.form.messagePlaceholder}
                error={errors.message}
              />

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-purple-900/30 hover:opacity-95 disabled:opacity-60 transition"
              >
                <Send size={18} />
                {status === "sending" ? t.contact.form.sending : t.contact.form.send}
              </button>

              {status === "notConfigured" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-sm text-amber-200">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <span>{t.contact.form.notConfigured}</span>
                </div>
              )}

              {status === "success" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  <span>{t.contact.form.success}</span>
                </div>
              )}
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="neon-card glass rounded-3xl p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-5">
                {t.contact.info.title}
              </h3>

              <ul className="space-y-4 text-sm">
                <InfoItem
                  icon={Mail}
                  label={t.contact.info.email}
                  value={CONTACT_CONFIG.email}
                  hint={t.contact.info.emailPlaceholder}
                  href={`mailto:${CONTACT_CONFIG.email}`}
                />
                <InfoItem
                  icon={GithubIcon}
                  label={t.contact.info.github}
                  value="ghofran2002"
                  href={CONTACT_CONFIG.github}
                />
                <InfoItem
                  icon={LinkedinIcon}
                  label={t.contact.info.linkedin}
                  value="LinkedIn"
                  hint={t.contact.info.linkedinPlaceholder}
                  href={CONTACT_CONFIG.linkedin}
                />
                <InfoItem
                  icon={MapPin}
                  label={t.contact.info.location}
                  value={t.contact.info.locationValue}
                />
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, value, onChange, placeholder, error, type = "text", as, rows }) {
  const base =
    "w-full rounded-xl border bg-[#0b0616] px-4 py-3 text-sm text-white placeholder:text-text-2/50 outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30"
  return (
    <div>
      <label htmlFor={name} className="block text-xs font-semibold uppercase tracking-wider text-text-2 mb-2">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${base} resize-none ${error ? "border-red-400/60" : "border-white/10"}`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${base} ${error ? "border-red-400/60" : "border-white/10"}`}
        />
      )}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}

function InfoItem({ icon: Icon, label, value, href, hint }) {
  const content = (
    <div className="flex items-start gap-3 group">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-purple-500/15 border border-purple-400/25 text-purple-200 shrink-0 group-hover:scale-105 transition">
        <Icon size={17} />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-text-2">{label}</div>
        <div className="text-white font-medium break-all">{value}</div>
        {hint && !href && <div className="text-xs text-text-2/60 mt-0.5">{hint}</div>}
      </div>
    </div>
  )
  return (
    <li>
      {href ? (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="block hover:text-purple-200 transition"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </li>
  )
}