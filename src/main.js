import "./styles.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { initSoundSystem } from "./sound.js";

gsap.registerPlugin(ScrollTrigger);
if (typeof ScrollTrigger.config === "function") {
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
  });
}
window.ScrollTrigger = ScrollTrigger;

document.body.classList.remove("nav-open", "route-transitioning");
initSoundSystem();

const projects = [
  {
    slug: "rhinoxlabs",
    title: "RhinoxLabs",
    service: "Digital Design & Brand Studio",
    tagline: "Full stack platform for a digital design studio.",
    role: "Full Stack & Interactive Motion",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://rhinox-smoky.vercel.app/",
    artClass: "project-art--four",
    background: "#E3C4BC",
    accent: "#FF4F22",
    image: "/work%20images/RhinoxLabs_Combined_Mockup.png",
    video: "/work%20videos/RhinoxLabs_For_Website.mp4",
    overview:
      "RhinoxLabs is a website for a digital design studio that helps brands build a sharper online presence. I designed and built the entire experience from the ground up, pairing bold headlines and subtle interactive visuals with a showcase gallery, smooth scrolling, and clear service and case study pages.",
  },
  {
    slug: "bakeri",
    title: "Bakeri",
    service: "Artisan Bakery & Ordering Experience",
    tagline: "Online storefront crafted for an artisan bakery.",
    role: "Frontend & Interactive UI Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://bakeri-gamma.vercel.app/",
    artClass: "project-art--four",
    background: "#F5EFE6",
    accent: "#F472B6",
    image: "/work%20images/Bakeri_Combined_Mockup.png",
    video: "/work%20videos/Bakeri_For_Website.mp4",
    overview:
      "Bakeri is an online storefront for an artisan bakery serving fresh pastries, sweet treats, and craft drinks made daily. I designed the playful visual layout with expressive typography, floating pastry details, and moving ribbons, and built a fast, easy-to-follow ordering journey across both phones and desktops.",
  },
  {
    slug: "casa",
    title: "Casa",
    service: "Swiss Bespoke Travel House",
    tagline: "Full stack platform for a Swiss travel house.",
    role: "Full Stack & Interactive Motion",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://casa-ten-xi.vercel.app/",
    artClass: "project-art--one",
    background: "#EDF5FC",
    accent: "#2176FF",
    image: "/work%20images/Casa_Combined_Mockup.png",
    video: "/work%20videos/Casa_For_Website.mp4",
    overview:
      "Casa is a website for a private Swiss travel house in Zürich and Zermatt that curates tailor-made journeys across Europe, Asia, Oceania, and the Americas. I designed and built the site to match their calm, unhurried pace, combining clean editorial layouts, stacked destination cards, gentle scroll motion, and simple trip-planning flows.",
  },
  {
    slug: "verdant",
    title: "Verdant",
    service: "Fine Dining & European Cuisine",
    tagline: "Warm dining website for a seasonal restaurant.",
    role: "Frontend & UI/UX Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://verdant-restaurant-eight.vercel.app/",
    artClass: "project-art--three",
    background: "#F3E8D8",
    accent: "#777850",
    image: "/work%20images/Verdant_Combined_Mockup.png",
    video: "/work%20videos/Verdant_For_Website.mp4",
    overview:
      "Verdant is a website for a fine dining restaurant celebrating seasonal European cuisine and warm hospitality. I designed the inviting visual style, pairing soft earth tones and refined typography with seasonal menu exploration and an effortless table reservation experience.",
  },
  {
    slug: "querencia",
    title: "Querencia",
    service: "Modern Mediterranean Dining",
    tagline: "Bilingual Mediterranean dining and booking site.",
    role: "Frontend & UI/UX Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://querencia-dining.vercel.app/",
    artClass: "project-art--three",
    background: "#293A24",
    accent: "#293A24",
    image: "/work%20images/Querencia_Combined_Mockup.png",
    video: "/work%20videos/Querencia_For_Website.mp4",
    overview:
      "Querencia is a restaurant website for a modern Mediterranean dining spot in the heart of Barcelona. I designed and built the warm olive-toned visual experience, complete with curated dish photography framing, English and Spanish language switching, and a straightforward table booking flow.",
  },
  {
    slug: "onyx-studio",
    title: "Onyx Architecture",
    service: "Architecture & Interiors Studio",
    tagline: "Editorial portfolio for an architecture studio.",
    role: "Frontend & Interactive Motion",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://onyx-studio-alpha.vercel.app/",
    artClass: "project-art--five",
    background: "#E2E4E6",
    accent: "#1C1D20",
    image: "/work%20images/Onyx_Combined_Mockup.png",
    video: "/work%20videos/Onyx_For_Website.mp4",
    overview:
      "Onyx Architecture is a portfolio website for an architecture and interiors studio presenting residential and spatial projects from early sketches to finished spaces. I designed and built the clean editorial layout with crisp typography, full-bleed project photography, and smooth scrolling interactions across desktop and mobile.",
  },
  {
    slug: "soraya",
    title: "Soraya",
    service: "Private Luxury Villa Retreat",
    tagline: "Luxury villa retreat website in Uluwatu, Bali.",
    role: "Frontend & UI/UX Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://soraya-tawny.vercel.app/",
    artClass: "project-art--three",
    background: "#F4F2EE",
    accent: "#6B5F52",
    image: "/work%20images/Soraya_Combined_Mockup.png",
    video: "/work%20videos/Soraya_For_Website.mp4",
    overview:
      "Soraya is a showcase and booking website for a private luxury villa retreat in Uluwatu, Bali. I designed and built the split-screen layout with serene poolside imagery, clean geometric lettering, guest reviews, villa exploration sections, and a direct booking experience.",
  },
  {
    slug: "axon",
    title: "Axon",
    service: "Performance Marketing & Attribution Studio",
    tagline: "Performance marketing agency showcase website.",
    role: "Frontend & Interactive Motion",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://axon-henna-three.vercel.app/",
    artClass: "project-art--three",
    background: "#F3F0EA",
    accent: "#00CC99",
    image: "/work%20images/Axon_Combined_Mockup.png",
    video: "/work%20videos/Axon_For_Website.mp4",
    overview:
      "Axon is a website for a global marketing studio helping growing brands measure campaign performance and expand across markets. I designed and built the interactive experience, pairing tactile warm surfaces and live visual growth charts with case studies, a step-by-step process walkthrough, and leadership pages.",
  },
  {
    slug: "architrave",
    title: "Architrave",
    service: "Luxury Architectural Firm",
    tagline: "Luxury architecture portal for browsing residences.",
    role: "Frontend & Interactive UI Design",
    credits: "Code and design: Sagar Luitel",
    year: "2026",
    liveUrl: "https://architrave.vercel.app/",
    artClass: "project-art--five",
    background: "#DED5C8",
    accent: "#2B2D42",
    image: "/work%20images/Architrave_Combined_Mockup.png",
    video: "/work%20videos/Architrave_For_Website.mp4",
    overview:
      "Architrave is an architecture and property portal created for browsing luxury residential listings with clarity and ease. I designed the minimalist visual system and built both the fast browsing interface and the reservation backend so visitors can explore properties and submit inquiries smoothly.",
  },
  {
    slug: "3d-museum-concept",
    title: "3D Art Gallery",
    service: "Virtual Physics Museum (In Dev)",
    tagline: "Full stack 3D virtual museum and gallery space.",
    role: "Full Stack 3D & Spatial Audio",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://myartmuseum.vercel.app/",
    artClass: "project-art--two",
    background: "#DED5C8",
    accent: "#2B2D42",
    image: "/work%20images/3D_Art_Gallery_Combined_Mockup.png",
    video: "/work%20videos/3D_Art_Gallery_For_Website.mp4",
    overview:
      "3D Art Gallery is an interactive virtual museum where visitors can walk through exhibition rooms right in their browser. I built the 3D gallery space with realistic physics reactions and spatial sound that changes with your position and distance, turning online art exploration into a hands-on experience.",
  },
  {
    slug: "cityscape",
    title: "CityScape",
    service: "Apartment Rentals",
    tagline: "New York City curated apartment rental platform.",
    role: "Frontend Engineering & UI Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://cityscapeny.vercel.app/",
    artClass: "project-art--three",
    background: "#DED5C8",
    accent: "#564ADE",
    image: "/work%20images/Cityscape_Combined_Mockup.png",
    video: "/work%20videos/Cityscape_For_Website.mp4",
    overview:
      "CityScape is an apartment rental website built for finding and booking furnished stays with curated interiors across New York City. I designed the clean browsing experience and built interactive neighborhood exploration, quick listing filters, and a smooth checkout flow from search to reservation.",
  },
  {
    slug: "estate",
    title: "Estate",
    service: "Property Investment Platform",
    tagline: "Luxury real estate investment web platform.",
    role: "Frontend & UI/UX Design",
    credits: "Code and design: Sagar Luitel",
    year: "2026",
    liveUrl: "https://estateinv.vercel.app/",
    artClass: "project-art--one",
    background: "#DCE8F5",
    accent: "#0284C7",
    image: "/work%20images/Estate_Combined_Mockup.png",
    video: "/work%20videos/Estate_For_Website.mp4",
    overview:
      "Estate is an online platform for a property investment company showcasing high-growth real estate developments and opportunities. I designed and built the interactive experience featuring return calculators, live occupancy metrics, investor portfolios, and smooth scroll storytelling on every screen.",
  },
  {
    slug: "viatour",
    title: "Viatour",
    service: "Travel Booking Platform",
    tagline: "Global tour discovery and travel booking website.",
    role: "Frontend Engineering & Booking UI",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://via-tour.vercel.app/",
    artClass: "project-art--one",
    background: "#C9D5F5",
    accent: "#0F7BFF",
    image: "/work%20images/Viatour_Combined_Mockup.png",
    video: "/work%20videos/Viatour_For_Website.mp4",
    overview:
      "Viatour is a complete travel booking platform where visitors can search, compare, and reserve curated tour packages worldwide. I designed the clean booking journey and built both the search-and-filter frontend and the backend reservation, payment, and admin tracking system.",
  },
  {
    slug: "fusion-cocktails",
    title: "Fusion Cocktails",
    service: "Cocktail Bar & Lounge",
    tagline: "Cocktail bar lounge website and booking flow.",
    role: "Frontend & UI/UX Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://fusioncocktails.vercel.app/",
    artClass: "project-art--three",
    background: "#A7D7D2",
    accent: "#5CB8B2",
    image: "/work%20images/Fusion_Cocktails_Combined_Mockup.png",
    video: "/work%20videos/Fusion_Cocktails_For_Website.mp4",
    overview:
      "Fusion Cocktails is a website for a modern cocktail bar and lounge highlighting signature drinks, small plates, happy hours, and live nights. I designed and built the split-screen showcase with bold lettering, interactive drink previews, and an easy online table booking flow.",
  },
];


const getRouteProject = () => {
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
  if (!match) return null;
  return projects.find((project) => project.slug === match[1]) || null;
};

const getNextProject = (project) => {
  const index = projects.findIndex((item) => item.slug === project.slug);
  return projects[(index + 1) % projects.length];
};

const setMetaContent = (selector, value) => {
  const node = document.querySelector(selector);
  if (node) node.setAttribute("content", value);
};

let chromeThemeTimer = null;

