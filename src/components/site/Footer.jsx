import { Phone, Mail, MapPin, FileText } from "lucide-react";
import { FOOTER_NAV, EMAIL, GSTIN, scrollToId } from "../../lib/site";
import { useLang } from "../../lib/i18n";
import siteConfig from "../../data/siteConfig";

const Row = ({ icon: Icon, children }) => (
  <div className="flex gap-3 items-start text-white/80"><Icon size={17} className="text-[#FF6A00] mt-0.5 shrink-0" strokeWidth={1.6} /><div>{children}</div></div>
);

export const Footer = () => {
  const { lang, t } = useLang();
  const f = t.footer;
  return (
  <footer data-testid="site-footer" className="relative bg-[#0A1D3A] text-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-20 pb-10">
      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <img src="/logo-white.webp" alt="INCO SOLUTIONS – Powering Tomorrow" className="h-20 w-auto" loading="lazy" width="136" height="80" />
          <p className="mt-6 text-white/75 max-w-sm leading-relaxed">{f.about}</p>
        </div>
        <div className="md:col-span-3">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-white/60 font-display">{f.explore}</div>
          <ul className="mt-5 space-y-3">
            {FOOTER_NAV.map((id) => (
              <li key={id}><button data-testid={`footer-nav-${id}`} onClick={() => scrollToId(id)} className="text-white/85 hover:text-[#FF6A00] transition-colors font-semibold">{t.nav[id]}</button></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4 space-y-4 text-sm">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-white/60 font-display">{f.contact}</div>
          <Row icon={Phone}>
            {siteConfig.phones.map((p, i) => (
              <span key={p.dial}>{i > 0 && " | "}<a data-testid={`footer-phone-${i + 1}`} href={`tel:${p.dial}`} className="hover:text-[#FF6A00] transition-colors">{p.display}</a></span>
            ))}
          </Row>
          <Row icon={Mail}><a data-testid="footer-email" href={`mailto:${EMAIL}`} className="hover:text-[#FF6A00] transition-colors break-all">{EMAIL}</a></Row>
          <Row icon={MapPin}><a data-testid="footer-address" href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6A00] transition-colors">{siteConfig.address[lang]}</a></Row>
          <Row icon={FileText}><span data-testid="footer-gstin">GSTIN {GSTIN}</span></Row>
        </div>
      </div>
      <div className="mt-16 select-none font-display font-black uppercase tracking-tighter leading-none text-[18vw] lg:text-[13rem] text-white/[0.04]" aria-hidden="true">Inco</div>
      <div className="mt-4 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs sm:text-sm text-white/70">
        <span data-testid="footer-copyright">{f.rights}</span>
        <span className="font-display font-semibold">{f.motto1} <span className="text-[#FF6A00]">{f.motto2}</span></span>
      </div>
    </div>
  </footer>
  );
};
