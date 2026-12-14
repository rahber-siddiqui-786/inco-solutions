import { motion } from "framer-motion";
import { Home, Building2, Factory, Wrench, ArrowUpRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { scrollToId } from "../../lib/site";
import { useLang } from "../../lib/i18n";

const META = [
  { id: "residential", icon: Home },
  { id: "commercial", icon: Building2 },
  { id: "industrial", icon: Factory },
  { id: "om", icon: Wrench },
];

const Card = ({ s, i, enquire }) => (
  <Reveal delay={i * 0.08} className="h-full">
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      data-testid={`service-card-${s.id}`}
      className="group relative h-full flex flex-col rounded-3xl border border-[var(--line)] bg-[var(--card)] p-7 sm:p-8 overflow-hidden hover:border-[#FF6A00] transition-colors"
    >
      <span className="absolute -right-6 -top-8 font-display font-black text-[8rem] leading-none text-[var(--fg)] opacity-[0.04]">0{i + 1}</span>
      <span className="h-14 w-14 rounded-2xl border border-[var(--line)] grid place-items-center text-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-white group-hover:border-[#FF6A00] transition-colors">
        <s.icon size={26} strokeWidth={1.4} />
      </span>
      <span className="mt-8 self-start text-[11px] font-bold uppercase tracking-wider font-display px-3 py-1 rounded-full bg-[#FF6A00]/10 text-[#C24F00] dark:text-[#FF8A3D]">{s.tag}</span>
      <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
      <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed flex-1">{s.text}</p>
      <button data-testid={`service-enquire-${s.id}`} onClick={() => scrollToId("quote")} className="mt-8 flex items-center gap-2 text-sm font-bold font-display group-hover:text-[#FF6A00] transition-colors">
        {enquire} <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </motion.div>
  </Reveal>
);

export const Services = () => {
  const { t } = useLang();
  const sv = t.services;
  return (
  <section id="services" data-testid="services-section" className="py-24 sm:py-32 bg-[var(--bg2)]">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <Reveal>
          <Eyebrow>{sv.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-2xl leading-[1.15]">{sv.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-[var(--muted)]">{sv.intro}</p>
        </Reveal>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {META.map((m, i) => <Card key={m.id} s={{ ...m, ...sv.items[i] }} i={i} enquire={sv.enquire} />)}
      </div>
    </div>
  </section>
  );
};
