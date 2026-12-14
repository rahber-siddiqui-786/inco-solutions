import { Quote } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { useLang } from "../../lib/i18n";
import siteConfig from "../../data/siteConfig";

export const Testimonials = () => {
  const { lang, t } = useLang();
  const list = Array.isArray(siteConfig.testimonials) ? siteConfig.testimonials : [];
  if (!siteConfig.showTestimonials || !list.length) return null;
  return (
    <section id="testimonials" data-testid="testimonials-section" className="py-24 sm:py-32 bg-[var(--bg2)]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <Eyebrow>{t.testimonials.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">{t.testimonials.title}</h2>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure data-testid={`testimonial-${i}`} className="h-full rounded-3xl bg-[var(--card)] border border-[var(--line)] p-8">
                <Quote size={32} className="text-[#FF6A00]" strokeWidth={1.4} />
                <blockquote className="mt-5 text-base leading-relaxed">{r.quote?.[lang]}</blockquote>
                <figcaption className="mt-6 font-display font-bold">{r.name}<span className="block text-sm font-normal text-[var(--muted)]">{r.location?.[lang]}</span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
