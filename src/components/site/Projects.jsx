import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { useLang } from "../../lib/i18n";
import siteConfig from "../../data/siteConfig";

const ProjectCard = ({ p, i, lang, sample }) => (
  <Reveal delay={i * 0.08} className={i === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
    <div data-testid={`project-card-${i}`} className={`group relative overflow-hidden rounded-3xl bg-[#0A1D3A] ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/3]"}`}>
      <motion.img whileHover={{ scale: 1.06 }} transition={{ duration: 1.2 }} src={p.image} alt={p.title?.[lang] ?? ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/90 via-[#061224]/20 to-transparent" />
      {sample && <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider font-display px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white">{sample}</span>}
      <div className="absolute bottom-0 inset-x-0 p-6 text-white">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider font-display">
          {p.type?.[lang] && <span className="text-[#FF8A3D]">{p.type[lang]}</span>}
          {p.capacity && <span className="text-white/80">• {p.capacity}</span>}
        </div>
        <h3 className="mt-2 text-xl font-bold">{p.title?.[lang]}</h3>
        {p.location?.[lang] && <div className="mt-2 flex items-center gap-1.5 text-sm text-white/80"><MapPin size={14} /> {p.location[lang]}</div>}
      </div>
    </div>
  </Reveal>
);

export const Projects = () => {
  const { lang, t } = useLang();
  const list = Array.isArray(siteConfig.projects) ? siteConfig.projects : [];
  if (!list.length) return null;
  return (
    <section id="projects" data-testid="projects-section" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal>
            <Eyebrow>{t.projects.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">{t.projects.title}</h2>
          </Reveal>
          <Reveal delay={0.1}><p className="max-w-sm text-[var(--muted)]">{t.projects.intro}</p></Reveal>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-2 gap-5">
          {list.map((p, i) => <ProjectCard key={i} p={p} i={i} lang={lang} sample={siteConfig.projectsAreSamples ? t.projects.sample : ""} />)}
        </div>
      </div>
    </section>
  );
};