const setThemeColor = (color) => {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && meta.getAttribute("content") !== color) {
    meta.setAttribute("content", color);
  }
};

const clearRouteChromeClasses = () => {
  clearTimeout(chromeThemeTimer);
  chromeThemeTimer = null;
  document.documentElement.classList.remove("transition-chrome-dark", "transition-chrome-light", "nav-chrome-dark");
};

const syncRouteSurfaceChrome = (isContact = document.body.classList.contains("contact-route")) => {
  document.documentElement.classList.toggle("contact-route", isContact);
  document.body.classList.toggle("contact-route", isContact);
  if (document.documentElement.classList.contains("transition-chrome-dark")) {
    setThemeColor("#141517");
  } else if (document.documentElement.classList.contains("transition-chrome-light")) {
    setThemeColor("#ffffff");
  } else if (document.documentElement.classList.contains("nav-chrome-dark")) {
    setThemeColor("#141517");
  } else {
    setThemeColor(isContact ? "#141517" : "#ffffff");
  }
};

const getPathLabel = (path = window.location.pathname) => {
  const normalizedPath = path.replace(/\/$/, "") || "/";
  if (normalizedPath === "/") return "Home";
  if (normalizedPath === "/work") return "Work";
  if (normalizedPath === "/about") return "About";
  if (normalizedPath === "/contact") return "Contact";

  const project = projects.find((item) => normalizedPath === `/work/${item.slug}`);
  return project?.title || "Sagar Luitel";
};

const renderPreloaderWords = () => {
  const wordsWrap = document.querySelector(".preloader__words");
  if (!wordsWrap) return;

  const greetings = ["Hello", "Hallo", "Bonjour", "こんにちは", "Hei", "Hola", "你好", "مرحبا", "नमस्ते"];

  wordsWrap.innerHTML = greetings
    .map((greeting) => `<h2>${greeting}<span></span></h2>`)
    .join("");
};

const renderChrome = (active = "home", cursorText = "View") => `
  <div class="cursor-disc" aria-hidden="true"></div>
  <div class="cursor-label" aria-hidden="true"><p>${cursorText}</p></div>

  <button class="hamburger magnetic" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="main-drawer">
    <span class="btn-fill"></span>
    <span class="hamburger__bars"></span>
  </button>

  <div class="drawer-layer">
    <div class="nav-backdrop" aria-hidden="true"></div>
    <nav id="main-drawer" class="drawer theme-dark" aria-label="Main" inert>
      <div class="drawer__curve" aria-hidden="true"><span></span></div>
      <div class="drawer__inner" data-lenis-prevent>
        <div class="drawer__primary">
          <h5>Navigation</h5>
          <div class="stripe"></div>
          <ul>
            <li><a class="drawer-link magnetic ${active === "home" ? "is-active" : ""}" href="/">Home</a></li>
            <li><a class="drawer-link magnetic ${active === "work" ? "is-active" : ""}" href="/work">Work</a></li>
            <li><a class="drawer-link magnetic ${active === "about" ? "is-active" : ""}" href="/about">About</a></li>
            <li><a class="drawer-link magnetic ${active === "contact" ? "is-active" : ""}" href="/contact">Contact</a></li>
          </ul>
        </div>
        <div class="drawer__socials socials">
          <h5>Socials</h5>
          <div class="stripe"></div>
          <ul>
            <li><a class="magnetic" href="https://github.com/sagarluiteldev" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a class="magnetic" href="https://www.linkedin.com/in/sagar-luitel-4a510730a" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>
    </nav>
  </div>
`;

const renderTopNav = (active = "home", tone = "dark") => `
  <nav class="top-nav ${tone === "light" ? "top-nav--light" : ""}" aria-label="Primary">
    <a class="credit magnetic" href="/">
      <span class="credit__mark">©</span>
      <span class="credit__mask">
        <span class="credit__code">Code by</span>
        <span class="credit__name">Sagar <span>Luitel</span></span>
      </span>
    </a>
    <ul class="top-nav__links">
      <li><a class="nav-link magnetic ${active === "work" ? "is-active" : ""}" href="/work">Work</a></li>
      <li><a class="nav-link magnetic ${active === "about" ? "is-active" : ""}" href="/about">About</a></li>
      <li><a class="nav-link magnetic ${active === "contact" ? "is-active" : ""}" href="/contact">Contact</a></li>
      <li><button class="nav-link nav-link--menu magnetic" type="button" aria-expanded="false" aria-controls="main-drawer">Menu</button></li>
    </ul>
  </nav>
`;

const renderArt = (project, extraClass = "") => {
  if (project.image) {
    return `
      <div class="project-art ${extraClass}" style="--project-accent: ${project.accent}; padding: 0; background: none; isolation: isolate;">
        <img src="${project.image}" alt="${project.title}" width="2400" height="2400" loading="lazy" decoding="async" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 2; border-radius: inherit;" />
      </div>
    `;
  }
  return `
    <div class="project-art ${project.artClass} ${extraClass}" style="--project-accent: ${project.accent}">
      <span></span><span></span><span></span>
    </div>
  `;
};

const renderCasePage = (project) => {
  const nextProject = getNextProject(project);

  document.body.classList.add("case-route");
  syncRouteSurfaceChrome(false);
  document.title = `${project.title} — Sagar Luitel | UI/UX Designer & Front End Developer Norway`;
  setMetaContent('meta[name="description"]', `${project.title} — ${project.service}. ${project.overview}`);
  setMetaContent('meta[property="og:title"]', `${project.title} — Sagar Luitel | UI/UX Designer & Front End Developer Norway`);
  setMetaContent('meta[property="og:description"]', project.overview);

  document.querySelector("main")?.remove();
  document.body.insertAdjacentHTML(
    "beforeend",
    `<main id="work-single" class="case-page" data-barba="container" data-barba-namespace="work-single">
      ${renderChrome("work", "Next case")}

      <div class="site-wrap" data-scroll-container>
        <section class="case-top section" data-scroll-section>
          ${renderTopNav("work", "light")}
          <header class="case-header">
            <div class="container container--medium">
              <h1>${project.title}</h1>
              <p class="case-subtitle">${project.tagline}</p>
            </div>
          </header>

          <section class="case-intro-image">
            <div class="container container--medium">
              <div class="case-intro-image__wrap">
                ${
                  project.liveUrl
                    ? `<a class="round-button round-button--blue magnetic case-live-button" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">
                  <span class="btn-fill"></span>
                  <span>Live site <i class="mini-arrow"></i></span>
                </a>`
                    : ""
                }
                <div class="case-hero-card">
                  <video
                    class="case-hero-video"
                    src="${project.video}"
                    autoplay
                    loop
                    muted
                    playsinline
                    preload="auto"
                    width="2560"
                    height="1600"
                    disablepictureinpicture
                    aria-label="${project.title} website showcase video"
                  ></video>
                </div>
              </div>
            </div>
          </section>
        </section>

        <section class="case-details-section section" style="background: var(--color-light);" data-scroll-section>
          <div class="container container--medium">
            <div class="case-overview">
              <div class="case-overview__label fade-up">
                <h5>About the work</h5>
                <span class="stripe reveal-stripe"></span>
              </div>
              <div class="case-overview__body">
                <p class="case-paragraph">${project.overview}</p>
              </div>
            </div>
          </div>
        </section>

        <div class="case-footer-curve" style="--case-bg: var(--color-light);" data-scroll-section><span></span></div>
        <footer class="case-footer theme-dark" data-scroll-section>
          <section class="section footer">
            <div class="container container--medium">
              <a class="next-case-card" href="/work/${nextProject.slug}/">
                <div class="next-case-text">
                  <p>Next case</p>
                  <h2>${nextProject.title}</h2>
                </div>
                <div class="next-case-thumb">
                  ${renderArt(nextProject, "next-case-art")}
                </div>
              </a>
              <span class="stripe"></span>
              <div class="next-case-bottom-wrapper">
                <a class="button magnetic all-work-button" href="/work">
                  <span class="btn-fill"></span>
                  <span>All work <small>${projects.length}</small></span>
                </a>
              </div>
            </div>
            <div class="container footer__bottom">
              <div>
                <div>
                  <h5>Version</h5>
                  <p>2026 © Edition</p>
                </div>
                <div>
                  <h5>Local time</h5>
                  <p id="local-time">--:-- CET</p>
                </div>
              </div>
              <div class="socials">
                <h5>Socials</h5>
                <ul>
                  <li><a class="magnetic" href="https://github.com/sagarluiteldev" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                  <li><a class="magnetic" href="https://www.linkedin.com/in/sagar-luitel-4a510730a" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                </ul>
                <span class="stripe"></span>
              </div>
            </div>
          </section>
        </footer>
      </div>
    </main>`,
  );
};

const FULLSTACK_SLUGS = [
  "rhinoxlabs",
  "casa",
  "3d-museum-concept",
];

const getProjectTags = (project) => {
  if (FULLSTACK_SLUGS.includes(project.slug)) {
    return "fullstack";
  }
  return "frontend";
};

const renderFloatingPreview = () => `
  <div class="floating-preview" aria-hidden="true">
    <div class="floating-preview__bounce">
      <div class="floating-preview__track" style="height: ${projects.length * 100}%;">
        ${projects.map((project) => `<div class="floating-preview__item" style="height: ${100 / projects.length}%;">${renderArt(project)}</div>`).join("")}
      </div>
    </div>
  </div>
`;

const renderStandardFooter = () => `
  <div class="footer-curve" data-scroll-section><span></span></div>
  <footer class="footer section theme-dark" id="contact" data-scroll-section>
    <div class="container container--medium">
      <div class="footer__headline">
        <div class="arrow-mark" aria-hidden="true"></div>
        <h2><span><i></i>Let's work</span><span>together</span></h2>
      </div>
      <div class="footer__cta">
        <span class="stripe"></span>
        <a class="round-button round-button--blue magnetic" href="/contact">
          <span class="btn-fill"></span>
          <span>Get in touch</span>
        </a>
      </div>
      <div class="footer__buttons">
        <a class="button magnetic" href="mailto:sagarrluitel@gmail.com">
          <span class="btn-fill"></span>
          <span>sagarrluitel@gmail.com</span>
        </a>
        <a class="button button--whatsapp magnetic" href="https://wa.me/4745525909" target="_blank" rel="noopener noreferrer" aria-label="Contact via WhatsApp">
          <span class="btn-fill"></span>
          <span class="whatsapp-core">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
            </svg>
          </span>
        </a>
      </div>
    </div>
    <div class="container footer__bottom">
      <div>
        <div>
          <h5>Version</h5>
          <p>2026 © Edition</p>
        </div>
        <div>
          <h5>Local time</h5>
          <p id="local-time">--:-- CET</p>
        </div>
      </div>
      <div class="socials">
        <h5>Socials</h5>
        <ul>
          <li><a class="magnetic" href="https://github.com/sagarluiteldev" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a class="magnetic" href="https://www.linkedin.com/in/sagar-luitel-4a510730a" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        </ul>
        <span class="stripe"></span>
      </div>
    </div>
  </footer>
`;

