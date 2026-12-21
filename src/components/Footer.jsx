import { ArrowUp, Heart } from "lucide-react"
import GithubIcon, { LinkedinIcon } from "./GithubIcon"
import { useLanguage } from "../hooks/useLanguage"

export default function Footer() {
  const { t } = useLanguage()

  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="relative pt-16 pb-8 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-purple-500/40 bg-gradient-to-br from-purple-600/30 to-pink-500/20 font-display text-sm font-bold text-white">
                GM
              </span>
              <span className="font-display font-semibold text-white">Ghofran Mejaouel</span>
            </div>
            <p className="text-sm text-text-2 max-w-xs leading-relaxed">{t.footer.tagline}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-3">Social</h4>
            <div className="flex gap-2">
              <a
                href="https://github.com/ghofran2002"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-text-1 hover:text-white hover:border-purple-400/50 transition"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/ghofran-mejaouel-14ba34271/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-text-1 hover:text-white hover:border-purple-400/50 transition"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
          </div>

          <div className="sm:text-right">
            <button
              onClick={backToTop}
              className="inline-flex items-center gap-2 rounded-xl glass glass-hover px-4 py-2.5 text-sm font-medium text-white transition"
            >
              {t.footer.backToTop}
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-2">
          <p>
            © {new Date().getFullYear()} Ghofran Mejaouel. {t.footer.rights}
          </p>
          <p className="flex items-center gap-1.5">
            {t.footer.builtWith} <Heart size={12} className="text-pink-400" />
          </p>
        </div>
      </div>
    </footer>
  )
}