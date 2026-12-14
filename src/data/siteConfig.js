/* =====================================================================
   INCO SOLUTIONS – SITE CONFIGURATION
   ---------------------------------------------------------------------
   Edit your business details here. You do NOT need to touch any other
   file. Text that appears in both languages uses { en: "...", hi: "..." }.
   ===================================================================== */

const siteConfig = {
  // ---------- Business basics ----------
  businessName: "INCO SOLUTIONS",
  gstin: "09DRGPR4884H1Z2",
  email: "incosolutions.info@gmail.com",

  // Phone numbers shown in the footer & contact section (display text + dial number)
  phones: [
    { display: "+91 84492 12217", dial: "+918449212217" },
    { display: "+91 87911 29016", dial: "+918791129016" },
  ],
  // Main number used for the header "call" button
  callNumber: "8791129016",
  // WhatsApp number with country code, no "+" or spaces
  whatsappNumber: "918791129016",

  // ---------- Office address & map ----------
  address: {
    en: "Incholi, Meerut, Uttar Pradesh – 250001",
    hi: "इंचोली, मेरठ, उत्तर प्रदेश – 250001",
  },
  // "Get Directions" button opens this link (paste any Google Maps share link)
  mapUrl: "https://maps.app.goo.gl/GoE1qQVZEhjL2JJNA?g_st=ac",
  // Map preview shown on the page – change the text after "q=" to move the pin
  mapEmbedUrl: "https://www.google.com/maps?q=Incholi,+Meerut,+Uttar+Pradesh+250001&z=14&output=embed",

  // ---------- Projects / Gallery ----------
  // Add, remove or edit items. For your own photos:
  //   • paste an image URL into "image", OR
  //   • put a file in /frontend/public/projects/ and write "/projects/your-photo.jpg"
  // "capacity" and "location" are optional – leave "" to hide them.
  projects: [
    {
      // PLACEHOLDER: replace with your own Meerut installation photo & details
      image: "https://images.unsplash.com/flagged/photo-1566838616631-f2618f74a6a2?auto=format&fit=crop&w=900&q=60",
      title: { en: "Residential Rooftop System", hi: "घरेलू रूफटॉप सिस्टम" },
      type: { en: "Residential", hi: "घरेलू" },
      location: { en: "Meerut", hi: "मेरठ" },
      capacity: "",
    },
    {
      // PLACEHOLDER: replace with your own commercial project photo & details
      image: "https://images.unsplash.com/photo-1792465676549-62ba4383cce2?auto=format&fit=crop&w=900&q=60",
      title: { en: "Commercial Rooftop Plant", hi: "कमर्शियल रूफटॉप प्लांट" },
      type: { en: "Commercial", hi: "कमर्शियल" },
      location: { en: "Western UP", hi: "पश्चिमी उत्तर प्रदेश" },
      capacity: "",
    },
    {
      // PLACEHOLDER: replace with your own industrial project photo & details
      image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=900&q=60",
      title: { en: "Industrial Rooftop Installation", hi: "इंडस्ट्रियल रूफटॉप इंस्टॉलेशन" },
      type: { en: "Industrial", hi: "इंडस्ट्रियल" },
      location: { en: "Meerut", hi: "मेरठ" },
      capacity: "",
    },
  ],
  // Set to false to hide the "Sample showcase" label once you add your real photos
  projectsAreSamples: true,

  // ---------- Customer testimonials ----------
  // Set showTestimonials to true once you have added REAL customer reviews below.
  showTestimonials: false,
  testimonials: [
    {
      // PLACEHOLDER – replace with a real customer review
      name: "Customer Name",
      location: { en: "Meerut", hi: "मेरठ" },
      quote: { en: "Write your customer's review here.", hi: "यहाँ अपने ग्राहक की समीक्षा लिखें।" },
    },
    {
      // PLACEHOLDER – replace with a real customer review
      name: "Customer Name",
      location: { en: "Mawana", hi: "मवाना" },
      quote: { en: "Write your customer's review here.", hi: "यहाँ अपने ग्राहक की समीक्षा लिखें।" },
    },
  ],
};

export default siteConfig;