const renderWorkPage = () => {
  document.body.classList.add("work-route");
  syncRouteSurfaceChrome(false);
  document.title = "Work — Sagar Luitel | UI/UX Designer & Front End Developer Norway";
  setMetaContent('meta[name="description"]', "Portfolio of Sagar Luitel — UI/UX designer and front end developer in Molde, Norway. Projects spanning from logo design and interactive front-end builds to full-stack web applications.");

  const rows = projects
    .map(
      (project, index) => `
        <li class="work-row work-page-row visible" data-preview="${index}" data-tags="${getProjectTags(project)}">
          <span class="stripe reveal-stripe"></span>
          <a href="/work/${project.slug}/">
            <div class="work-page-row__img">${renderArt(project)}</div>
            <div class="work-page-row__title"><h4><span>${project.title}</span></h4></div>
            <div><p>${project.role}</p></div>
            <div><p>${project.year}</p></div>
          </a>
        </li>`,
    )
    .join("");

  const tiles = projects
    .map(
      (project, index) => `
        <li class="work-page-tile visible" data-preview="${index}" data-tags="${getProjectTags(project)}">
          <a href="/work/${project.slug}/">
            ${renderArt(project)}
            <h3>${project.title}</h3>
            <span class="stripe"></span>
            <p>${project.role}</p>
            <p>${project.year}</p>
          </a>
        </li>`,
    )
    .join("");

  const fullstackCount = projects.filter((p) => FULLSTACK_SLUGS.includes(p.slug)).length;
  const frontendCount = projects.filter((p) => !FULLSTACK_SLUGS.includes(p.slug)).length;

  document.querySelector("main")?.remove();
  document.body.insertAdjacentHTML(
    "beforeend",
    `<main id="work" class="route-page work-page show-tiles" data-barba="container" data-barba-namespace="work">
      ${renderFloatingPreview()}
      ${renderChrome("work", "View")}
      <div class="site-wrap" data-scroll-container>
        <header class="route-header work-page__header" data-scroll-section>
          ${renderTopNav("work", "light")}
          <div class="container container--medium">
            <h1><span>Creating next level</span><span>digital products</span></h1>
          </div>
        </header>

        <section class="work-filters" data-scroll-section>
          <div class="container">
            <div class="filter-row">
              <div class="toggle-row" aria-label="Project filters">
                <button class="button magnetic work-filter is-active" type="button" data-filter="all"><span class="btn-fill"></span><span>All</span></button>
                <button class="button magnetic work-filter" type="button" data-filter="frontend"><span class="btn-fill"></span><span>Frontend Development <small>${frontendCount}</small></span></button>
                <button class="button magnetic work-filter" type="button" data-filter="fullstack"><span class="btn-fill"></span><span>Full Stack Development <small>${fullstackCount}</small></span></button>
              </div>
              <div class="grid-row" aria-label="Layout view">
                <button class="button button--icon button--grid magnetic work-view is-active" type="button" data-view="tiles" aria-label="Grid view"><span class="btn-fill"></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 10.5C4.61438 10.5 3.67157 10.5 3.08579 9.91421C2.5 9.32843 2.5 8.38562 2.5 6.5C2.5 4.61438 2.5 3.67157 3.08579 3.08579C3.67157 2.5 4.61438 2.5 6.5 2.5C8.38562 2.5 9.32843 2.5 9.91421 3.08579C10.5 3.67157 10.5 4.61438 10.5 6.5C10.5 8.38562 10.5 9.32843 9.91421 9.91421C9.32843 10.5 8.38562 10.5 6.5 10.5Z" /><path d="M17.5 21.5C15.6144 21.5 14.6716 21.5 14.0858 20.9142C13.5 20.3284 13.5 19.3856 13.5 17.5C13.5 15.6144 13.5 14.6716 14.0858 14.0858C14.6716 13.5 15.6144 13.5 17.5 13.5C19.3856 13.5 20.3284 13.5 20.9142 14.0858C21.5 14.6716 21.5 15.6144 21.5 17.5C21.5 19.3856 21.5 20.3284 20.9142 20.9142C20.3284 21.5 19.3856 21.5 17.5 21.5Z" /><path d="M6.5 21.5C4.61438 21.5 3.67157 21.5 3.08579 20.9142C2.5 20.3284 2.5 19.3856 2.5 17.5C2.5 15.6144 2.5 14.6716 3.08579 14.0858C3.67157 13.5 4.61438 13.5 6.5 13.5C8.38562 13.5 9.32843 13.5 9.91421 14.0858C10.5 14.6716 10.5 15.6144 10.5 17.5C10.5 19.3856 10.5 20.3284 9.91421 20.9142C9.32843 21.5 8.38562 21.5 6.5 21.5Z" /><path d="M17.5 10.5C15.6144 10.5 14.6716 10.5 14.0858 9.91421C13.5 9.32843 13.5 8.38562 13.5 6.5C13.5 4.61438 13.5 3.67157 14.0858 3.08579C14.6716 2.5 15.6144 2.5 17.5 2.5C19.3856 2.5 20.3284 2.5 20.9142 3.08579C21.5 3.67157 21.5 4.61438 21.5 6.5C21.5 8.38562 21.5 9.32843 20.9142 9.91421C20.3284 10.5 19.3856 10.5 17.5 10.5Z" /></svg></span></button>
                <button class="button button--icon magnetic work-view" type="button" data-view="rows" aria-label="Rows view"><span class="btn-fill"></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7L4 7" /><path d="M15 12L4 12" /><path d="M9 17H4" /></svg></span></button>
              </div>
            </div>
          </div>
        </section>

        <section class="work-directory" data-scroll-section>
          <div class="container">
            <div class="work-directory__labels">
              <h5>Client</h5>
              <h5>Services</h5>
              <h5>Year</h5>
            </div>
            <ul class="work-directory__rows">${rows}<span class="stripe stripe--last reveal-stripe"></span></ul>
            <ul class="work-directory__tiles">${tiles}</ul>
          </div>
        </section>

        <section class="archive-cta" data-scroll-section>
          <a class="button magnetic" href="#work"><span class="btn-fill"></span><span>Archive <small>${projects.length}</small></span></a>
        </section>
        ${renderStandardFooter()}
      </div>
    </main>`,
  );
};

const renderAboutPage = () => {
  document.body.classList.add("about-route");
  syncRouteSurfaceChrome(false);
  document.title = "About — Sagar Luitel | UI/UX Designer & Front End Developer in Molde, Norway";
  setMetaContent('meta[name="description"]', "About Sagar Luitel — freelance UI/UX designer and front end developer in Molde, Norway, working from logo design to front-end development and full-stack web systems.");

  document.querySelector("main")?.remove();
  document.body.insertAdjacentHTML(
    "beforeend",
    `<main id="about" class="route-page about-page" data-barba="container" data-barba-namespace="about">
      ${renderChrome("about", "View")}
      <div class="site-wrap" data-scroll-container>
        <header class="route-header about-page__header" data-scroll-section>
          ${renderTopNav("about", "light")}
          <div class="container container--medium">
            <h1><span>Helping products move</span><span>through the digital world</span></h1>
          </div>
        </header>

        <section class="line-globe" data-scroll-section>
          <div class="container container--medium">
            <span class="stripe reveal-stripe"></span>
            <div class="digital-ball" aria-hidden="true">
              <div class="digital-ball__overlay"></div>
              <div class="globe"><div class="globe__wrap"><span></span><span></span><span></span><i></i><b></b></div></div>
            </div>
          </div>
        </section>

        <section class="about-image-section" data-scroll-section>
          <div class="bottom-lightgray"></div>
          <div class="container">
            <div class="about-image-section__grid">
              <div class="about-copy">
                <div class="arrow-mark" aria-hidden="true"></div>
                <p data-scroll data-scroll-speed="-1">As a <strong>UI/UX Designer</strong> and <strong>Front End Developer based in Molde, Norway</strong>, I help teams turn ideas into cohesive, expressive digital products. My work spans from <strong>logo design</strong> and visual identity to interactive <strong>front-end development</strong> and <strong>full-stack web applications</strong>.</p>
                <p data-scroll data-scroll-speed="-1"><span>Always exploring<span class="animate-dot">.</span><span class="animate-dot">.</span><span class="animate-dot">.</span></span></p>
              </div>
              <div class="single-about-image">
                <img src="/assets/sagar-about-portrait.webp" alt="Sagar Luitel" loading="lazy" decoding="async" data-scroll data-scroll-speed="-2" />
              </div>
            </div>
          </div>
        </section>

        <section class="about-services-page" data-scroll-section>
          <div class="container">
            <h2 class="reveal-text">I can help you with <span class="animate-dot">.</span><span class="animate-dot">.</span><span class="animate-dot">.</span></h2>
            <div class="service-grid">
              <article class="fade-up">
                <h5>01</h5>
                <span class="stripe"></span>
                <h4>Design &amp; Identity</h4>
                <p>Logo design, brand systems, UI/UX flows, and visual polish that make digital products intuitive and memorable.</p>
              </article>
              <article class="fade-up">
                <h5>02</h5>
                <span class="stripe"></span>
                <h4>Development</h4>
                <p>Fast, responsive front-end engineering paired with refined motion, 3D web graphics, and full-stack web builds when needed.</p>
              </article>
              <article class="fade-up">
                <h5>03</h5>
                <span class="stripe"></span>
                <h4><span class="spark-mark"></span>The full package</h4>
                <p>From logo concept and interface design to front-end engineering and full-stack delivery in one connected workflow.</p>
              </article>
            </div>
          </div>
        </section>

        <section class="about-awards" data-scroll-section>
          <div class="container container--medium">
            <div class="about-awards__grid">
              <div class="about-awards__image">${renderArt(projects[1])}</div>
              <div class="about-awards__copy">
                <h2>Design &amp; craft<br>since day one</h2>
                <p>From logo marks to interactive front ends and full-stack web builds, I care about the small details that make digital products feel considered: typography, motion, keyboard paths, loading states, and clean architecture.</p>
              </div>
            </div>
          </div>
        </section>
        ${renderStandardFooter()}
      </div>
    </main>`,
  );
};

