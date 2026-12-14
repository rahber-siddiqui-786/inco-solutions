import { MapPin, Navigation, Phone, Mail } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { useLang } from "../../lib/i18n";
import siteConfig from "../../data/siteConfig";

const Info = ({ icon: Icon, label, children }) => (
  <div className="flex gap-4">
    <span className="h-11 w-11 shrink-0 rounded-xl bg-[#FF6A00]/10 grid place-items-center text-[#FF6A00]"><Icon size={19} strokeWidth={1.6} /></span>
    <div>
      <div className="text-xs font-bold uppercase tracking-wider font-display text-[var(--muted)]">{label}</div>
      <div className="mt-1 font-semibold">{children}</div>
    </div>
  </div>
);

export const Contact = () => {
  const { lang, t } = useLang();
  const c = t.contact;
  return (
    <section id="contact" data-testid="contact-section" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <Reveal className="lg:col-span-5 flex flex-col">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">{c.title}</h2>
          <p className="mt-6 text-[var(--muted)] leading-relaxed">{c.intro}</p>
          <div className="mt-10 space-y-6">
            <Info icon={MapPin} label={c.addressLabel}><span data-testid="contact-address">{siteConfig.address[lang]}</span></Info>
            <Info icon={Phone} label={c.phoneLabel}>
              {siteConfig.phones.map((p, i) => (
                <span key={p.dial}>{i > 0 && " | "}<a data-testid={`contact-phone-${i + 1}`} href={`tel:${p.dial}`} className="hover:text-[#FF6A00] transition-colors">{p.display}</a></span>
              ))}
            </Info>
            <Info icon={Mail} label={c.emailLabel}><a data-testid="contact-email" href={`mailto:${siteConfig.email}`} className="hover:text-[#FF6A00] transition-colors break-all">{siteConfig.email}</a></Info>
          </div>
          <a data-testid="get-directions-button" href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" className="group mt-10 self-start flex items-center gap-2 bg-[#FF6A00] hover:bg-[#E55C00] text-white font-extrabold font-display tracking-wider text-sm px-8 py-4 rounded-full shadow-[0_12px_40px_-10px_rgba(255,106,0,.7)] transition-colors">
            <Navigation size={17} className="transition-transform group-hover:rotate-12" /> {c.directions}
          </a>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative h-[320px] sm:h-[420px] lg:h-full min-h-[320px] rounded-[2rem] overflow-hidden border border-[var(--line)] shadow-[0_40px_100px_-60px_rgba(6,18,36,.6)]">
            <iframe data-testid="contact-map" title={c.mapTitle} src={siteConfig.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
