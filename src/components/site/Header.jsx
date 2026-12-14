import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { NAV, CALL_NUMBER, scrollToId } from "../../lib/site";
import { useLang } from "../../lib/i18n";

const LangToggle = () => {
  const { lang, t, toggle } = useLang();
  return (
    <button
      data-testid="language-toggle-button"
      onClick={toggle}
      aria-label={t.header.langAria}
      className="relative h-10 rounded-full border border-[var(--line)] hover:border-[#FF6A00] px-1 flex items-center text-[11px] font-extrabold font-display transition-colors"
    >
      {["en", "hi"].map((l) => (
        <span key={l} className="relative px-2.5 py-1.5">
          {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-[#FF6A00]" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
          <span className={`relative ${lang === l ? "text-white" : "text-[var(--muted)]"}`}>{l === "en" ? "EN" : "हिं"}</span>
        </span>
      ))}
    </button>
  );
};

const ThemeToggle = ({ dark, onToggle }) => (
  <button
    data-testid="theme-toggle-button"
    onClick={onToggle}
    aria-label="Toggle dark mode"
    className="relative h-10 w-10 rounded-full border border-[var(--line)] grid place-items-center overflow-hidden hover:border-[#FF6A00] transition-colors"
  >
    <AnimatePresence initial={false}>
      <motion.span
        key={dark ? "moon" : "sun"}
        initial={{ y: 18, opacity: 0, rotate: -90 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        exit={{ y: -18, opacity: 0, rotate: 90 }}
        transition={{ duration: 0.35 }}
        className="absolute"
      >
        {dark ? <Moon size={18} /> : <Sun size={18} className="text-[#FF6A00]" />}
      </motion.span>
    </AnimatePresence>
  </button>
);

export const Header = ({ dark, onToggle }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow] duration-300 border-b border-[var(--line)] backdrop-blur-xl bg-[var(--bg)] ${scrolled ? "shadow-[0_10px_30px_-15px_rgba(6,18,36,.35)]" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <button data-testid="header-logo" onClick={() => go("home")} className="shrink-0" aria-label="INCO SOLUTIONS home">
          <img src={dark ? "/logo-white.webp" : "/logo-blue.webp"} alt="INCO SOLUTIONS – Powering Tomorrow" className="h-[54px] w-auto" width="92" height="54" />
        </button>
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((id) => (
            <button key={id} data-testid={`nav-${id}`} onClick={() => go(id)} className="group relative px-3 py-2 text-sm font-semibold font-display text-[var(--fg)] whitespace-nowrap">
              {t.nav[id]}
              <span className="absolute left-3 right-3 bottom-1 h-[2px] bg-[#FF6A00] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LangToggle />
          <ThemeToggle dark={dark} onToggle={onToggle} />
          <a href={`tel:+91${CALL_NUMBER}`} data-testid="header-call-button" className="hidden xl:flex items-center gap-2 text-sm font-bold font-display hover:text-[#FF6A00] transition-colors">
            <span className="h-9 w-9 rounded-full bg-[#FF6A00]/10 grid place-items-center"><Phone size={15} className="text-[#FF6A00]" /></span>
            {CALL_NUMBER}
          </a>
          <button data-testid="header-quote-button" onClick={() => go("quote")} className="hidden sm:flex items-center gap-1.5 bg-[#FF6A00] hover:bg-[#E55C00] text-white text-xs font-extrabold font-display tracking-wider px-5 py-3 rounded-full transition-colors">
            {t.header.quote} <ArrowUpRight size={15} />
          </button>
          <button data-testid="mobile-menu-toggle" onClick={() => setOpen(!open)} className="lg:hidden h-10 w-10 grid place-items-center rounded-full border border-[var(--line)]" aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div data-testid="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden bg-[var(--bg)] border-t border-[var(--line)]">
            <div className="px-5 py-5 flex flex-col gap-1">
              {NAV.map((id) => (
                <button key={id} data-testid={`mobile-nav-${id}`} onClick={() => go(id)} className="text-left py-3 text-lg font-bold font-display border-b border-[var(--line)]">{t.nav[id]}</button>
              ))}
              <a href={`tel:+91${CALL_NUMBER}`} data-testid="mobile-call-button" className="mt-4 flex items-center justify-center gap-2 bg-[#FF6A00] text-white font-bold font-display py-3.5 rounded-full"><Phone size={16} /> {t.header.call} {CALL_NUMBER}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