const renderContactPage = () => {
  document.body.classList.add("contact-route");
  syncRouteSurfaceChrome(true);
  document.title = "Contact — Hire Sagar Luitel | UI/UX Designer & Front End Developer in Molde, Norway";
  setMetaContent('meta[name="description"]', "Hire Sagar Luitel — freelance UI/UX designer and front end developer in Molde, Norway. Available for logo design, front-end interfaces, and full-stack web development.");

  document.querySelector("main")?.remove();
  document.body.insertAdjacentHTML(
    "beforeend",
    `<main id="contact" class="route-page contact-page" data-barba="container" data-barba-namespace="contact">
      ${renderChrome("contact", "View")}
      <div class="site-wrap theme-dark" data-scroll-container>
        <header class="contact-header-page" data-scroll-section>
          ${renderTopNav("contact", "dark")}
          <div class="container container--medium">
            <div class="contact-heading">
              <h1><span><i></i>Let's start</span><span>a project together</span></h1>
            </div>
            <div class="contact-layout">
              <form class="contact-form" action="#" novalidate>
                <input type="hidden" name="access_key" value="e4b9d15c-482c-49bc-9a1c-c77aebd1ceb1" />
                <input type="checkbox" name="botcheck" style="display: none;" tabindex="-1" autocomplete="off" aria-hidden="true" />
                ${[
                  ["01", "Full Name", "text", "Your name...", "name", "name", true],
                  ["02", "Email", "email", "Your email...", "email", "email", true],
                  ["03", "Name of Organization", "text", "Your company...", "organization", "organization", false],
                  ["04", "What services are you looking for?", "text", "Logo Design, UI/UX, Front End, Full Stack ...", "services", "off", false],
                ]
                  .map(
                    ([number, label, type, placeholder, name, autoComplete, isReq]) => `
                      <label class="form-row" for="contact-${name}">
                        <h5>${number}</h5>
                        <span>${label}</span>
                        <input id="contact-${name}" type="${type}" name="${name}" placeholder="${placeholder}" autocomplete="${autoComplete}" ${isReq ? "required" : ""} />
                      </label>`,
                  )
                  .join("")}
                <label class="form-row form-row--message" for="contact-message">
                  <h5>05</h5>
                  <span>Special Message</span>
                  <textarea id="contact-message" name="message" rows="7" placeholder="Your notes here..." required></textarea>
                </label>
                <span class="stripe contact-stripe"></span>
                <button class="round-button round-button--blue magnetic contact-send" type="submit">
                  <span class="btn-fill"></span>
                  <span>Send it!</span>
                </button>
                <p id="contact-form-note" class="form-note" aria-live="polite"></p>
              </form>
              <aside class="contact-details">
                <h5>Contact Details</h5>
                <ul>
                  <li><a class="magnetic" href="mailto:sagarrluitel@gmail.com">sagarrluitel@gmail.com</a></li>
                  <li><a class="magnetic" href="https://wa.me/4745525909" target="_blank" rel="noopener noreferrer">Contact via WhatsApp</a></li>
                </ul>
                <h5>Business Details</h5>
                <ul>
                  <li><p>Sagar Luitel Studio</p></li>
                  <li><p>UI/UX Design &amp; Front End Development</p></li>
                  <li><p>Location: Molde, Norway</p></li>
                </ul>
              </aside>
            </div>
          </div>
        </header>
        <footer class="footer footer-contact theme-dark" data-scroll-section>
          <div class="container footer__bottom">
            <div>
              <div>
                <h5>Version</h5>
                <p>2026 © Edition</p>
              </div>
              <div>
                <h5>Local time</h5>
                <p id="local-time">--:-- CET</p>
              </div>
            </div>
            <div class="socials">
              <h5>Socials</h5>
              <ul>
                <li><a class="magnetic" href="https://github.com/sagarluiteldev" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a class="magnetic" href="https://www.linkedin.com/in/sagar-luitel-4a510730a" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              </ul>
              <span class="stripe"></span>
            </div>
          </div>
        </footer>
      </div>
    </main>`,
  );
};

const pathName = window.location.pathname.replace(/\/$/, "") || "/";
const activeProject = getRouteProject();
if (activeProject) {
  renderCasePage(activeProject);
} else if (pathName === "/work") {
  renderWorkPage();
} else if (pathName === "/about") {
  renderAboutPage();
} else if (pathName === "/contact") {
  renderContactPage();
} else if (pathName.startsWith("/work/")) {
  renderWorkPage();
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let scrollContainer = document.querySelector("[data-scroll-container]");
let lenis = null;
let lenisTickerListener = null;
let gsapContext = null;
let scrollThreshold = typeof window !== "undefined" ? window.innerHeight * 0.18 : 160;
let isBodyScrolled = null;
let pageRefreshTimers = [];
let pendingScrollRefreshTimer = null;

const setViewportHeight = () => {
  const vh = window.innerHeight;
  document.documentElement?.style?.setProperty?.("--vh", `${vh * 0.01}px`);
  scrollThreshold = vh * 0.18;
};

const setScrolledState = (value) => {
  const nextScrolled = value > scrollThreshold;
  if (nextScrolled !== isBodyScrolled) {
    isBodyScrolled = nextScrolled;
    document.body.classList.toggle("is-scrolled", nextScrolled);
  }
};

const clearPageRefreshTimers = () => {
  pageRefreshTimers.forEach((id) => clearTimeout(id));
  pageRefreshTimers = [];
  if (pendingScrollRefreshTimer) {
    clearTimeout(pendingScrollRefreshTimer);
    pendingScrollRefreshTimer = null;
  }
};

const scheduleScrollTriggerRefresh = (delay = 180) => {
  if (pendingScrollRefreshTimer) clearTimeout(pendingScrollRefreshTimer);
  pendingScrollRefreshTimer = setTimeout(() => {
    pendingScrollRefreshTimer = null;
    if (lenis?.isScrolling) {
      // Wait cleanly for active gesture/inertia to settle before refreshing triggers
      scheduleScrollTriggerRefresh(160);
      return;
    }
    lenis?.dimensions?.resize();
    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.refresh();
    }
  }, delay);
};

const updateLocalTime = () => {
  const timeNodes = document.querySelectorAll("#local-time");
  if (!timeNodes.length) return;

  const now = new Date();
  const timePart = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Oslo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  const tzPart =
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Oslo",
      timeZoneName: "short",
    })
      .formatToParts(now)
      .find((part) => part.type === "timeZoneName")?.value || "CET";
  const tzLabel = tzPart === "GMT+2" ? "CEST" : tzPart === "GMT+1" ? "CET" : tzPart;
  const timeString = `${timePart} ${tzLabel}`;

  timeNodes.forEach((node) => {
    node.textContent = timeString;
  });
};

const setActiveLoaderWord = (words, activeIndex) => {
  words.forEach((word, index) => {
    word.classList.toggle("is-active", index === activeIndex);
  });
};

const runPreloader = () => {
  const preloader = document.querySelector(".preloader");
  const contentWrap = document.querySelector(".preloader__content");
  const wordsWrap = document.querySelector(".preloader__words");
  const words = [...document.querySelectorAll(".preloader__words h2")];
  const subEl = document.querySelector(".preloader__sub");
  const subWords = [...document.querySelectorAll(".preloader__sub-word")];

  if (!preloader) {
    return Promise.resolve();
  }

  // Always play preloader on initial load or reload of the home route; skip on direct subroutes or history back/forward
  const navEntry = typeof performance !== "undefined" && performance.getEntriesByType
    ? performance.getEntriesByType("navigation")[0]
    : null;
  const isBackForward = navEntry?.type === "back_forward";
  const pathName = window.location.pathname.replace(/\/$/, "") || "/";

  if (isBackForward || pathName !== "/") {
    preloader.remove();
    return Promise.resolve();
  }

  if (window.scrollY > 0) {
    window.scrollTo(0, 0);
  }

  const isMobilePreloader = window.innerWidth <= 780;

  if (prefersReducedMotion) {
    if (contentWrap) gsap.set(contentWrap, { autoAlpha: 1 });
    if (wordsWrap && !isMobilePreloader) gsap.set(wordsWrap, { autoAlpha: 1 });
    if (words.length && !isMobilePreloader) {
      gsap.set(words, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 1, filter: "none", opacity: 1 });
    }
    if (subWords.length) {
      gsap.set(subWords, { y: 0, scale: 1, filter: "none", opacity: 1 });
    }
    return new Promise((resolve) => {
      gsap.to(preloader, {
        autoAlpha: 0,
        duration: 0.35,
        delay: 0.9,
        ease: "power2.inOut",
        onComplete: () => {
          preloader.remove();
          resolve();
        },
      });
    });
  }

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        preloader.remove();
        resolve();
      },
    });

    if (wordsWrap && !isMobilePreloader) gsap.set(wordsWrap, { autoAlpha: 1 });
    if (contentWrap) gsap.set(contentWrap, { autoAlpha: 1 });

    if (words.length && !isMobilePreloader) {
      tl.fromTo(
        words,
        { xPercent: -50, yPercent: -50, x: 0, y: 12, scale: 0.97, opacity: 0, filter: "blur(5px)" },
        {
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.85,
          stagger: { each: 0.085, from: "random" },
          ease: "power3.inOut",
        },
        0.06
      );
    }

    if (subWords.length) {
      tl.fromTo(
        subWords,
        { opacity: 0, filter: "blur(6px)", y: 12, scale: 0.98 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          scale: 1,
          duration: isMobilePreloader ? 0.92 : 0.88,
          stagger: isMobilePreloader ? 0.16 : 0.14,
          ease: "power3.inOut",
        },
        isMobilePreloader ? 0.1 : 0.36
      );
    }

    const holdAt = isMobilePreloader ? "+=0.75" : "+=0.85";
    if (words.length && !isMobilePreloader) {
      tl.to(
        words,
        {
          opacity: 0,
          filter: "blur(5px)",
          y: -10,
          duration: 0.48,
          stagger: { each: 0.025, from: "random" },
          ease: "power2.inOut",
        },
        holdAt
      );
    }

    if (subEl) {
      tl.to(
        subEl,
        { autoAlpha: 0, filter: "blur(5px)", y: -12, duration: 0.5, ease: "power2.inOut" },
        isMobilePreloader ? holdAt : "<0.08"
      );
    }

    tl.to(".preloader__curve", { height: "12vh", duration: 0.68, ease: "power4.inOut" }, "<0.05")
      .to(".preloader__screen", { yPercent: -116, duration: 0.85, ease: "power4.inOut" }, "<0.06")
      .to(".preloader", { autoAlpha: 0, duration: 0.24, ease: "power2.inOut" }, "-=0.22");
  });
};

let windowScrollListener = null;

const initSmoothScroll = () => {
  if (windowScrollListener) {
    window.removeEventListener("scroll", windowScrollListener);
    windowScrollListener = null;
  }

  if (prefersReducedMotion) {
    windowScrollListener = () => setScrolledState(window.scrollY);
    window.addEventListener("scroll", windowScrollListener, { passive: true });
    return;
  }

  if (lenis) {
    lenis.destroy();
    lenis = null;
  }

  // Use frame-rate-independent lerp damping for desktop wheels/trackpads and
  // preserve native 120Hz hardware compositor momentum on mobile touch screens.
  lenis = new Lenis({
    lerp: 0.075,
    orientation: "vertical",
    gestureOrientation: "vertical",
    smoothWheel: true,
    wheelMultiplier: 0.92,
    syncTouch: false,
    touchMultiplier: 1,
    autoResize: true,
    stopInertiaOnNavigate: true,
    infinite: false,
  });

  window.lenis = lenis;

  // Sync scroll position state and trigger GSAP ScrollTrigger updates
  lenis.on("scroll", (e) => {
    const y = e.scroll ?? window.scrollY ?? 0;
    setScrolledState(y);
    ScrollTrigger.update();
  });

  // Drive Lenis RAF from GSAP ticker for single-loop compositor synchronization
  if (lenisTickerListener) {
    gsap.ticker.remove(lenisTickerListener);
  }
  lenisTickerListener = (time) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(lenisTickerListener);
  gsap.ticker.lagSmoothing(0);
};

const scrollToTarget = (target) => {
  if (!target) return;

  if (lenis && typeof lenis.scrollTo === "function") {
    lenis.scrollTo(target, {
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      offset: 0,
    });
    return;
  }

  target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
};

const initAnchors = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;

      event.preventDefault();
      const fromDrawer = Boolean(anchor.closest(".drawer"));
      closeNavigation();
      if (fromDrawer) {
        setTimeout(() => scrollToTarget(target), 220);
      } else {
        scrollToTarget(target);
      }
    });
  });
};

