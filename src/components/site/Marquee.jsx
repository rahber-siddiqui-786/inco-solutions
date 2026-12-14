import { useLang } from "../../lib/i18n";

const Row = ({ words }) => (
  <div className="flex items-center shrink-0">
    {words.map((w) => (
      <span key={w} className="flex items-center">
        <span className="px-8 font-display font-extrabold uppercase text-2xl sm:text-4xl tracking-tight whitespace-nowrap">{w}</span>
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#FF6A00]" fill="currentColor"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" /></svg>
      </span>
    ))}
  </div>
);

export const Marquee = () => {
  const { t } = useLang();
  return (
  <div data-testid="editorial-marquee" className="marquee-wrap overflow-hidden py-8 sm:py-10 mt-20 sm:mt-24 border-y border-[var(--line)]" aria-hidden="true">
    <div className="marquee-track flex">
      <Row words={t.marquee} />
      <Row words={t.marquee} />
    </div>
  </div>
  );
};
