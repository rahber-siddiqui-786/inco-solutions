import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, CheckCircle2, Loader2, Phone, Mail } from "lucide-react";
import { toast } from "sonner";
import { Reveal, Eyebrow } from "./Reveal";
import { EMAIL, CALL_NUMBER, waLink, scrollToId } from "../../lib/site";
import { useLang } from "../../lib/i18n";

const EMPTY = { name: "", mobile: "", email: "", property: "Residential", sizeType: "bill", size: "", city: "", message: "" };
const PROPERTY = ["Residential", "Commercial", "Industrial", "Government"];
const inputCls = "w-full bg-transparent border-b-2 border-[var(--line)] focus:border-[#FF6A00] outline-none py-3 text-base transition-colors placeholder:text-[var(--muted)]/70";

const Field = ({ label, children }) => (
  <label className="block">
    <span className="text-xs font-bold uppercase tracking-wider font-display text-[var(--muted)]">{label}</span>
    {children}
  </label>
);

const summary = (f) => `Name: ${f.name}\nMobile: ${f.mobile}\nEmail: ${f.email || "-"}\nProperty: ${f.property}\n${f.sizeType === "bill" ? `Monthly bill: ₹${f.size}` : `Required capacity: ${f.size} kW`}\nCity/Locality: ${f.city}\nMessage: ${f.message || "-"}`;