let isRouteTransitioning = false;
let activeRouteTimeline = null;
let currentRoutePath = window.location.pathname.replace(/\/$/, "") || "/";

const getRouteTransitionLink = (event) => {
  const link = event.target.closest("a[href]");
  if (!link || link.target === "_blank" || link.hasAttribute("download")) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return null;

  const nextUrl = new URL(link.href, window.location.href);
  const currentUrl = new URL(window.location.href);
  if (nextUrl.origin !== currentUrl.origin) return null;
  if (nextUrl.hash && nextUrl.pathname === currentUrl.pathname) return null;
  if (nextUrl.pathname === currentUrl.pathname && nextUrl.search === currentUrl.search) return null;

  return { link, nextUrl };
};

const runRouteTransition = (label, isLight = false) => {
  const overlay = document.querySelector(".page-transition");
  if (!overlay || prefersReducedMotion) return Promise.resolve();

  const pathNode = overlay.querySelector(".page-transition__path");
  const labelNode = overlay.querySelector(".page-transition__label");

  if (!pathNode || !labelNode) return Promise.resolve();

  activeRouteTimeline?.kill();
  activeRouteTimeline = null;
  lenis?.internalReset?.();
  lenis?.lock?.();

  // Bypass iOS Safari position:fixed viewport layer clipping by anchoring to document coords during animation
  const scrollTop = window.scrollY ?? window.pageYOffset ?? document.documentElement.scrollTop ?? 0;
  labelNode.textContent = label;
  overlay.style.position = "absolute";
  overlay.style.top = `${Math.round(scrollTop)}px`;
  overlay.classList.toggle("page-transition--light", isLight);
  overlay.classList.add("is-active");

  gsap.killTweensOf([labelNode]);
  gsap.set(labelNode, { yPercent: 28, autoAlpha: 0 });

  const isMobileOrTouch = window.innerWidth <= 780 || window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const isSafariOrIOS = document.documentElement.classList.contains("is-safari") || document.documentElement.classList.contains("is-ios");
  const isTallViewport = isMobileOrTouch || isSafariOrIOS;
  const maxCurve = isMobileOrTouch ? 14 : 26;
  const startY = isTallViewport ? 93 : 100;
  const transitionVal = { y: startY, curve: 0 };
  const updatePath = () => {
    const ySides = transitionVal.y;
    const yCenter = ySides - transitionVal.curve;
    const d = `M -2 104 L -2 ${ySides.toFixed(3)} Q 50 ${yCenter.toFixed(3)} 102 ${ySides.toFixed(3)} L 102 104 Z`;
    pathNode.setAttribute("d", d);
  };

  updatePath();

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onUpdate: updatePath,
      onComplete: () => {
        activeRouteTimeline = null;
        resolve();
      },
    });
    activeRouteTimeline = tl;

    // Mixed slow -> fast -> slow sweep (power4.inOut) with balanced liquid top arch and -18% iOS notch bleed
    tl.to(transitionVal, { y: -18, duration: 0.92, ease: "power4.inOut" }, 0)
      .to(transitionVal, { curve: maxCurve, duration: 0.44, ease: "power2.inOut" }, 0.02)
      .to(transitionVal, { curve: 0, duration: 0.46, ease: "power2.inOut" }, 0.46)
      .call(() => {
        document.documentElement.classList.remove("nav-chrome-dark", "transition-chrome-dark", "transition-chrome-light");
        document.documentElement.classList.add(isLight ? "transition-chrome-light" : "transition-chrome-dark");
        syncRouteSurfaceChrome();
      }, [], 0.56)
      .to(labelNode, { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: "power3.out" }, 0.5);
  });
};

const playRouteTransitionExit = (isLight = false) => {
  const overlay = document.querySelector(".page-transition");
  if (!overlay || prefersReducedMotion) {
    document.documentElement.classList.remove("route-transitioning-exit", "route-transitioning-exit--light");
    document.body.classList.remove("route-transitioning", "route-transitioning--light");
    clearRouteChromeClasses();
    syncRouteSurfaceChrome();
    overlay?.classList.remove("is-active", "page-transition--light");
    if (overlay) {
      overlay.style.position = "";
      overlay.style.top = "";
    }
    isRouteTransitioning = false;
    return;
  }

  const pathNode = overlay.querySelector(".page-transition__path");
  const labelNode = overlay.querySelector(".page-transition__label");

  if (!pathNode || !labelNode) {
    document.documentElement.classList.remove("route-transitioning-exit", "route-transitioning-exit--light");
    document.body.classList.remove("route-transitioning", "route-transitioning--light");
    clearRouteChromeClasses();
    syncRouteSurfaceChrome();
    overlay.classList.remove("page-transition--light");
    overlay.style.position = "";
    overlay.style.top = "";
    isRouteTransitioning = false;
    return;
  }

  activeRouteTimeline?.kill();
  activeRouteTimeline = null;

  document.documentElement.classList.remove("route-transitioning-exit", "route-transitioning-exit--light");
  document.documentElement.classList.add(isLight ? "transition-chrome-light" : "transition-chrome-dark");
  overlay.style.position = "absolute";
  overlay.style.top = "0px";
  overlay.classList.toggle("page-transition--light", isLight);
  document.body.classList.toggle("route-transitioning--light", isLight);
  overlay.classList.add("is-active");
  syncRouteSurfaceChrome();

  gsap.killTweensOf([labelNode]);
  labelNode.textContent = getPathLabel(window.location.pathname);
  gsap.set(labelNode, { yPercent: 0, autoAlpha: 1 });

  const isMobileOrTouch = window.innerWidth <= 780 || window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const maxCurve = isMobileOrTouch ? 14 : 26;
  const transitionVal = { y: 104, curve: 0 };
  const updateExitPath = () => {
    const ySides = transitionVal.y;
    const yCenter = ySides - transitionVal.curve;
    const d = `M -2 -30 L 102 -30 L 102 ${ySides.toFixed(3)} Q 50 ${yCenter.toFixed(3)} -2 ${ySides.toFixed(3)} Z`;
    pathNode.setAttribute("d", d);
  };

  updateExitPath();

  const startExitSweep = () => {
    const tl = gsap.timeline({
      onUpdate: updateExitPath,
      onComplete: () => {
        activeRouteTimeline = null;
        overlay.classList.remove("is-active", "page-transition--light");
        overlay.style.position = "";
        overlay.style.top = "";
        document.body.classList.remove("route-transitioning", "route-transitioning--light");
        clearRouteChromeClasses();
        syncRouteSurfaceChrome();
        isRouteTransitioning = false;
        pathNode.setAttribute("d", "M -2 104 L -2 104 Q 50 104 102 104 L 102 104 Z");
        lenis?.resize();
        ScrollTrigger.refresh();
      },
    });
    activeRouteTimeline = tl;

    tl.to(labelNode, { yPercent: -60, autoAlpha: 0, duration: 0.36, ease: "power3.in" }, 0)
      .to(transitionVal, { y: -20, duration: 0.96, ease: "power4.inOut" }, 0.08)
      .to(transitionVal, { curve: maxCurve, duration: 0.44, ease: "power2.inOut" }, 0.08)
      .to(transitionVal, { curve: 0, duration: 0.52, ease: "power2.inOut" }, 0.52)
      .call(() => {
        document.documentElement.classList.remove("transition-chrome-dark", "transition-chrome-light");
        syncRouteSurfaceChrome();
      }, [], 0.72)
      .call(() => {
        isRouteTransitioning = false;
      }, [], 0.84);
  };

  requestAnimationFrame(startExitSweep);
};

let homePageHTML = "";

const saveHomePageHTML = () => {
  const homeMain = document.querySelector("main#home");
  if (homeMain) {
    homePageHTML = homeMain.outerHTML;
  }
};

const renderHomePage = () => {
  document.documentElement.classList.remove("contact-route");
  document.body.classList.remove("case-route", "work-route", "about-route", "contact-route");
  syncRouteSurfaceChrome(false);
  document.title = "Sagar Luitel — UI/UX Designer & Front End Developer in Molde, Norway";
  setMetaContent('meta[name="description"]', "Sagar Luitel is a freelance UI/UX designer and front end developer in Molde, Norway. Working from logo design to front-end engineering and full-stack web development with React, Next.js, Three.js, and GSAP.");

  if (homePageHTML) {
    document.querySelector("main")?.remove();
    document.body.insertAdjacentHTML("beforeend", homePageHTML);
    return Promise.resolve();
  } else {
    return fetch("/")
      .then((res) => res.text())
      .then((htmlText) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, "text/html");
        const homeMainNode = doc.querySelector("main#home");
        if (homeMainNode) {
          homePageHTML = homeMainNode.outerHTML;
          document.querySelector("main")?.remove();
          document.body.insertAdjacentHTML("beforeend", homePageHTML);
        }
      });
  }
};

const disconnectCaseVideoObservers = () => {
  if (Array.isArray(window.__caseVideoObservers)) {
    window.__caseVideoObservers.forEach((obs) => obs.disconnect());
  }
  window.__caseVideoObservers = [];
};

const destroyCaseVideos = () => {
  disconnectCaseVideoObservers();
  document.querySelectorAll(".case-hero-video").forEach((video) => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
};

const initCaseVideos = () => {
  disconnectCaseVideoObservers();
  document.querySelectorAll(".case-hero-video").forEach((video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const card = video.closest(".case-hero-card");
    const syncAspect = () => {
      if (card && video.videoWidth > 0 && video.videoHeight > 0) {
        card.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
      }
    };
    if (video.readyState >= 1) {
      syncAspect();
    } else {
      video.addEventListener("loadedmetadata", syncAspect, { once: true });
    }

    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };
    tryPlay();
    if (video.readyState < 2) {
      video.addEventListener("loadeddata", tryPlay, { once: true });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              tryPlay();
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.05 }
      );
      observer.observe(video);
      window.__caseVideoObservers.push(observer);
    }
  });
};

const destroySite = () => {
  destroyCaseVideos();
  clearPageRefreshTimers();
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
    lenis.destroy();
    lenis = null;
    window.lenis = null;
  }
  if (windowScrollListener) {
    window.removeEventListener("scroll", windowScrollListener);
    windowScrollListener = null;
  }
  isBodyScrolled = null;
  window.scrollTo(0, 0);
  if (isRouteTransitioning) {
    const activeOverlay = document.querySelector(".page-transition");
    if (activeOverlay) {
      activeOverlay.style.position = "absolute";
      activeOverlay.style.top = "0px";
    }
  }
  if (gsapContext) {
    gsapContext.revert();
    gsapContext = null;
  }
  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.clearScrollMemory();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill(true));
  }
  document.documentElement.classList.remove("contact-route", "nav-chrome-dark");
  document.body.classList.remove("case-route", "work-route", "about-route", "contact-route", "is-scrolled");
  closeNavigation(false, true);
};

const reinitSiteForNewPage = () => {
  window.scrollTo(0, 0);
  setViewportHeight();
  updateLocalTime();
  initLazyMedia();
  initCaseVideos();
  initSmoothScroll();
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
    lenis.resize();
  }
  initNavigation();
  initSoundSystem();
  initAnchors();
  initMagneticButtons();
  initHoverPreview();
  initCombinationCards();
  initWorkPageControls();
  initContactForm();

  if (gsapContext) {
    gsapContext.revert();
  }
  gsapContext = gsap.context(() => {
    initScrollAnimations();
  });

  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.refresh();
  }

  requestAnimationFrame(() => {
    lenis?.dimensions?.resize();
    if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
  });

  pageRefreshTimers.push(
    setTimeout(() => {
      scheduleScrollTriggerRefresh(50);
    }, 350)
  );
};

