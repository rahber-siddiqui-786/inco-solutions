import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 28, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.8, delay, ease }}
    {...rest}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, light = false }) => (
  <div className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] font-display ${light ? "text-white/80" : "text-[var(--muted)]"}`}>
    <span className="h-px w-10 bg-[#FF6A00]" />
    {children}
  </div>
);
