import { motion } from "framer-motion";
import { Eye, Target, BadgeIndianRupee, Ruler, Quote } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { IMG } from "../../lib/site";
import { useLang } from "../../lib/i18n";

const Point = ({ icon: Icon, title, text }) => (
  <div className="flex gap-4">
    <span className="h-10 w-10 shrink-0 rounded-lg border border-[var(--line)] grid place-items-center text-[#FF6A00]"><Icon size={18} strokeWidth={1.6} /></span>
    <div>
      <div className="font-display font-bold">{title}</div>
      <p className="text-sm text-[var(--muted)] mt-1 leading-relaxed">{text}</p>
    </div>
  </div>
);

const MDCard = ({ a }) => (
  <div data-testid="md-message-card" className="relative h-full rounded-3xl bg-[#0A1D3A] text-white p-8 sm:p-10 overflow-hidden grain">
    <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#FF6A00]/25 blur-3xl" />
    <Quote size={44} className="text-[#FF6A00]" strokeWidth={1.4} />
    <div className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-white/70 font-display">{a.mdEyebrow}</div>
    <blockquote data-testid="md-quote" className="relative mt-6 font-display font-semibold text-xl sm:text-2xl leading-snug">
      {a.mdQuote}
    </blockquote>
    <div className="relative mt-10 flex items-center gap-4">
      <span className="h-14 w-14 rounded-full bg-[#FF6A00] grid place-items-center font-display font-black text-2xl">{a.mdName[0]}</span>
      <div>
        <div className="font-display font-bold text-lg">{a.mdName}</div>
        <div className="text-sm text-white/70">{a.mdRole}</div>
      </div>
    </div>
  </div>
);

export const About = () => {
  const { t } = useLang();
  const a = t.about;
  return (
  <section id="about" data-testid="about-section" className="py-24 sm:py-32">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
        <Reveal className="lg:col-span-7">
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
            {a.hPre}<span className="text-[#FF6A00]">{a.hAccent}</span>{a.hPost}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed">
            {a.intro}
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
        <Reveal className="md:col-span-3 lg:col-span-5 md:row-span-2">
          <div className="relative h-full min-h-[340px] rounded-3xl overflow-hidden group">
            <motion.img whileHover={{ scale: 1.06 }} transition={{ duration: 1.2 }} src={IMG.residential} alt={a.imgAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/85 via-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="font-display font-black text-5xl">80%</div>
              <div className="text-sm text-white/85 mt-1">{a.statLabel}</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.05} className="md:col-span-3 lg:col-span-4">
          <div className="h-full rounded-3xl bg-[var(--bg2)] border border-[var(--line)] p-7 sm:p-8 space-y-7">
            <Point icon={BadgeIndianRupee} title={a.pricingT} text={a.pricingX} />
            <Point icon={Ruler} title={a.designT} text={a.designX} />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-6 lg:col-span-3 md:row-span-2">
          <MDCard a={a} />
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-3 lg:col-span-4">
          <div className="h-full rounded-3xl border border-[var(--line)] bg-[var(--card)] p-7 sm:p-8 grid sm:grid-cols-2 md:grid-cols-1 gap-7">
            <Point icon={Eye} title={a.visionT} text={a.visionX} />
            <Point icon={Target} title={a.missionT} text={a.missionX} />
          </div>
        </Reveal>
      </div>
    </div>
  </section>
  );
};
