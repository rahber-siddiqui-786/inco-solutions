import siteConfig from "../data/siteConfig";

export const WA_NUMBER = siteConfig.whatsappNumber;
export const CALL_NUMBER = siteConfig.callNumber;
export const EMAIL = siteConfig.email;
export const GSTIN = siteConfig.gstin;

export const waLink = (text) => `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const inr = (n) => `₹${Math.round(n || 0).toLocaleString("en-IN")}`;

let lenisRef = null;
export const setLenis = (l) => { lenisRef = l; };
export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisRef) lenisRef.scrollTo(el, { offset: -72, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const IMG = {
  hero: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1600&q=60",
  residential: "https://images.unsplash.com/flagged/photo-1566838616631-f2618f74a6a2?auto=format&fit=crop&w=900&q=60",
  commercial: "https://images.unsplash.com/photo-1792465676549-62ba4383cce2?auto=format&fit=crop&w=900&q=60",
  engineer: "https://images.unsplash.com/photo-1668097613572-40b7c11c8727?auto=format&fit=crop&w=900&q=60",
};

export const NAV = ["home", "about", "services", "calculator", "quote"];
export const FOOTER_NAV = ["home", "about", "services", "calculator", "projects", "quote", "contact"];