const navigateToPage = (href, isPopState = false) => {
  if (isRouteTransitioning) return;
  isRouteTransitioning = true;

  const fromPath = currentRoutePath;
  const url = new URL(href, window.location.href);
  const pathName = url.pathname.replace(/\/$/, "") || "/";
  const isLight = fromPath === "/contact" && pathName !== "/contact";
  
  const transition = runRouteTransition(getPathLabel(pathName), isLight);
  document.body.classList.add("route-transitioning");
  document.body.classList.remove("route-transitioning--light");

  let fetchPromise = Promise.resolve();
  if (pathName === "/" && !homePageHTML) {
    fetchPromise = fetch("/")
      .then((res) => res.text())
      .then((htmlText) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, "text/html");
        const homeMainNode = doc.querySelector("main#home");
        if (homeMainNode) {
          homePageHTML = homeMainNode.outerHTML;
        }
      });
  }

  Promise.all([transition, fetchPromise]).then(() => {
    destroySite();

    const activeProject = projects.find((p) => pathName === `/work/${p.slug}`);
    if (activeProject) {
      renderCasePage(activeProject);
    } else if (pathName === "/work" || pathName.startsWith("/work/")) {
      renderWorkPage();
    } else if (pathName === "/about") {
      renderAboutPage();
    } else if (pathName === "/contact") {
      renderContactPage();
    } else {
      document.documentElement.classList.remove("contact-route");
      document.body.classList.remove("case-route", "work-route", "about-route", "contact-route");
      document.title = "Sagar Luitel — UI/UX Designer & Front End Developer in Molde, Norway";
      setMetaContent('meta[name="description"]', "Sagar Luitel is a freelance UI/UX designer and front end developer in Molde, Norway. Working from logo design to front-end engineering and full-stack web development with React, Next.js, Three.js, and GSAP.");
      document.querySelector("main")?.remove();
      if (homePageHTML) {
        document.body.insertAdjacentHTML("beforeend", homePageHTML);
      }
      syncRouteSurfaceChrome(false);
    }

    const canonicalNode = document.querySelector('link[rel="canonical"]');
    if (canonicalNode) {
      canonicalNode.setAttribute("href", `https://sagarluitel.com${window.location.pathname}`);
    }
    setMetaContent('meta[property="og:url"]', `https://sagarluitel.com${window.location.pathname}`);

    if (!isPopState) {
      window.history.pushState({}, "", href);
    }
    currentRoutePath = pathName;

    document.body.classList.toggle("route-transitioning--light", isLight);
    reinitSiteForNewPage();

    // Track the new page view in Google Analytics for SPA route transition
    if (typeof gtag === 'function') {
      gtag('config', 'G-6NP7MX6CW2', {
        page_path: window.location.pathname,
        page_title: document.title
      });
    }

    playRouteTransitionExit(isLight);
  });
};

const initRouteTransitions = () => {
  document.addEventListener("click", (event) => {
    const transitionLink = getRouteTransitionLink(event);
    if (!transitionLink || isRouteTransitioning) return;

    event.preventDefault();
    navigateToPage(transitionLink.nextUrl.href);
  });

  window.addEventListener("popstate", () => {
    navigateToPage(window.location.href, true);
  });
};

let lastDrawerTrigger = null;
let drawerCloseResetTimer = null;
let navOpenRaf = null;
let drawerFocusTimer = null;
let isNavBackgroundGuardBound = false;

const blockNavBackgroundScroll = (event) => {
  if (!document.body.classList.contains("nav-open")) return;
  if (event.target instanceof Element && event.target.closest(".drawer__inner")) return;
  if (event.cancelable) event.preventDefault();
};

const bindNavBackgroundGuard = () => {
  if (isNavBackgroundGuardBound) return;
  isNavBackgroundGuardBound = true;
  document.addEventListener("wheel", blockNavBackgroundScroll, { passive: false });
  document.addEventListener("touchmove", blockNavBackgroundScroll, { passive: false });
};

const unbindNavBackgroundGuard = () => {
  if (!isNavBackgroundGuardBound) return;
  isNavBackgroundGuardBound = false;
  document.removeEventListener("wheel", blockNavBackgroundScroll);
  document.removeEventListener("touchmove", blockNavBackgroundScroll);
};

const openNavigation = (moveFocus = false) => {
  clearTimeout(drawerCloseResetTimer);
  drawerCloseResetTimer = null;
  clearTimeout(drawerFocusTimer);
  drawerFocusTimer = null;
  cancelAnimationFrame(navOpenRaf);
  navOpenRaf = null;

  lastDrawerTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const drawerLayer = document.querySelector(".drawer-layer");
  const drawer = document.querySelector(".drawer");
  const backdrop = document.querySelector(".nav-backdrop");
  const hamburger = document.querySelector(".hamburger");
  const scrollTop = window.scrollY ?? window.pageYOffset ?? document.documentElement.scrollTop ?? 0;

  if (drawerLayer) {
    drawerLayer.style.position = "absolute";
    drawerLayer.style.top = `${Math.round(scrollTop)}px`;
    drawerLayer.classList.add("is-mounted");
  }
  if (drawer) {
    drawer.classList.add("is-mounted");
    drawer.inert = false;
  }
  backdrop?.classList.add("is-mounted");

  lenis?.internalReset?.();
  lenis?.lock?.();
  bindNavBackgroundGuard();

  hamburger?.setAttribute("aria-expanded", "true");
  hamburger?.setAttribute("aria-label", "Close navigation");
  document.querySelector(".nav-link--menu")?.setAttribute("aria-expanded", "true");

  // Promote drawer/backdrop layers for 1 frame before sliding in cleanly at 60/120fps
  navOpenRaf = requestAnimationFrame(() => {
    navOpenRaf = null;
    document.body.classList.add("nav-open");
    if (window.innerWidth <= 780) {
      clearTimeout(chromeThemeTimer);
      chromeThemeTimer = setTimeout(() => {
        chromeThemeTimer = null;
        if (document.body.classList.contains("nav-open") && !isRouteTransitioning) {
          document.documentElement.classList.add("nav-chrome-dark");
          syncRouteSurfaceChrome();
        }
      }, 240);
    }
    if (moveFocus && drawer) {
      drawerFocusTimer = setTimeout(() => {
        if (document.body.classList.contains("nav-open")) {
          drawer.querySelector(".drawer-link")?.focus({ preventScroll: true });
        }
      }, 240);
    }
  });
};

const closeNavigation = (restoreFocus = false, immediate = false) => {
  const wasOpen = document.body.classList.contains("nav-open") || navOpenRaf !== null;
  cancelAnimationFrame(navOpenRaf);
  navOpenRaf = null;
  clearTimeout(drawerFocusTimer);
  drawerFocusTimer = null;
  clearTimeout(drawerCloseResetTimer);
  drawerCloseResetTimer = null;

  document.body.classList.remove("nav-open");
  clearTimeout(chromeThemeTimer);
  chromeThemeTimer = null;
  document.documentElement.classList.remove("nav-chrome-dark");
  if (!isRouteTransitioning) {
    syncRouteSurfaceChrome();
  }
  const hamburger = document.querySelector(".hamburger");
  hamburger?.setAttribute("aria-expanded", "false");
  hamburger?.setAttribute("aria-label", "Open navigation");
  document.querySelector(".nav-link--menu")?.setAttribute("aria-expanded", "false");
  const drawerLayer = document.querySelector(".drawer-layer");
  const drawer = document.querySelector(".drawer");
  const backdrop = document.querySelector(".nav-backdrop");
  if (drawer) {
    drawer.inert = true;
  }
  unbindNavBackgroundGuard();
  lenis?.unlock?.();

  const cleanupDrawerPosition = () => {
    if (document.body.classList.contains("nav-open") || navOpenRaf !== null) return;
    drawerLayer?.classList.remove("is-mounted");
    drawer?.classList.remove("is-mounted");
    backdrop?.classList.remove("is-mounted");
    if (drawerLayer) {
      drawerLayer.style.position = "";
      drawerLayer.style.top = "";
    }
  };

  if (immediate || prefersReducedMotion) {
    cleanupDrawerPosition();
  } else {
    drawerCloseResetTimer = setTimeout(() => {
      drawerCloseResetTimer = null;
      cleanupDrawerPosition();
    }, 840);
  }

  if (wasOpen && restoreFocus && lastDrawerTrigger && lastDrawerTrigger.isConnected) {
    lastDrawerTrigger.focus({ preventScroll: true });
  }
  lastDrawerTrigger = null;
};

const toggleNavigation = (event) => {
  const isKeyboard = !event || event.detail === 0;
  if (document.body.classList.contains("nav-open") || navOpenRaf !== null) {
    closeNavigation(isKeyboard);
  } else {
    openNavigation(isKeyboard);
  }
};

const initNavigation = () => {
  document.querySelector(".hamburger")?.addEventListener("click", toggleNavigation);
  document.querySelector(".nav-link--menu")?.addEventListener("click", toggleNavigation);
  document.querySelector(".nav-backdrop")?.addEventListener("click", () => closeNavigation(true));
};

const initMagneticButtons = () => {
  if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 900) return;

  document.querySelectorAll(".magnetic").forEach((element) => {
    if (element.dataset.magneticBound === "1") return;
    element.dataset.magneticBound = "1";

    const isLocation = element.classList.contains("hero__location");
    const isRound =
      element.classList.contains("round-button") ||
      element.classList.contains("hamburger") ||
      element.classList.contains("sound-btn");
    const strength = isRound ? 42 : isLocation ? 36 : 20;
    const textSpan = isRound
      ? element.querySelector(".round-button-text") ||
        element.querySelector("span:not(.btn-fill)") ||
        element.querySelector(".hamburger__bars")
      : isLocation
        ? element.querySelector("p")
        : null;
    const wavingWrapper = isRound
      ? element.querySelector(".round-button-icon-waving-wrapper")
      : isLocation
        ? element.querySelector(".digital-ball")
        : null;
    const textStrength = isLocation ? 14 : 28;
    const iconStrength = isLocation ? 20 : 36; // Moving towards mouse slightly stronger than text

    element.addEventListener("mousemove", (event) => {
      const box = element.getBoundingClientRect();
      const normX = (event.clientX - box.left) / box.width - 0.5;
      const normY = (event.clientY - box.top) / box.height - 0.5;

      gsap.to(element, {
        x: normX * strength,
        y: normY * strength,
        duration: 0.45,
        ease: "power3.out",
      });

      if (textSpan) {
        gsap.to(textSpan, {
          x: normX * textStrength,
          y: normY * textStrength,
          duration: 0.35,
          ease: "power3.out",
        });
      }

      if (wavingWrapper) {
        gsap.to(wavingWrapper, {
          x: normX * iconStrength,
          y: normY * iconStrength,
          duration: 0.35,
          ease: "power3.out",
        });
      }
    });

    element.addEventListener("mouseleave", () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.35)",
      });

      if (textSpan) {
        gsap.to(textSpan, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.35)",
        });
      }

      if (wavingWrapper) {
        gsap.to(wavingWrapper, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.35)",
        });
      }
    });
  });
};

