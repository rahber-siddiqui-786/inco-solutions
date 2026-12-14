import { motion } from "framer-motion";
import { Sun, HardHat, Gauge, MapPin } from "lucide-react";
import { useLang } from "../../lib/i18n";

const ICONS = [Sun, HardHat, Gauge, MapPin];

export const TrustBar = () => {
  const { t } = useLang();
  const ITEMS = t.trust.map((x, i) => ({ ...x, icon: ICONS[i] }));
  return (
  <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 -mt-40 sm:-mt-28">
    <div data-testid="trust-bar" className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-[0_30px_80px_-30px_rgba(6,18,36,.55)]">
      {ITEMS.map((it, i) => (
        <motion.div
          key={i}
          data-testid={`trust-item-${i}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`group p-5 sm:p-7 flex flex-col sm:flex-row gap-3 sm:gap-4 items-start border-[var(--line)] ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""}`}
        >
          <span className="h-11 w-11 shrink-0 rounded-xl bg-[#FF6A00]/10 grid place-items-center text-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-white transition-colors">
            <it.icon size={20} strokeWidth={1.6} />
          </span>
          <div>
            <div className="font-display font-bold text-sm sm:text-base leading-tight">{it.title}</div>
            <div className="text-xs sm:text-sm text-[var(--muted)] mt-1">{it.sub}</div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
  );
};
