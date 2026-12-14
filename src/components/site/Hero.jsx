import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { IMG, GSTIN, scrollToId } from "../../lib/site";
import { TrustBar } from "./TrustBar";
import { useLang } from "../../lib/i18n";

const ease = [0.22, 1, 0.36, 1];

const Line = ({ children, delay }) => (
  <span className="block overflow-hidden pb-1">
    <motion.span className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay, ease }}>
      {children}
    </motion.span>
  </span>
);

const RotatingSeal = ({ text, hi }) => (
  <div className="relative h-36 w-36 xl:h-44 xl:w-44">
    <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 text-white/80">
      <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <text fontSize="15" fontFamily="Montserrat, Mukta" fontWeight="700" letterSpacing={hi ? "1" : "4.2"} fill="currentColor">
        <textPath href="#circ">{text}</textPath>
      </text>
    </svg>
    <div className="absolute inset-[30%] rounded-full bg-[#FF6A00] grid place-items-center shadow-[0_0_60px_rgba(255,106,0,.6)]">
      <svg viewBox="0 0 24 24" className="h-8 w-8 text-white" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </div>
  </div>
);

export const Hero = () => {
  const ref = useRef(null);
  const { lang, t } = useLang();
  const h = t.hero;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 20 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="home" ref={ref} data-testid="hero-section" onMouseMove={onMove} className="relative pt-[72px]">
      <div className="relative min-h-[calc(100svh-72px)] overflow-hidden grain">
        <motion.div style={{ y: bgY }} initial={{ scale: 1.25 }} animate={{ scale: 1.08 }} transition={{ duration: 2.4, ease }} className="absolute inset-0">
          <img src={IMG.hero} alt={h.imgAlt} className="h-full w-full object-cover" fetchpriority="high" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#061224]/95 via-[#0A1D3A]/85 to-[#0A1D3A]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061224] via-transparent to-transparent" />
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.6, delay: 0.2, ease }} className="absolute top-0 left-0 right-0 h-[3px] bg-[#FF6A00] origin-left" />

        <motion.div style={{ y: textY }} className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 sm:pt-20 lg:pt-24 pb-56 sm:pb-48 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-9">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} data-testid="hero-badge" className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 text-[11px] sm:text-xs font-semibold text-white">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-[#FF6A00] opacity-75 animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6A00]" /></span>
              {h.badge} <span className="text-white/40">|</span> GSTIN: {GSTIN}
            </motion.div>
            <h1 key={lang} data-testid="hero-headline" className={`mt-8 font-black uppercase text-white tracking-tight text-[2.6rem] sm:text-6xl lg:text-7xl xl:text-[5.6rem] ${lang === "hi" ? "leading-[1.25]" : "leading-[0.95]"}`}>
              <Line delay={0.45}>{h.lines[0]}</Line>
              <Line delay={0.6}>{h.lines[1]}</Line>
              <Line delay={0.75}><span className="text-[#FF6A00]">{h.lines[2]}</span></Line>
              <Line delay={0.9}><span className="text-[#FF6A00]">{h.lines[3]}</span></Line>
            </h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.2 }} data-testid="hero-subheadline" className="mt-8 max-w-xl text-base md:text-lg text-white/85 leading-relaxed">
              {h.subPre}<span className="text-white font-semibold">{h.subBold}</span>{h.subPost}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.35 }} className="mt-10 flex flex-wrap gap-3 sm:gap-4">
              <button data-testid="hero-quote-button" onClick={() => scrollToId("quote")} className="group flex items-center gap-2 bg-[#FF6A00] hover:bg-[#E55C00] text-white font-extrabold font-display tracking-wider text-sm px-7 py-4 rounded-full shadow-[0_12px_40px_-10px_rgba(255,106,0,.7)] transition-colors">
                {h.quote} <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button data-testid="hero-services-button" onClick={() => scrollToId("services")} className="group flex items-center gap-1 border-2 border-white/80 text-white hover:bg-white hover:text-[#0A1D3A] font-extrabold font-display tracking-wider text-sm px-7 py-4 rounded-full transition-colors">
                {h.services} <ChevronRight size={17} className="transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>
          <div className="hidden lg:flex lg:col-span-3 items-start justify-end pt-10" style={{ perspective: 800 }}>
            <motion.div style={{ rotateX: rx, rotateY: ry }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 1 }}>
              <RotatingSeal text={h.seal} hi={lang === "hi"} />
            </motion.div>
          </div>
        </motion.div>
      </div>
      <TrustBar />
    </section>
  );
};