let hoverMouseMoveHandler = null;

const initHoverPreview = () => {
  if (hoverMouseMoveHandler) {
    window.removeEventListener("mousemove", hoverMouseMoveHandler);
    hoverMouseMoveHandler = null;
  }

  const preview = document.querySelector(".floating-preview");
  const previewTrack = document.querySelector(".floating-preview__track");
  const cursorDisc = document.querySelector(".cursor-disc");
  const cursorLabel = document.querySelector(".cursor-label");

  if (!preview || !previewTrack || !cursorDisc || !cursorLabel || window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 900) return;

  const movePreviewX = gsap.quickTo(preview, "x", { duration: 0.48, ease: "power3.out" });
  const movePreviewY = gsap.quickTo(preview, "y", { duration: 0.48, ease: "power3.out" });

  // Center elements on the cursor by setting xPercent and yPercent to -50
  gsap.set([cursorDisc, cursorLabel, preview], { xPercent: -50, yPercent: -50 });

  hoverMouseMoveHandler = (event) => {
    movePreviewX(event.clientX);
    movePreviewY(event.clientY);
    gsap.set([cursorDisc, cursorLabel], { x: event.clientX, y: event.clientY });
  };

  window.addEventListener("mousemove", hoverMouseMoveHandler, { passive: true });

  document.querySelectorAll(".work-row").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      const index = Number(row.dataset.preview || 0);
      preview.classList.add("is-active");
      cursorDisc.classList.add("is-active");
      cursorLabel.classList.add("is-active");

      gsap.to(previewTrack, {
        yPercent: -(100 / previewTrack.children.length) * index,
        duration: 0.62,
        ease: "power4.inOut",
      });
    });

    row.addEventListener("mouseleave", () => {
      preview.classList.remove("is-active");
      cursorDisc.classList.remove("is-active");
      cursorLabel.classList.remove("is-active");
    });
  });
};

const initCombinationCards = () => {
  const wrap = document.querySelector(".combination__cards");
  if (!wrap || wrap.dataset.bound === "true") return;
  wrap.dataset.bound = "true";

  const cards = [...wrap.querySelectorAll(".combination-card")];
  if (!cards.length) return;

  const defaultCard = cards[0];
  let pinnedCard = null;

  const setActiveCard = (target) => {
    cards.forEach((card) => {
      const active = card === target;
      card.classList.toggle("is-active", active);
      const trigger = card.querySelector(".combination-card__trigger");
      if (trigger) {
        trigger.setAttribute("aria-expanded", String(active));
      }
    });
  };

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      if (window.innerWidth <= 780) return;
      pinnedCard = null;
      setActiveCard(card);
    });

    card.addEventListener("focusin", () => {
      if (window.innerWidth <= 780) return;
      setActiveCard(card);
    });

    card.addEventListener("click", () => {
      if (window.innerWidth <= 780) return;
      pinnedCard = card;
      setActiveCard(card);
    });
  });

  wrap.addEventListener("mouseleave", () => {
    if (window.innerWidth <= 780) return;
    if (pinnedCard) return;
    if (wrap.contains(document.activeElement)) return;
    setActiveCard(defaultCard);
  });
};

const initWorkPageControls = () => {
  const workPage = document.querySelector(".work-page");
  if (!workPage) return;

  const filterButtons = [...document.querySelectorAll(".work-filter")];
  const viewButtons = [...document.querySelectorAll(".work-view")];
  const rows = [...document.querySelectorAll(".work-page-row, .work-page-tile")];

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));

      rows.forEach((row) => {
        const visible = filter === "all" || row.dataset.tags.includes(filter);
        row.classList.toggle("is-filtered-out", !visible);
      });

      lenis?.resize();
      ScrollTrigger.refresh();
    });
  });

  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      viewButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      workPage.classList.toggle("show-tiles", button.dataset.view === "tiles");
      lenis?.resize();
      ScrollTrigger.refresh();
    });
  });
};

const initContactForm = () => {
  document.querySelectorAll(".contact-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const note = form.querySelector(".form-note");
      const button = form.querySelector(".contact-send");
      const buttonText = button ? button.querySelector("span:not(.btn-fill)") : null;

      // Basic client-side validation
      const nameInput = form.querySelector('input[name="name"]');
      const emailInput = form.querySelector('input[name="email"]');
      const messageInput = form.querySelector('textarea[name="message"]');
      const botcheckInput = form.querySelector('input[name="botcheck"]');

      if (botcheckInput?.checked) {
        return;
      }

      if (!nameInput?.value.trim()) {
        if (note) {
          note.style.color = "#FF4F22";
          note.textContent = "Please enter your name.";
        }
        nameInput?.focus();
        return;
      }

      const emailValue = emailInput?.value.trim() || "";
      if (!emailValue) {
        if (note) {
          note.style.color = "#FF4F22";
          note.textContent = "Please enter your email address.";
        }
        emailInput?.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
        if (note) {
          note.style.color = "#FF4F22";
          note.textContent = "Please enter a valid email address.";
        }
        emailInput?.focus();
        return;
      }

      if (!messageInput?.value.trim()) {
        if (note) {
          note.style.color = "#FF4F22";
          note.textContent = "Please enter your message.";
        }
        messageInput?.focus();
        return;
      }

      // Show sending state
      if (note) {
        note.style.color = "";
        note.textContent = "Sending your message...";
      }

      if (button) {
        button.disabled = true;
        button.style.pointerEvents = "none";
      }
      if (buttonText) buttonText.textContent = "Sending...";

      const formData = new FormData(form);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      })
        .then(async (response) => {
          const res = await response.json().catch(() => ({}));
          if (response.status === 200) {
            if (note) {
              note.style.color = "#49A77B"; // Accent green success color
              note.textContent = "Thank you! Your message has been sent successfully.";
            }
            form.reset();
          } else {
            if (note) {
              note.style.color = "#FF4F22";
              note.textContent = res.message || "Something went wrong. Please try again.";
            }
          }
        })
        .catch((error) => {
          console.error("Form submission error:", error);
          if (note) {
            note.style.color = "#FF4F22";
            note.textContent = "Network error. Please check your connection and try again.";
          }
        })
        .finally(() => {
          if (button) {
            button.disabled = false;
            button.style.pointerEvents = "";
          }
          if (buttonText) buttonText.textContent = "Send it!";
        });
    });
  });
};

const animateFromIfPresent = (targets, vars) => {
  const elements = gsap.utils.toArray(targets);
  if (elements.length) gsap.from(elements, vars);
};

const initFooterCurveMotion = () => {
  gsap.utils.toArray(".footer-curve, .case-footer-curve").forEach((curve) => {
    if (!curve.isConnected) return;
    const shape = curve.querySelector("span");
    if (!shape) return;

    // Clear any stale GSAP inline styles from previous route so fromTo starts clean
    gsap.set(shape, { clearProps: "all" });

    // GPU-only compositor transform (no bottom/width/height/borderRadius layout thrash on scroll)
    gsap.fromTo(
      shape,
      {
        xPercent: -50,
        y: "1.4vh",
        scaleX: 1,
        scaleY: 1,
      },
      {
        xPercent: -50,
        y: "0vh",
        scaleX: 2.6,
        scaleY: 0.19,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: curve,
          start: "top 92%",
          end: "bottom 45%",
          scrub: 0.5,
        },
      },
    );
  });
};

let marqueeTickerFn = null;
let marqueeResizeHandler = null;

const initHeroMarquee = () => {
  if (marqueeResizeHandler) {
    window.removeEventListener("resize", marqueeResizeHandler);
    marqueeResizeHandler = null;
  }

  const frontTrack = document.querySelector(".hero__name:not(.hero__name--back) .hero__name-track");
  const backTrack = document.querySelector(".hero__name--back .hero__name-track");

  if (!frontTrack && !backTrack) return;

  // Disable CSS keyframe animations so GSAP ticker handles 100% of movement smoothly without layer conflicts
  document.querySelectorAll(".hero__name-loop").forEach((loop) => {
    loop.style.animation = "none";
  });

  const isMobile = window.innerWidth <= 780;

  let frontX = 0;
  let backX = 0;
  const baseSpeed = isMobile ? 0.75 : 1.25;

  let lastScrollY = window.scrollY || 0;
  let smoothScrollDelta = 0;

  let frontLoopWidth = frontTrack?.firstElementChild?.offsetWidth || (window.innerWidth * 1.5);
  let backLoopWidth = backTrack?.firstElementChild?.offsetWidth || (window.innerWidth * 1.5);

  marqueeResizeHandler = () => {
    if (frontTrack?.firstElementChild) {
      frontLoopWidth = frontTrack.firstElementChild.offsetWidth || (window.innerWidth * 1.5);
    }
    if (backTrack?.firstElementChild) {
      backLoopWidth = backTrack.firstElementChild.offsetWidth || (window.innerWidth * 1.5);
    }
  };

  window.addEventListener("resize", marqueeResizeHandler, { passive: true });

  if (marqueeTickerFn) {
    gsap.ticker.remove(marqueeTickerFn);
  }

  marqueeTickerFn = () => {
    const currentScrollY = window.scrollY || 0;
    const rawDelta = currentScrollY - lastScrollY;
    lastScrollY = currentScrollY;

    // Smooth lerp for scroll velocity to eliminate mobile touch discrete spikes and match desktop smoothness
    smoothScrollDelta += (rawDelta - smoothScrollDelta) * (isMobile ? 0.08 : 0.15);

    // Calculate signed scroll boost:
    // Scrolling DOWN (smoothScrollDelta > 0) accelerates tracks in default loop directions
    // Scrolling UP (smoothScrollDelta < 0) triggers smooth reverse acceleration
    const scrollFactor = isMobile ? 0.22 : 0.42;
    const scrollEffect = smoothScrollDelta * scrollFactor;

    // Apply continuous horizontal drift + signed scroll acceleration
    frontX -= baseSpeed + scrollEffect;
    backX += (baseSpeed * 0.85) + scrollEffect;

    if (frontTrack) {
      const wrappedFrontX = ((frontX % frontLoopWidth) - frontLoopWidth) % frontLoopWidth;
      gsap.set(frontTrack, { x: wrappedFrontX, force3D: true });
    }

    if (backTrack) {
      const wrappedBackX = ((backX % backLoopWidth) - backLoopWidth) % backLoopWidth;
      gsap.set(backTrack, { x: wrappedBackX, force3D: true });
    }
  };

  gsap.ticker.add(marqueeTickerFn);
};

