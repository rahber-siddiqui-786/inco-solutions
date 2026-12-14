import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { setLenis } from "./lib/site";
import { Header } from "./components/site/Header";
import { Hero } from "./components/site/Hero";
import { Marquee } from "./components/site/Marquee";
import { About } from "./components/site/About";
import { Services } from "./components/site/Services";
import { Calculator } from "./components/site/Calculator";
import { WhyUs } from "./components/site/WhyUs";
import { QuoteForm } from "./components/site/QuoteForm";
import { Footer } from "./components/site/Footer";
import { WhatsAppFab } from "./components/site/WhatsAppFab";
import { Projects } from "./components/site/Projects";
import { Testimonials } from "./components/site/Testimonials";
import { Contact } from "./components/site/Contact";
import { LangProvider } from "./lib/i18n";

const useTheme = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("inco-theme", dark ? "dark" : "light"); } catch (e) { /* ignore */ }
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
};

const useLenis = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    setLenis(lenis);
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); setLenis(null); };
  }, []);
};

function App() {
  const [dark, toggle] = useTheme();
  useLenis();
  return (
    <LangProvider>
    <div className="min-h-screen overflow-x-clip">
      <Header dark={dark} onToggle={toggle} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Calculator />
        <WhyUs />
        <Projects />
        <Testimonials />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      <Toaster position="top-center" richColors />
    </div>
    </LangProvider>
  );
}

export default App;