const ThankYou = ({ form, onReset, q }) => (
  <motion.div key="thanks" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} data-testid="quote-thank-you" className="flex flex-col items-start justify-center h-full min-h-[420px]">
    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }} className="h-16 w-16 rounded-full bg-[#FF6A00] grid place-items-center text-white"><CheckCircle2 size={32} /></motion.span>
    <h3 className="mt-8 text-2xl sm:text-3xl font-extrabold leading-snug">{q.thanksTitle}</h3>
    <p className="mt-4 text-[var(--muted)]">{q.thanksText}</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <a data-testid="quote-whatsapp-button" href={waLink(`Hi INCO SOLUTIONS, I just submitted a site survey request:\n${summary(form)}`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5A] text-[#06301A] font-extrabold font-display text-sm px-6 py-3.5 rounded-full transition-colors">
        <MessageCircle size={18} /> {q.alsoWa}
      </a>
      <button data-testid="quote-new-request-button" onClick={onReset} className="px-6 py-3.5 rounded-full border border-[var(--line)] font-bold font-display text-sm hover:border-[#FF6A00] transition-colors">{q.newReq}</button>
    </div>
  </motion.div>
);

export const QuoteForm = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const { t } = useLang();
  const q = t.quote;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, "").slice(-10))) { toast.error(q.invalidMobile); return; }
    setStatus("sending");
    try {
     const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "a79eeb24-bef5-45e3-b828-8b12e66c25c4",
          subject: "New Solar Lead - INCO SOLUTIONS",
          from_name: "INCO SOLUTIONS Website",
          "Full Name": form.name,
          "Mobile Number": form.mobile,
          Email: form.email || "-",
          "Property Type": form.property,
          [form.sizeType === "bill" ? "Monthly Bill (₹)" : "Required Capacity (kW)"]: form.size,
          "City / Locality": form.city,
          Message: form.message || "-",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data?.success) === "false") throw new Error(data?.message || "Failed");
      setStatus("done");
      setTimeout(() => scrollToId("quote"), 50);
      toast.success(q.toastOk);
    } catch (err) {
      setStatus("idle");
      toast.error(q.toastErr);
    }
  };

  return (
    <section id="quote" data-testid="quote-section" className="py-24 sm:py-32 bg-[var(--bg2)]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow>{q.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">{q.title}</h2>
          <p className="mt-6 text-[var(--muted)] leading-relaxed">{q.intro}</p>
          <div className="mt-10 space-y-4">
            <a href={`tel:+91${CALL_NUMBER}`} data-testid="quote-call-link" className="flex items-center gap-3 font-display font-bold hover:text-[#FF6A00] transition-colors"><Phone size={18} className="text-[#FF6A00]" /> +91 87911 29016</a>
            <a href={`mailto:${EMAIL}`} data-testid="quote-email-link" className="flex items-center gap-3 font-display font-bold hover:text-[#FF6A00] transition-colors break-all"><Mail size={18} className="text-[#FF6A00] shrink-0" /> {EMAIL}</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="rounded-[2rem] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-10 lg:p-12 shadow-[0_40px_100px_-60px_rgba(6,18,36,.6)]">
            <AnimatePresence mode="popLayout" initial={false}>
              {status === "done" ? (
                <ThankYou q={q} form={form} onReset={() => { setForm(EMPTY); setStatus("idle"); }} />
              ) : (
                <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} data-testid="quote-form" className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                  <Field label={q.name}><input required data-testid="quote-name-input" value={form.name} onChange={set("name")} className={inputCls} placeholder={q.namePh} /></Field>
                  <Field label={q.mobile}><input required type="tel" inputMode="numeric" data-testid="quote-mobile-input" value={form.mobile} onChange={set("mobile")} className={inputCls} placeholder={q.mobilePh} /></Field>
                  <Field label={q.email}><input type="email" data-testid="quote-email-input" value={form.email} onChange={set("email")} className={inputCls} placeholder={q.emailPh} /></Field>
                  <Field label={q.city}><input required data-testid="quote-city-input" value={form.city} onChange={set("city")} className={inputCls} placeholder={q.cityPh} /></Field>
                  <div className="sm:col-span-2">
                    <span className="text-xs font-bold uppercase tracking-wider font-display text-[var(--muted)]">{q.property}</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {PROPERTY.map((p) => (
                        <button type="button" key={p} data-testid={`quote-property-${p.toLowerCase()}`} onClick={() => setForm((f) => ({ ...f, property: p }))} className={`px-5 py-2.5 rounded-full text-sm font-bold font-display border transition-colors ${form.property === p ? "bg-[#0A1D3A] text-white border-[#0A1D3A] dark:bg-[#FF6A00] dark:border-[#FF6A00]" : "border-[var(--line)] hover:border-[#FF6A00]"}`}>{q.propertyOptions[p]}</button>
                      ))}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider font-display text-[var(--muted)]">{q.billOrCap}</span>
                      <div className="inline-flex rounded-full border border-[var(--line)] p-0.5 text-xs font-bold">
                        {[["bill", q.billOpt], ["kw", q.kwOpt]].map(([k, l]) => (
                          <button type="button" key={k} data-testid={`quote-size-type-${k}`} onClick={() => setForm((f) => ({ ...f, sizeType: k }))} className={`px-3 py-1.5 rounded-full transition-colors ${form.sizeType === k ? "bg-[#FF6A00] text-white" : "text-[var(--muted)]"}`}>{l}</button>
                        ))}
                      </div>
                    </div>
                    <input required type="number" min="0" data-testid="quote-size-input" value={form.size} onChange={set("size")} className={inputCls} placeholder={form.sizeType === "bill" ? q.billPh : q.kwPh} />
                  </div>
                  <div className="sm:col-span-2"><Field label={q.message}><textarea rows={3} data-testid="quote-message-input" value={form.message} onChange={set("message")} className={`${inputCls} resize-none`} placeholder={q.msgPh} /></Field></div>
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[var(--muted)]">{q.privacy}</p>
                    <button type="submit" disabled={status === "sending"} data-testid="quote-submit-button" className="group flex items-center gap-2 bg-[#FF6A00] hover:bg-[#E55C00] disabled:opacity-70 text-white font-extrabold font-display tracking-wider text-sm px-8 py-4 rounded-full transition-colors">
                      {status === "sending" ? <><Loader2 size={17} className="animate-spin" /> {q.sending}</> : <>{q.send} <Send size={16} className="transition-transform group-hover:translate-x-1" /></>}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
