// ============================================================
//  Site content. Edit this file only; app.js builds the page.
//  Anything wrapped in [[ ]] is a PLACEHOLDER waiting for real info.
// ============================================================
window.SITE = {
  name: "Anas Muhammed",
  role: "Digital Marketing Expert · Founder, Flinnex Growth",
  tagline: "I plan, build and grow businesses online.",

  // Film timing (seconds in film.mp4). Each section is visible between in/out.
  // Clip windows in the joined film: 1 turn 0-6.04 | 2 close-up 5.79-10.83 |
  // 3 armchair 10.58-17.63 | 4 pull-back 17.38-22.42 | 5 desk 22.17-30.21 |
  // 6 hands clasped 29.96-36.0 | 7 wave 35.75-40.79
  film: { desktop: "film.mp4", mobile: "film_mobile.mp4", duration: 40.79 },

  // Where he is in the frame (0 = left edge, 1 = right) over time. On portrait
  // screens the cropped video pans to keep him centred.
  focus: [[0, .5], [10, .46], [17.4, .5], [19, .2], [22.5, .18], [25, .62], [27.5, .78],
          [30.5, .76], [32, .62], [33.5, .52], [35.5, .43], [41, .42]],

  sections: [
    {
      id: "intro", in: 1.2, out: 5.4, side: "right",
      kicker: "Hello, I'm",
      title: "Anas Muhammed",
      body: "Digital Marketing Expert · Founder, Flinnex Growth · Kerala, India",
    },
    {
      id: "about", in: 6.6, out: 10.4, side: "left",
      kicker: "About",
      title: "Helping people and businesses grow online.",
      body: "I'm a digital marketer and trainer from Kerala, and the founder of Flinnex Growth, a digital marketing and growth agency. I work across AI, websites, social media, SEO and ads, and I share what I learn in Malayalam as @anas_trainer.",
    },
    {
      id: "highlight", in: 12.4, out: 17.2, side: "left",
      kicker: "Highlight",
      title: "A working marketer, not an academy.",
      body: "I build the websites, reels and campaigns myself, and show how it's done.",
      stats: [
        { value: "3+", label: "Years" },
        { value: "105+", label: "Projects" },
        { value: "65+", label: "Clients" },
      ],
    },
    {
      id: "work", in: 24.6, out: 29.6, side: "left",
      kicker: "Work",
      title: "Selected projects",
      items: [
        { name: "Nelbo Natural Products", note: "Brand reveal reel and social media posters" },
        { name: "Sumathi Amma's Chips & Pickles", note: "Website design and build" },
        { name: "VMAQ Group", note: "Uniform and fabric manufacturing brand" },
        { name: "ASALI", note: "Scrap recycling team" },
        { name: "Flinnex Growth CRM", note: "Custom CRM with an AI sales agent on WhatsApp and voice" },
      ],
    },
    {
      id: "services", in: 31.4, out: 35.6, side: "left",
      kicker: "Services",
      title: "How I can help",
      items: [
        { name: "Websites & E-commerce", note: "AI-assisted design, business sites and online stores" },
        { name: "Social Media & Content", note: "Posters, reels and AI video" },
        { name: "Ads & SEO", note: "Meta and Google Ads, local SEO" },
        { name: "Personal Branding", note: "For founders and influencers" },
      ],
      skills: ["Web Design", "Graphic Design", "SEO", "SEM", "SMM", "AI Video & Image", "Meta Ads"],
    },
    {
      id: "contact", in: 37.4, out: 99, side: "right",
      kicker: "Contact",
      title: "Let's work together",
      body: "Have a business to grow? Let's talk.",
      links: [
        { label: "WhatsApp", url: "https://wa.me/917560824359" },
        { label: "Instagram", url: "https://instagram.com/anas_trainer" },
      ],
    },
  ],
};