const initScrollAnimations = () => {
  if (prefersReducedMotion) return;

  animateFromIfPresent(".hero__bg-wrap", {
    scale: 1.12,
    autoAlpha: 0,
    duration: 2.2,
    ease: "power2.out",
    delay: 0.15,
  });

  if (document.querySelector(".hero__bg-wrap")) {
    gsap.to(".hero__bg-wrap", {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  animateFromIfPresent(".top-nav", {
    y: -24,
    autoAlpha: 0,
    duration: 0.8,
    ease: "power3.out",
    delay: 0.08,
  });

  const heroCenter = document.querySelector(".hero__center");
  if (heroCenter) {
    const tokens = heroCenter.querySelectorAll(".hero__word, .hero__avatar, .hero__work-chip");
    const eyebrow = heroCenter.querySelector(".hero__eyebrow");
    const pills = heroCenter.querySelectorAll(".hero__pill");

    const heroTl = gsap.timeline({ delay: 0.02 });

    if (tokens.length) {
      heroTl.fromTo(
        tokens,
        { opacity: 0, y: 20, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.95, stagger: 0.06, ease: "power3.inOut", clearProps: "filter" },
        0
      );
    }

    if (eyebrow) {
      heroTl.fromTo(
        eyebrow,
        { opacity: 0, y: -10, filter: "blur(4px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power2.inOut", clearProps: "filter" },
        0.22
      );
    }

    if (pills.length) {
      heroTl.fromTo(
        pills,
        { opacity: 0, y: 12, filter: "blur(4px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.78, stagger: 0.13, ease: "power2.inOut", clearProps: "filter" },
        0.45
      );
    }

    gsap.to(heroCenter, {
      yPercent: -6,
      autoAlpha: 0.35,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.45,
      },
    });
  }

  const locationEl = document.querySelector(".hero__location");
  const soundToggleEl = document.querySelector(".hero__dock .sound-btn");
  if (locationEl) {
    const textLines = locationEl.querySelectorAll(".reveal-line-inner");
    const globe = locationEl.querySelector(".digital-ball");

    const tl = gsap.timeline({
      delay: 0.42,
    });

    tl.fromTo(
      locationEl,
      {
        clipPath: "inset(0 50% 0 50% round 999px)",
        y: 18,
        autoAlpha: 0,
      },
      {
        clipPath: "inset(0 0% 0 0% round 999px)",
        y: 0,
        autoAlpha: 1,
        duration: 1.05,
        ease: "power4.out",
      }
    )
      .fromTo(
        globe,
        {
          scale: 0,
        },
        {
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.8)",
        },
        "-=0.55"
      )
      .fromTo(
        textLines,
        {
          yPercent: 100,
        },
        {
          yPercent: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.45"
      );

    if (soundToggleEl) {
      tl.fromTo(
        soundToggleEl,
        {
          scale: 0.85,
          y: 12,
          autoAlpha: 0,
        },
        {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.15
      );
    }
  }

  animateFromIfPresent(".route-header h1 span, .case-header h1, .case-subtitle, .contact-heading h1 span", {
    y: 90,
    autoAlpha: 0,
    duration: 1,
    stagger: 0.08,
    ease: "power4.out",
  });

  animateFromIfPresent(".form-row, .contact-details, .about-copy, .single-about-image", {
    y: 60,
    autoAlpha: 0,
    duration: 0.85,
    stagger: 0.08,
    ease: "power4.out",
  });

  gsap.utils.toArray(".reveal-text").forEach((element) => {
    if (element.closest(".intro__headline")) {
      const isMobile = window.innerWidth <= 780;
      if (isMobile) {
        gsap.fromTo(element,
          { opacity: 0.2, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
        return;
      }
      const text = element.textContent.trim();
      const words = text.split(/\s+/);
      element.innerHTML = words
        .map((word) => `<span class="reveal-word">${word}</span>`)
        .join(" ");

      const wordSpans = element.querySelectorAll(".reveal-word");

      gsap.to(wordSpans, {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top 78%",
          end: "top 35%",
          scrub: 0.3,
        },
      });
      return;
    }

    gsap.from(element, {
      y: 80,
      autoAlpha: 0,
      duration: 0.9,
      ease: "power4.out",
      scrollTrigger: {
        trigger: element,
        start: "top 82%",
      },
    });
  });

  gsap.utils.toArray(".fade-up").forEach((element) => {
    gsap.from(element, {
      y: 70,
      autoAlpha: 0,
      duration: 0.85,
      ease: "power4.out",
      scrollTrigger: {
        trigger: element,
        start: "top 86%",
      },
    });
  });

  gsap.utils.toArray(".reveal-soft").forEach((element) => {
    gsap.from(element, {
      y: 28,
      autoAlpha: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 98%",
      },
    });
  });

  gsap.utils.toArray(".reveal-stripe").forEach((stripe) => {
    gsap.from(stripe, {
      scaleX: 0,
      duration: 0.9,
      ease: "power4.out",
      scrollTrigger: {
        trigger: stripe,
        start: "top 90%",
      },
    });
  });

  if (document.querySelector(".single-about-image img")) {
    gsap.fromTo(
      ".single-about-image img",
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-image-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      }
    );
  }

  if (document.querySelector(".media-marquee")) {
    const mediaQuery = gsap.matchMedia();

    mediaQuery.add("(min-width: 781px)", () => {
      document.querySelectorAll('.media-card[data-marquee-clone="true"]').forEach((clone) => clone.remove());
      document.querySelectorAll(".media-row").forEach((row) => row.classList.remove("is-marquee-active"));

      gsap.fromTo(
        ".media-row--one",
        { xPercent: 5 },
        {
          xPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: ".media-marquee",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        ".media-row--two",
        { xPercent: -5 },
        {
          xPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: ".media-marquee",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    });

    mediaQuery.add("(max-width: 780px)", () => {
      const marqueeEl = document.querySelector(".media-marquee");
      const updateMobileMarqueeMetrics = () => {
        if (!marqueeEl) return;
        const vw = window.innerWidth;
        marqueeEl.style.setProperty("--marquee-card-w", `${Math.round(vw * 0.38)}px`);
        marqueeEl.style.setProperty("--marquee-card-gap", `${Math.round(vw * 0.032)}px`);
      };
      updateMobileMarqueeMetrics();

      const rows = [...document.querySelectorAll(".media-row")];
      rows.forEach((row) => {
        gsap.set(row, { clearProps: "transform,x,xPercent" });
        if (!row.querySelector('.media-card[data-marquee-clone="true"]')) {
          const originals = [...row.querySelectorAll(".media-card")];
          originals.forEach((card) => {
            const clone = card.cloneNode(true);
            clone.setAttribute("data-marquee-clone", "true");
            clone.setAttribute("aria-hidden", "true");
            row.appendChild(clone);
          });
        }
        row.querySelectorAll("img").forEach((img) => {
          img.loading = "eager";
          img.decoding = "async";
          img.decode?.().catch(() => {});
        });
        row.classList.add("is-marquee-active");
      });

      let lastMarqueeWidth = window.innerWidth;
      const onMarqueeResize = () => {
        if (window.innerWidth === lastMarqueeWidth) return;
        lastMarqueeWidth = window.innerWidth;
        updateMobileMarqueeMetrics();
      };
      window.addEventListener("resize", onMarqueeResize, { passive: true });

      return () => {
        window.removeEventListener("resize", onMarqueeResize);
        marqueeEl?.style.removeProperty("--marquee-card-w");
        marqueeEl?.style.removeProperty("--marquee-card-gap");
        rows.forEach((row) => {
          row.classList.remove("is-marquee-active");
          row.querySelectorAll('.media-card[data-marquee-clone="true"]').forEach((clone) => clone.remove());
        });
      };
    });
  }

  animateFromIfPresent(".footer__headline", {
    y: 80,
    autoAlpha: 0,
    duration: 0.9,
    ease: "power4.out",
    scrollTrigger: {
      trigger: ".footer",
      start: "top 70%",
    },
  });

  const ctaDistance = window.innerWidth <= 900 ? -98 : -140;

  animateFromIfPresent(".footer__cta .round-button", {
    x: ctaDistance,
    duration: 1.8,
    ease: "power2.inOut",
    scrollTrigger: {
      trigger: ".footer",
      start: "top 75%",
    },
  });

  // Single case overview paragraph scroll word-by-word font reveal across desktop & mobile
  const isMobile = window.innerWidth <= 780;
  gsap.utils.toArray(".case-paragraph").forEach((element) => {
    const text = element.textContent.trim();
    const words = text.split(/\s+/);
    element.innerHTML = words
      .map((word) => `<span class="reveal-word">${word}</span>`)
      .join(" ");

    const wordSpans = element.querySelectorAll(".reveal-word");
    if (prefersReducedMotion) {
      gsap.set(wordSpans, { opacity: 1 });
      return;
    }

    gsap.to(wordSpans, {
      opacity: 1,
      stagger: 0.035,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: isMobile ? "top 90%" : "top 86%",
        end: isMobile ? "top 46%" : "top 42%",
        scrub: 0.25,
      },
    });
  });

  initFooterCurveMotion();
};

const initLazyMedia = () => {
  // Handled via debounced passive ScrollTrigger refresh listener in initGlobalListeners
};


let isGlobalInitialized = false;

const initGlobalListeners = () => {
  if (isGlobalInitialized) return;
  isGlobalInitialized = true;

  if (typeof window !== "undefined" && window.history && window.history.scrollRestoration) {
    window.history.scrollRestoration = "manual";
  }

  let lastWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    const width = window.innerWidth;
    if (width === lastWidth) return; // Prevent recalculations and jumps on mobile height-only scroll resizing
    lastWidth = width;

    setViewportHeight();
    lenis?.resize();
    ScrollTrigger.refresh();
  });

  document.addEventListener(
    "load",
    (event) => {
      if (event.target && (event.target.tagName === "IMG" || event.target.tagName === "VIDEO")) {
        // Batch async lazy image loads without calling lenis.resize() mid-scroll
        scheduleScrollTriggerRefresh(180);
      }
    },
    true
  );

  window.setInterval(updateLocalTime, 30_000);

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation(true);
  });
};

const initPlatformClasses = () => {
  const isSafari = navigator.userAgent.indexOf("Safari") !== -1 &&
                   navigator.userAgent.indexOf("Chrome") === -1 &&
                   navigator.userAgent.indexOf("Chromium") === -1 &&
                   navigator.userAgent.indexOf("CriOS") === -1 &&
                   navigator.userAgent.indexOf("FxiOS") === -1;
  if (isSafari) {
    document.documentElement.classList.add("is-safari");
  }
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIOS) {
    document.documentElement.classList.add("is-ios");
  }
};

const initSite = () => {
  document.documentElement.classList.add("app-ready");
  syncRouteSurfaceChrome();
  initPlatformClasses();

  saveHomePageHTML();
  initGlobalListeners();

  setViewportHeight();
  updateLocalTime();
  initLazyMedia();
  initCaseVideos();
  initSmoothScroll();
  initNavigation();
  initSoundSystem();
  initAnchors();
  initRouteTransitions();
  initMagneticButtons();
  initHoverPreview();
  initCombinationCards();
  initWorkPageControls();
  initContactForm();

  gsapContext = gsap.context(() => {
    initScrollAnimations();
  });

  requestAnimationFrame(() => {
    lenis?.resize();
    ScrollTrigger.refresh();
  });
};

const routeTransitionExit = sessionStorage.getItem("routeTransitionDirection") === "exit";
const routeTransitionLight = sessionStorage.getItem("routeTransitionTheme") === "light";
if (routeTransitionExit) {
  sessionStorage.removeItem("routeTransitionDirection");
  sessionStorage.removeItem("routeTransitionTheme");
  playRouteTransitionExit(routeTransitionLight);
}

setViewportHeight();
initPlatformClasses();
runPreloader().then(initSite);

window.addEventListener("load", () => {
  scheduleScrollTriggerRefresh(160);
});
