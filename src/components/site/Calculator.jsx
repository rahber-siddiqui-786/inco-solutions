import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { AnimatedNumber } from "./AnimatedNumber";
import { calcResidential, calcCommercial } from "./calc";
import { inr, waLink, scrollToId } from "../../lib/site";
import { useLang } from "../../lib/i18n";

const TAB_IDS = ["res", "com"];
const RANGES = {
  res: { bill: [500, 15000, 100, 3000], kw: [1, 10, 0.5, 3] },
  com: { bill: [10000, 500000, 1000, 50000], kw: [10, 500, 5, 50] },
};
const fmtInr = (v) => inr(v);
const fmtKw = (v) => `${(Math.round(v * 2) / 2).toLocaleString("en-IN")} kW`;

const Stat = ({ label, value, format, testid, big }) => (
  <div className={`rounded-2xl p-5 ${big ? "bg-[#FF6A00] text-white" : "bg-white/5 border border-white/10"}`}>
    <div className={`text-xs font-semibold uppercase tracking-wider ${big ? "text-white/90" : "text-white/70"}`}>{label}</div>
    <AnimatedNumber data-testid={testid} value={value} format={format} className="block mt-2 font-display font-extrabold text-2xl sm:text-3xl" />
  </div>
);

const ModeSwitch = ({ mode, setMode, c }) => (
  <div className="inline-flex rounded-full border border-[var(--line)] p-1 text-xs font-bold font-display">
    {[["bill", c.modeBill], ["kw", c.modeKw]].map(([m, l]) => (
      <button key={m} data-testid={`calc-mode-${m}`} onClick={() => setMode(m)} className={`px-4 py-2 rounded-full transition-colors ${mode === m ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)]"}`}>{l}</button>
    ))}
  </div>
);

