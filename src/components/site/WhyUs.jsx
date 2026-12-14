import { motion } from "framer-motion";
import { ShieldCheck, ReceiptIndianRupee, CalendarCheck2, MapPinned } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { IMG } from "../../lib/site";
import { useLang } from "../../lib/i18n";

const ICONS = [ShieldCheck, ReceiptIndianRupee, CalendarCheck2, MapPinned];

export const WhyUs = () => {
  const { t } = useLang();
  const w = t.why;
  return (
  <section id="why" data-testid="why-section" className="relative py-24 sm:py-32 bg-[#061224] text-white overflow-hidden grain">
    <div className="absolute inset-0 grid-lines opacity-40 [--line:rgba(255,255,255,0.05)]" />
    <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
      <div className="lg:col-span-5">
        <Reveal>
          <Eyebrow light>{w.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
            {w.h1}<br /><span className="text-[#FF6A00]">{w.h2}</span>
          </h2>
          <p className="mt-6 text-white/75 leading-relaxed max-w-md">{w.intro}</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 100% 82%, 82% 100%, 0 100%)" }}>
            <img src={IMG.engineer} alt={w.imgAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0A1D3A]/70 to-transparent" />
          </div>
        </Reveal>
      </div>
      <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-white/10 rounded-3xl overflow-hidden self-start">
        {w.items.map((p, i) => { const Icon = ICONS[i]; return (
          <Reveal key={i} delay={i * 0.08} className="bg-[#061224]">
            <motion.div whileHover={{ backgroundColor: "rgba(255,106,0,0.08)" }} data-testid={`pillar-${i}`} className="group h-full p-8 sm:p-10">
              <div className="flex items-center justify-between">
                <span className="font-display font-black text-sm text-[#FF6A00]">0{i + 1}</span>
                <Icon size={30} strokeWidth={1.3} className="text-white/80 group-hover:text-[#FF6A00] transition-colors" />
              </div>
              <h3 className="mt-14 text-xl sm:text-2xl font-bold">{p.title}</h3>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">{p.text}</p>
            </motion.div>
          </Reveal>
        ); })}
      </div>
    </div>
  </section>
  );
};