export const Calculator = () => {
  const { t } = useLang();
  const c = t.calc;
  const fmtYears = useMemo(() => (v) => `${v.toFixed(1)} ${c.yrs}`, [c.yrs]);
  const [tab, setTab] = useState("res");
  const [mode, setMode] = useState("bill");
  const [values, setValues] = useState({ res: { bill: 3000, kw: 3 }, com: { bill: 50000, kw: 50 } });
  const [min, max, step] = RANGES[tab][mode];
  const value = values[tab][mode];
  const r = useMemo(() => (tab === "res" ? calcResidential(mode, value) : calcCommercial(mode, value)), [tab, mode, value]);
  const setValue = (v) => setValues((s) => ({ ...s, [tab]: { ...s[tab], [mode]: v } }));
  const benefitLabel = tab === "res" ? c.benefitRes : c.benefitCom;
  const waBenefit = tab === "res" ? "Govt. Subsidy (PM Surya Ghar + UP)" : "40% AD Tax Benefit (Yr 1)";

  const waText = `Hi INCO SOLUTIONS, here is my solar estimate:\nType: ${tab === "res" ? "Residential" : "Commercial / Industrial"}\n${mode === "bill" ? `Monthly bill: ${inr(value)}` : `System size: ${value} kW`}\nRecommended: ${r.kw} kW\nMonthly savings: ${inr(r.monthly)}\nAnnual savings: ${inr(r.annual)}\n${waBenefit}: ${inr(r.benefit)}\nPayback: ${r.payback.toFixed(1)} years\nPlease share a detailed quote.`;

  return (
    <section id="calculator" data-testid="calculator-section" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl leading-[1.15]">{c.title}</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-12 grid lg:grid-cols-12 rounded-[2rem] overflow-hidden border border-[var(--line)] shadow-[0_40px_100px_-50px_rgba(6,18,36,.6)]">
          <div className="lg:col-span-5 bg-[var(--card)] p-6 sm:p-10">
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[var(--bg2)]">
              {TAB_IDS.map((id, i) => (
                <button key={id} data-testid={`calc-tab-${id}`} onClick={() => setTab(id)} className="relative rounded-xl px-3 py-3 text-left">
                  {tab === id && <motion.span layoutId="calc-tab" className="absolute inset-0 rounded-xl bg-[#0A1D3A]" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                  <span className={`relative block font-display font-bold text-sm ${tab === id ? "text-white" : ""}`}>{c.tabs[i].label}</span>
                  <span className={`relative block text-[11px] mt-0.5 ${tab === id ? "text-[#FF8A3D]" : "text-[var(--muted)]"}`}>{c.tabs[i].sub}</span>
                </button>
              ))}
            </div>
            <div className="mt-8"><ModeSwitch mode={mode} setMode={setMode} c={c} /></div>
            <label className="block mt-8 text-sm font-semibold text-[var(--muted)]" htmlFor="calc-input">{mode === "bill" ? c.labelBill : c.labelKw}</label>
            <div className="mt-3 flex items-baseline gap-2 border-b-2 border-[var(--fg)] focus-within:border-[#FF6A00] transition-colors">
              <span className="font-display font-extrabold text-3xl">{mode === "bill" ? "₹" : ""}</span>
              <input id="calc-input" data-testid="calc-value-input" type="number" inputMode="decimal" min={min} max={max} value={value} onChange={(e) => setValue(e.target.value)} className="w-full bg-transparent font-display font-extrabold text-4xl sm:text-5xl py-2 outline-none" />
              <span className="font-display font-bold text-lg text-[var(--muted)] whitespace-nowrap">{mode === "kw" ? "kW" : c.perMonth}</span>
            </div>
            <input aria-label={c.adjust} data-testid="calc-value-slider" type="range" min={min} max={max} step={step} value={Math.min(max, Math.max(min, Number(value) || min))} onChange={(e) => setValue(Number(e.target.value))} className="inco-range w-full mt-6" />
            <div className="flex justify-between text-xs text-[var(--muted)] mt-2"><span>{mode === "bill" ? inr(min) : `${min} kW`}</span><span>{mode === "bill" ? inr(max) : `${max} kW`}</span></div>
            <p className="mt-8 text-xs text-[var(--muted)] leading-relaxed">
              {c.noteBase} {tab === "res" ? c.noteRes : c.noteCom} {c.noteEnd}
            </p>
          </div>
          <div className="lg:col-span-7 relative bg-[#0A1D3A] text-white p-6 sm:p-10 grain overflow-hidden">
            <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#FF6A00]/20 blur-3xl" />
            <div className="relative">
              <div className="text-xs font-bold uppercase tracking-[0.25em] text-white/70 font-display">{c.recommended}</div>
              <AnimatedNumber data-testid="calc-result-kw" value={r.kw} format={fmtKw} className="block mt-2 font-display font-black text-6xl sm:text-7xl text-[#FF6A00]" />
              <div className="mt-8 grid sm:grid-cols-2 gap-3">
                <Stat label={c.monthly} value={r.monthly} format={fmtInr} testid="calc-result-monthly" />
                <Stat label={c.annual} value={r.annual} format={fmtInr} testid="calc-result-annual" />
                <Stat label={benefitLabel} value={r.benefit} format={fmtInr} testid="calc-result-benefit" big />
                <Stat label={c.payback} value={r.payback} format={fmtYears} testid="calc-result-payback" />
              </div>
              <div className="mt-4 text-sm text-white/75">{c.cost} <span data-testid="calc-result-cost" className="font-semibold text-white">{inr(r.cost)}</span></div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a data-testid="calc-whatsapp-button" href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5A] text-[#06301A] font-extrabold font-display text-sm px-6 py-3.5 rounded-full transition-colors">
                  <MessageCircle size={18} /> {c.wa}
                </a>
                <button data-testid="calc-survey-button" onClick={() => scrollToId("quote")} className="group flex items-center gap-2 border border-white/40 hover:bg-white hover:text-[#0A1D3A] font-bold font-display text-sm px-6 py-3.5 rounded-full transition-colors">
                  {c.survey} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

