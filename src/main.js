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
    role: "Full Stack & Interactive Motion",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://rhinox-smoky.vercel.app/",
    artClass: "project-art--four",
    background: "#E3C4BC",
    accent: "#FF4F22",
    image: "/assets/rhinoxlabs-mockup.webp",
    laptopImage: "/assets/laptop mockups/rhinoxlabs-display.webp",
    summary:
      "A bold, editorial digital studio platform built for RhinoxLabs, a Kathmandu-based design partner crafting sharper digital brands and websites. The site pairs expressive display typography with inline visual pills, a dark showcase gallery of client case studies, and seamless service and blog navigation.",
    tech: ["React.js", "Tailwind CSS", "GSAP Animations", "Node.js", "Vite"],
    challenge:
      "Delivering a high-contrast editorial hero with embedded media pills, multi-card portfolio grids, and kinetic page transitions without sacrificing load speed or causing layout shifts across desktop and mobile viewports.",
    solution:
      "I engineered a responsive React and Vite architecture styled with Tailwind CSS, paired with hardware-accelerated GSAP timelines and a Node.js backend layer. Media assets are pre-sized and decoded asynchronously to maintain crisp typography, smooth scrolling, and instant route transitions across all devices.",
  },
  {
    slug: "bakeri",
    title: "Bakeri",
    service: "Artisan Bakery & Ordering Experience",
    role: "Next.js & Interactive UI Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://bakeri-gamma.vercel.app/",
    artClass: "project-art--four",
    background: "#F5EFE6",
    accent: "#F472B6",
    image: "/assets/bakeri-mockup.webp",
    laptopImage: "/assets/laptop mockups/bakeri-laptop.webp",
    summary:
      "A playful, tactile web platform for Bakeri — an artisan bakery serving bold flavors, sweet pastries, and craft drinks made fresh every day. Built around expressive display typography, floating pastry visuals, angled ribbon marquees, and a streamlined ordering journey.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "GSAP Animations"],
    challenge:
      "Combining layered hero artwork, angled scrolling ribbons, custom sticker badges, and high-resolution food photography without slowing down initial paint or causing layout shifts on mobile screens.",
    solution:
      "I built the storefront with Next.js and Tailwind CSS, pairing responsive image optimization and preloaded typography with GPU-accelerated GSAP animations so interactive badges, ribbons, and order flows stay smooth across desktop and mobile.",
  },
  {
    slug: "casa",
    title: "Casa",
    service: "Swiss Bespoke Travel House",
    role: "Frontend Engineering & Interactive Motion",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://casa-ten-xi.vercel.app/",
    artClass: "project-art--one",
    background: "#EDF5FC",
    accent: "#2176FF",
    image: "/assets/casa-mockup.webp",
    laptopImage: "/assets/laptop mockups/casa-laptop.webp",
    summary:
      "An unhurried, editorial web showcase for Casa — a Swiss private travel house based in Zürich and Zermatt crafting tailored journeys across Europe, Asia, Oceania, and the Americas. Pairs oversized Swiss grotesk typography and stacked destination photo cards with interactive trip planning, Three.js accents, and ambient sound control.",
    tech: ["React.js", "Tailwind CSS", "GSAP Animations", "Lenis Scroll", "Three.js", "Vite"],
    challenge:
      "Delivering layered destination card stacks, full-bleed photography, smooth inertial scrolling, and Three.js visual effects together with ambient audio controls without triggering layout shifts or frame drops across desktop and mobile devices.",
    solution:
      "I engineered a Vite-powered React and Tailwind CSS build integrating Lenis smooth scrolling, GSAP ScrollTrigger timelines, and Three.js visuals cleanly onto GPU-composited layers with responsive imagery and instant route navigation.",
  },
  {
    slug: "verdant",
    title: "Verdant",
    service: "Fine Dining & European Cuisine",
    role: "Frontend Engineering & UI/UX Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://verdant-restaurant-eight.vercel.app/",
    artClass: "project-art--three",
    background: "#F3E8D8",
    accent: "#777850",
    image: "/assets/verdant-mockup.webp",
    laptopImage: "/assets/laptop mockups/verdant-laptop.webp",
    summary:
      "A warm, editorial restaurant website for Verdant celebrating seasonal European cuisine with refined serif display typography, organic gradient backdrops, seasonal menu exploration, and a streamlined table booking flow.",
    tech: ["React.js", "GSAP ScrollTrigger", "Lenis Scroll", "CSS3", "Vite"],
    challenge:
      "Balancing delicate display typography, warm full-bleed atmospheric gradients, and multi-section dining storytelling with tactile scroll reveals while preserving fast initial load times and crisp legibility on every screen size.",
    solution:
      "I built a custom React and Vite application styled with modular CSS custom properties, pairing Lenis smooth scrolling with GPU-accelerated GSAP ScrollTrigger sequences so seasonal menu sections and reservation actions transition effortlessly.",
  },
  {
    slug: "querencia",
    title: "Querencia",
    service: "Modern Mediterranean Dining",
    role: "Frontend Engineering & UI/UX Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://querencia-dining.vercel.app/",
    artClass: "project-art--three",
    background: "#293A24",
    accent: "#293A24",
    image: "/assets/querencia-mockup.webp",
    laptopImage: "/assets/laptop mockups/querencia-laptop.webp",
    summary:
      "An atmospheric editorial dining website for Querencia, a modern Mediterranean restaurant in the heart of Barcelona. Featuring rich olive-green typography palettes, bilingual EN/ES localization, curated photography framing, and an integrated table reservation flow.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
    challenge:
      "Crafting a refined culinary brand experience with floating dish photography, bilingual EN/ES switching, and smooth motion transitions while preserving instant load times and clean typography across desktop and mobile viewports.",
    solution:
      "I built a fast React and Vite architecture paired with Framer Motion choreography and Tailwind CSS, optimizing photography pipelines and state-driven language transitions so table reservations and menu exploration feel effortless on every screen.",
  },
  {
    slug: "onyx-studio",
    title: "Onyx Architecture",
    service: "Architecture & Interiors Studio",
    role: "Frontend Engineering & Motion",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://onyx-studio-alpha.vercel.app/",
    artClass: "project-art--five",
    background: "#E2E4E6",
    accent: "#1C1D20",
    image: "/assets/onyx-studio-mockup.webp",
    laptopImage: "/assets/laptop mockups/onyx-studio-laptop.webp",
    summary:
      "An editorial architecture and interiors studio website for Onyx Architecture, designed to showcase considered, enduring residential and spatial works from first sketch to final detail. Pairs crisp Swiss-inspired typography with parallax photography, crosshair framing, and kinetic roll-label interactions.",
    tech: ["HTML5", "CSS3", "JavaScript", "GSAP Animations", "Vite"],
    challenge:
      "Achieving architectural poise with full-bleed coastal imagery, synchronized hero stagger reveals, and tactile scroll-driven transitions without sacrificing Lighthouse speed or responsiveness across desktop and mobile devices.",
    solution:
      "I built a lean, Vite-bundled multi-page architecture driven by custom modular JavaScript and GSAP animations. Preloader stages, parallax media wrappers, and crisp SVG architectural crosshair motifs run on GPU-composited transforms for fluid 60fps navigation.",
  },
  {
    slug: "soraya",
    title: "Soraya",
    service: "Private Luxury Villa Retreat",
    role: "Frontend Engineering & UI/UX Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://soraya-tawny.vercel.app/",
    artClass: "project-art--three",
    background: "#F4F2EE",
    accent: "#6B5F52",
    image: "/assets/soraya-mockup.webp",
    laptopImage: "/assets/laptop mockups/soraya-laptop.webp",
    summary:
      "A calm, architectural digital showcase for Soraya — a private luxury villa retreat in Uluwatu, Bali. Pairs split-screen architectural pool photography and geometric display typography with guest reviews, villa exploration sections, serene scroll transitions, and direct booking flows.",
    tech: ["React.js", "CSS3", "GSAP Animations", "Lenis Scroll", "Framer Motion", "Vite"],
    challenge:
      "Capturing the quiet architectural balance of a Balinese retreat with full-height split photography, subtle diagonal backdrop geometry, and delicate display lettering while maintaining fluid inertial scrolling and responsive performance across every viewport.",
    solution:
      "I built a Vite-bundled React application pairing Lenis smooth scrolling, GSAP animations, and Framer Motion choreography on GPU-composited layers alongside modular CSS styling and instantaneous view transitions.",
  },
  {
    slug: "axon",
    title: "Axon",
    service: "Performance Marketing & Attribution Studio",
    role: "Frontend Engineering & Interactive Motion",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://axon-henna-three.vercel.app/",
    artClass: "project-art--three",
    background: "#F3F0EA",
    accent: "#00CC99",
    image: "/assets/axon-mockup.webp",
    laptopImage: "/assets/laptop mockups/axon-laptop.webp",
    summary:
      "An interactive agency platform and attribution showcase for Axon — a performance marketing studio managing $340M+ in attributed revenue and 1,840+ active ad experiments across 35+ global markets. Pairs tactile cream-and-linen surfaces, live SVG growth telemetry paths, and interactive channel performance visualizations with case studies, five-step process reveals, and executive leadership views.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "GSAP ScrollTrigger", "Lenis Scroll", "Three.js"],
    challenge:
      "Combining kinetic SVG curve-drawing animations, Three.js interactive graphics, data-rich channel performance metrics, and multi-route navigation for case studies, services, leadership, and insights without sacrificing scroll fluidity or causing layout shifts on mobile screens.",
    solution:
      "I built the platform with Next.js, React, and Tailwind CSS, pairing Lenis smooth scrolling, GSAP ScrollTrigger timelines, and Three.js visuals on GPU-composited layers alongside optimized WebP assets so SVG telemetry curves and interactive sections run cleanly at 60fps across desktop and mobile.",
  },
  {
    slug: "architrave",
    title: "Architrave",
    service: "Luxury Architectural Firm",
    role: "Full Stack & Database Architecture",
    credits: "Code and design: Sagar Luitel",
    year: "2026",
    liveUrl: "https://architrave.vercel.app/",
    artClass: "project-art--five",
    background: "#DED5C8",
    accent: "#2B2D42",
    image: "/assets/architrave-mockup.webp",
    laptopImage: "/assets/laptop mockups/architrave mockup.webp",
    desktopImage: "/assets/desktop mockups/architrave desktop.webp",
    summary:
      "A high-performance, full-stack housing portal designed to balance complex architectural listings with a minimalist, high-conversion user interface. The platform blends heritage design with modern components, providing visitors with an elegant architectural journey.",
    tech: ["React.js", "Vite", "Tailwind CSS", "GSAP Animations", "Node.js", "Express", "PostgreSQL"],
    challenge:
      "Integrating complex architectural blueprints, high-resolution interior photos, and extensive property listings without causing visual layout shifts or performance lag on mobile web browsers. Additionally, maintaining transaction integrity and security during real-time booking and inquiry flows.",
    solution:
      "I engineered a unified design system using Tailwind and GSAP that eliminated layout shifts and optimized image delivery with modern WebP pipelines. I designed a secure Node.js backend using Express and Zod validations, guaranteeing transaction safety and sanitizing booking queues.",
  },
  {
    slug: "3d-museum-concept",
    title: "3D Art Gallery",
    service: "Virtual Physics Museum (In Dev)",
    role: "Three.js & Audio Integration",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://myartmuseum.vercel.app/",
    artClass: "project-art--two",
    background: "#DED5C8",
    accent: "#2B2D42",
    image: "/assets/3d-art-gallery-mockup.webp",
    laptopImage: "/assets/laptop mockups/3d-art-gallery-laptop.webp",
    summary:
      "A virtual physics museum concept designed to preserve and exhibit artifacts in an interactive, web-based environment. The platform allows users to walk through an online gallery, interact with exhibits, trigger physical reactions, and experience spatial audio elements that mimic physical gallery acoustics.",
    tech: ["Three.js", "Cannon.js Physics", "Web Audio API", "WebGL", "Sass"],
    challenge:
      "Aligning 3D physics collisions with realistic spatial audio was the core obstacle. Standard browser audio feels flat and fails to capture distance and angle relative to the listener. In addition, running real-time physics simulations alongside heavy 3D mesh render loops threatened performance, dropping frames during complex object interactions.",
    solution:
      "I integrated Three.js with the Cannon.js rigid-body physics engine, optimizing bounding volume hierarchies to keep physics calculations lightweight. I bound collision impact vectors to dynamic Web Audio API panner nodes, adjusting frequency sweeps and panning relative to the listener's virtual ears, creating an immersive, physically authentic gallery environment.",
  },
  {
    slug: "cityscape",
    title: "CityScape",
    service: "Apartment Rentals",
    role: "Full Stack Development & UI Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://cityscapeny.vercel.app/",
    artClass: "project-art--three",
    background: "#DED5C8",
    accent: "#564ADE",
    image: "/assets/cityscape-mockup.webp",
    laptopImage: "/assets/laptop mockups/cityscape-laptop.webp",
    summary:
      "A premium apartment rental platform designed for booking fully equipped stays with stunning interiors and 24/7 guest support in New York City. The platform features an intuitive apartment selection layout, fluid transition effects, interactive maps of NYC neighborhoods, and a streamlined booking checkout flow.",
    tech: ["React.js", "Vite", "GSAP Animations", "Tailwind CSS", "Framer Motion"],
    challenge:
      "Implementing smooth page transitions and filtering across hundreds of active listings while maintaining a fast, layout-shift-free interface. Standard client-side routing caused noticeable lag when reloading heavy gallery layouts with multiple high-res interior photos.",
    solution:
      "I optimized the image assets using responsive image sets and progressive loading. I developed a client-side state caching layer to keep listings in memory and used GSAP to coordinate layout animations during filters, resulting in immediate filtering transitions.",
  },
  {
    slug: "estate",
    title: "Estate",
    service: "Property Investment Platform",
    role: "Frontend Engineering & UI/UX Design",
    credits: "Code and design: Sagar Luitel",
    year: "2026",
    liveUrl: "https://estateinv.vercel.app/",
    artClass: "project-art--one",
    background: "#DCE8F5",
    accent: "#0284C7",
    image: "/assets/estate-mockup.webp",
    laptopImage: "/assets/laptop mockups/estate-laptop.webp",
    desktopImage: "/assets/desktop mockups/estate-desktop.webp",
    summary:
      "A modern, high-conversion web platform engineered for high-growth property investments and luxury architectural showcases. Designed to deliver an engaging investor journey, the site features interactive ROI calculators, real-time occupancy metrics, dynamic investor portfolios, and fluid narrative scrollytelling.",
    tech: ["Tailwind CSS", "GSAP ScrollTrigger", "Lenis Scroll", "HTML5/CSS3", "JavaScript"],
    challenge:
      "Creating high-end architectural editorial experiences with layered scrollytelling timelines often introduces severe scroll friction and frame drops, particularly when mixing CSS glassmorphism cards, auto-playing media, and complex SVG metric rings. Mobile touch physics frequently suffered from jitter when native gesture listeners competed with smooth-scroll handlers.",
    solution:
      "I architected a decoupled rendering pipeline utilizing Lenis smooth scroll coupled directly with GSAP ScrollTrigger ticker updates for frame-locked 60fps scrolling. I built lightweight, hardware-accelerated SVG circular progress widgets for occupancy metrics and optimized glassmorphism backdrop filters with CSS layer containment. Viewport-triggered micro-interactions and progressive image loading ensured instant initial render times without compromising visual fidelity.",
  },
  {
    slug: "hotel-management-dashboard",
    title: "Hotel Management Dashboard",
    service: "Hotel Operations & Property Management",
    role: "Full Stack Architecture & UI/UX Design",
    credits: "Code and design: Sagar Luitel",
    year: "2026",
    liveUrl: "https://hotel-management-grandhaven.vercel.app/",
    artClass: "project-art--four",
    background: "#D8E5DF",
    accent: "#0D9488",
    image: "/assets/hotel-management-mockup.webp",
    laptopImage: "/assets/laptop mockups/hotel-management-laptop.webp",
    desktopImage: "/assets/desktop mockups/hotel-management-desktop.webp",
    summary:
      "A comprehensive, enterprise-ready hotel management and operations dashboard built for hospitality properties to streamline daily operations. The system unifies real-time room readiness tracking, guest check-in/checkout workflows, dynamic occupancy analytics, interactive reservations calendars, cross-department communication channels (front desk, housekeeping, engineering), and shift scheduling into an intuitive, high-performance interface designed for desktop and mobile devices.",
    tech: ["Next.js", "React", "PostgreSQL", "Prisma ORM", "Tailwind CSS", "WebSockets", "Chart.js"],
    challenge:
      "Hotels manage high-concurrency operations where room turnover status, check-in schedules, and guest requests fluctuate by the minute. Coordinating front-desk bookings with real-time housekeeping inspections via traditional relational queries introduced significant database contention and stale state issues. Additionally, rendering complex interactive timelines, Gantt shift schedules, and multi-series occupancy analytics charts caused noticeable UI frame drops on touch devices and front-desk workstations.",
    solution:
      "I engineered a robust full-stack architecture leveraging PostgreSQL with Prisma ORM for relational consistency and optimized indexing on reservation timelines. I implemented a WebSocket-powered pub/sub synchronization layer to broadcast instant room readiness updates between housekeeping staff on mobile and front-desk staff on desktop. To ensure buttery-smooth UI performance, I built responsive component systems with Tailwind CSS, memoized analytical chart renders with Chart.js, and implemented optimistic UI updates for instantaneous booking and shift reassignments.",
  },
  {
    slug: "project-peak",
    title: "Project Peak",
    service: "Travel Booking Platform",
    role: "React & Animation Architecture",
    credits: "Code and design: Sagar Luitel",

    year: "2025",
    liveUrl: "https://projectpeak.vercel.app/",
    artClass: "project-art--two",
    background: "#DED5C8",
    accent: "#FF930F",
    image: "/assets/project-peak-mockup-new.webp",
    laptopImage: "/assets/laptop mockups/project-peak-laptop.webp",
    summary:
      "A luxury adventure travel booking platform offering bespoke trekking itineraries across the Himalayas. The application features interactive geographic maps showing elevations, path routes, weather statistics, and dynamic booking forms. The interface is optimized to make exploring high-altitude routes visual, inspiring, and straightforward.",
    tech: ["React.js", "Mapbox GL JS", "Framer Motion", "Tailwind CSS", "REST APIs"],
    challenge:
      "Integrating geographic maps (Mapbox GL JS) into a fast React booking flow caused severe memory leaks. As users switched between categories or opened detail panels, map canvases failed to garbage collect, eventually crashing the browser tab. Additionally, querying mountain weather APIs for multiple checkpoints during route switches added significant network delays.",
    solution:
      "I architected an asynchronous React wrapper around Mapbox GL JS, utilizing React's cleanup hooks to explicitly release WebGL contexts and canvas elements upon component unmounting. I built a local caching and state synchronization middleware using Redux, caching route details and weather coordinates. This eliminated redundant API requests and ensured seamless route switches without loading delays.",
  },
  {
    slug: "dobby-haircare",
    title: "Dobby Haircare",
    service: "Luxury E-Commerce Platform",
    role: "React, GSAP & E-Commerce",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://dobby-indol.vercel.app/",
    artClass: "project-art--three",
    background: "#C8DBD0",
    accent: "#0F7BFF",
    image: "/assets/dobby-mockup.webp",
    laptopImage: "/assets/laptop mockups/The_website_in_the_second_202605252344 (3).webp",
    summary:
      "A headless e-commerce application developed for a luxury haircare brand. The project combines a modern frontend experience with a secure Shopify Storefront backend. It features custom-designed product filters, dynamic cart updates, and interactive storytelling layouts that make buying premium products feel tactile and quick.",
    tech: ["React.js", "Shopify API", "GSAP Animations", "Tailwind CSS", "Redux Toolkit"],
    challenge:
      "Traditional e-commerce platforms struggle with page transitions and layout shifts when fetching products. Users expect a luxury site to feel instantaneous, but API fetch cycles for product descriptions, price variants, and inventory updates created noticeable visual jumps and loading spinners that disrupted the purchasing funnel.",
    solution:
      "I built the site as a headless React app utilizing the Shopify Storefront API. I implemented a local state management layer with Redux Toolkit to cache catalog metadata on initial load. I crafted custom GSAP page transitions that run asynchronously during route changes, pre-fetching the destination page's product details so the screen switches instantly without loading indicators.",
  },
  {
    slug: "viatour",
    title: "Viatour",
    service: "Travel Booking Platform",
    role: "Full Stack & Database Architecture",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://via-tour.vercel.app/",
    artClass: "project-art--one",
    background: "#C9D5F5",
    accent: "#0F7BFF",
    image: "/assets/viatour-mockup-new.webp",
    laptopImage: "/assets/laptop mockups/viatour mockup.webp",
    summary:
      "An interactive, full-stack travel booking application that allows users to discover, compare, and book tailored tour packages worldwide. The system features a responsive search engine with date and destination filters, a secure payment gateway integration, and a dedicated admin console to track reservations and customer reviews.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS", "Stripe API"],
    challenge:
      "Handling high-concurrency booking requests during holiday seasons without double-booking rooms or tour guides. Heavy read-write transactions on tour slots led to database locks and slow response times.",
    solution:
      "I designed a slot reservation system using transaction blocks in PostgreSQL with database-level row locks. I offloaded temporary seat reservations to an in-memory database with automatic TTL (time-to-live) expiration, ensuring slots were held for only 10 minutes during checkout.",
  },
  {
    slug: "little-paws",
    title: "Little Paws",
    service: "Pet Grooming & Veterinary Clinic",
    role: "Front End & UI Design Architecture",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://littlepawss.vercel.app/",
    artClass: "project-art--five",
    background: "#D8D9F9",
    accent: "#F0B634",
    image: "/assets/little-paws-mockup.webp",
    laptopImage: "/assets/laptop mockups/little-paws-laptop.webp",
    summary:
      "A modern, playful, and high-conversion web platform designed for Little Paws, a premier pet grooming studio and veterinary wellness clinic. Combining pastel color palettes, friendly typography, and intuitive appointment booking flows, the site creates an inviting digital haven for pet owners. Built with React and Vite, the platform balances vibrant aesthetic branding with high performance, fast page transitions, and structured service showcases.",
    tech: ["React.js", "Vite", "GSAP Animations", "Lucide Icons", "CSS3 / Custom Modules"],
    challenge:
      "Balancing a playful visual aesthetic (organic cloud geometries, pastel gradients, bold typography) with high performance and accessibility across all screen sizes. Traditional animated vector elements often lead to layout shifts and performance degradation during responsive viewport recalculations and booking modal interactions.",
    solution:
      "I engineered a modular React component architecture using Vite for rapid bundling. I implemented hardware-accelerated GSAP ScrollTrigger timelines for fluid scrollytelling and micro-interactions while isolating cloud shapes and pet visual assets with CSS layer isolation (isolation: isolate). This ensured zero layout shifts, optimized paint cycles, and locked 60fps scrolling on both mobile and desktop browsers.",
  },
  {
    slug: "fusion-cocktails",
    title: "Fusion Cocktails",
    service: "Cocktail Bar & Lounge",
    role: "Frontend Engineering & UI/UX Design",
    credits: "Code and design: Sagar Luitel",

    year: "2026",
    liveUrl: "https://fusioncocktails.vercel.app/",
    artClass: "project-art--three",
    background: "#A7D7D2",
    accent: "#5CB8B2",
    image: "/assets/fusion-cocktails-mockup.webp",
    laptopImage: "/assets/laptop mockups/fusion-cocktails-laptop.webp",
    summary:
      "An editorial cocktail bar and lounge website for Fusion Cocktails showcasing signature drinks, small plates, happy hour highlights, live nights, and online table reservations. Pairs bold condensed display typography with pastel seafoam splits, overhead drink photography, and interactive cocktail switchers.",
    tech: ["JavaScript", "GSAP Animations", "Lenis Scroll", "Three.js", "CSS3", "Vite"],
    challenge:
      "Balancing full-bleed high-contrast typography, split-screen editorial layouts, and multi-drink interactive previews with smooth scrolling and responsive performance across desktop and mobile viewports.",
    solution:
      "I engineered a responsive front-end build powered by Vite, Lenis smooth scroll, and GSAP ScrollTrigger timelines, structuring signature drink panels, interactive navigation pills, and booking calls-to-action with GPU-composited transitions for crisp 60fps interactions.",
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
    const isCaseHero = extraClass.includes("case-hero-art");
    const imgH = isCaseHero ? 764 : 1024;
    const priorityAttrs = isCaseHero ? `loading="eager" fetchpriority="high"` : `loading="lazy"`;
    return `
      <div class="project-art ${extraClass}" style="--project-accent: ${project.accent}; padding: 0; background: none; isolation: isolate;">
        <img src="${project.image}" alt="${project.title}" width="1024" height="${imgH}" ${priorityAttrs} decoding="async" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 2; border-radius: inherit;" />
      </div>
    `;
  }
  return `
    <div class="project-art ${project.artClass} ${extraClass}" style="--project-accent: ${project.accent}">
      <span></span><span></span><span></span>
    </div>
  `;
};

const renderTechIcon = (name) => {
  const norm = name.toLowerCase().trim();
  let iconHtml = "";

  if (norm.includes("gsap") || norm.includes("greensock")) {
    iconHtml = `<svg viewBox="0 0 100 30" style="width: auto; height: 2.3rem;">
      <circle cx="15" cy="15" r="12" fill="#88ce02" />
      <path d="M10 15c2-3 5-3 7 0s5 3 7 0" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <circle cx="15" cy="15" r="2.5" fill="#ffffff" />
      <text x="34" y="22" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="19" fill="#88ce02" letter-spacing="-0.5">GSAP</text>
    </svg>`;
  } else if (norm.includes("framer") || norm.includes("motion")) {
    iconHtml = `<svg viewBox="0 0 24 24" style="width: 2.3rem; height: 2.3rem;">
      <defs>
        <linearGradient id="framerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#00C1FF" />
          <stop offset="50%" stop-color="#7B00FF" />
          <stop offset="100%" stop-color="#FF007F" />
        </linearGradient>
      </defs>
      <path d="M12 0L24 12H12L12 24L0 12H12Z" fill="url(#framerGrad)" />
    </svg>`;
  } else if (norm.includes("shopify")) {
    iconHtml = `<svg viewBox="0 0 24 24" style="width: 2.3rem; height: 2.3rem;">
      <path d="M19.5 6h-3.25V5c0-2.2-1.8-4-4-4s-4 1.8-4 4v1H5c-1.1 0-2 .9-2 2l-1.5 13c0 1.1.9 2 2 2h17c1.1 0 2-.9 2-2l-1.5-13c0-1.1-.9-2-2-2z" fill="#96bf48" />
      <path d="M10.25 5c0-1.1.9-2 2-2s2 .9 2 2v1h-4V5z" fill="#5e8e3e" />
      <path d="M12.5 9c-0.8 0-1.5.4-1.5 1.2s.6.9 1.5 1.1c1.2.3 2.1.8 2.1 2.2c0 1.4-1.1 2-2.3 2c-1.3 0-2.2-.6-2.5-1.5h1.6c.2.4.6.6 1 .6c0.6 0 1-.3 1-.8s-.4-.7-1.3-1c-1.3-.4-2.3-.9-2.3-2.3c0-1.3 1.1-2 2.1-2c1.1 0 2 .5 2.2 1.4h-1.6c-.1-.5-.5-.7-.8-.7z" fill="#ffffff" />
    </svg>`;
  } else if (norm.includes("ethereum") || norm.includes("blockchain")) {
    iconHtml = `<svg viewBox="0 0 784 1277" style="width: 2.3rem; height: 2.3rem;">
      <polygon points="392,0 383.5,29 383.5,873 392,881 784,650" fill="#343434" />
      <polygon points="392,0 0,650 392,881 392,473" fill="#8C8C8C" />
      <polygon points="392,956 387,962 387,1272 392,1277 784,726" fill="#3C3C3C" />
      <polygon points="392,1277 392,956 0,726" fill="#8C8C8C" />
      <polygon points="392,881 784,650 392,473" fill="#141414" />
      <polygon points="0,650 392,881 392,473" fill="#393939" />
    </svg>`;
  } else if (norm.includes("weather") || norm.includes("openweathermap")) {
    iconHtml = `<svg viewBox="0 0 24 24" style="width: 2.3rem; height: 2.3rem;">
      <circle cx="15" cy="9" r="4.5" fill="#fdb813" />
      <path d="M15 3.5v1M15 13.5v1M9.5 9h1M19.5 9h1M11.1 5.1l.7.7M18.2 12.2l.7.7M11.1 12.9l.7-.7M18.2 5.8l.7-.7" stroke="#fdb813" stroke-width="1.2" stroke-linecap="round" />
      <path d="M17.5 17a3.5 3.5 0 0 0 0-7 3.5 3.5 0 0 0-2.9-1.6A4.5 4.5 0 0 0 7 12a3.5 3.5 0 0 0 .5 6.9H17.5z" fill="#4fa3e3" opacity="0.85" />
      <path d="M15.5 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 0-2.1-1.1A3.5 3.5 0 0 0 8 14.5a2.5 2.5 0 0 0 .4 4.9h7.1z" fill="#ffffff" />
    </svg>`;
  } else if (norm.includes("webgl") || norm.includes("glsl")) {
    iconHtml = `<svg viewBox="0 0 24 24" aria-hidden="true" style="width: 2.3rem; height: 2.3rem;">
      <path d="M12 2L2 7l10 5 10-5L12 2z" fill="#990000" opacity="0.8" />
      <path d="M2 7l10 5v10l-10-5V7z" fill="#cc0000" opacity="0.9" />
      <path d="M12 12l10-5v10l-10 5V12z" fill="#ff3333" />
      <path d="M12 2L2 7l10 5 10-5L12 2zM2 7l10 5v10l-10-5V7zM12 12l10-5v10l-10 5V12z" stroke="#ffffff" stroke-width="0.8" fill="none" />
    </svg>`;
  } else if (norm.includes("audio")) {
    iconHtml = `<svg viewBox="0 0 24 24" aria-hidden="true" style="width: 2.3rem; height: 2.3rem;">
      <path d="M4 9v6h4l5 4V5L8 9H4z" fill="#1c1d20" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#0F7BFF" stroke-width="2" stroke-linecap="round" fill="none" />
    </svg>`;
  } else if (norm.includes("cannon")) {
    iconHtml = `<svg viewBox="0 0 24 24" aria-hidden="true" style="width: 2.3rem; height: 2.3rem;">
      <circle cx="12" cy="12" r="9" fill="none" stroke="#1c1d20" stroke-width="1.8" stroke-dasharray="3 2" />
      <circle cx="12" cy="12" r="4.5" fill="#FF4F22" />
      <circle cx="18" cy="6" r="2" fill="#1c1d20" />
    </svg>`;
  } else if (norm.includes("locomotive") || norm.includes("lenis")) {
    iconHtml = `<svg viewBox="0 0 24 24" aria-hidden="true" style="width: 2.3rem; height: 2.3rem;">
      <rect x="3" y="4" width="18" height="16" rx="4" fill="none" stroke="#1c1d20" stroke-width="1.8" />
      <path d="M12 8v8M8.5 12.5L12 16l3.5-3.5" stroke="#FF4F22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </svg>`;
  } else {
    let url = "";
    if (norm.includes("react")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/react/react-original.svg";
    } else if (norm.includes("next")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/nextjs/nextjs-original.svg";
    } else if (norm.includes("three")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/threejs/threejs-original.svg";
    } else if (norm.includes("node")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/nodejs/nodejs-original.svg";
    } else if (norm.includes("express")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/express/express-original.svg";
    } else if (norm.includes("solidity")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/solidity/solidity-original.svg";
    } else if (norm.includes("postgres")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/postgresql/postgresql-original.svg";
    } else if (norm.includes("prisma")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/prisma/prisma-original.svg";
    } else if (norm.includes("websocket") || norm.includes("socket.io")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/socketio/socketio-original.svg";
    } else if (norm.includes("vue")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/vuejs/vuejs-original.svg";
    } else if (norm.includes("nuxt")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/nuxtjs/nuxtjs-original.svg";
    } else if (norm.includes("tailwind")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/tailwindcss/tailwindcss-original.svg";
    } else if (norm.includes("sass")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/sass/sass-original.svg";
    } else if (norm.includes("vite")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/vite/vite-original.svg";
    } else if (norm.includes("redux")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/redux/redux-original.svg";
    } else if (norm.includes("css") || norm.includes("grid")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/css3/css3-original.svg";
    } else if (norm.includes("javascript") || norm.includes("js")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/javascript/javascript-original.svg";
    } else if (norm.includes("html")) {
      url = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/html5/html5-original.svg";
    } else if (norm.includes("stripe")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/stripe.svg";
    } else if (norm.includes("contentful")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/contentful.svg";
    } else if (norm.includes("mapbox")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/mapbox.svg";
    } else if (norm.includes("leaflet")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/leaflet.svg";
    } else if (norm.includes("chart")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/chartdotjs.svg";
    } else if (norm.includes("web3")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/web3dotjs.svg";
    } else if (norm.includes("opengl")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/opengl.svg";
    } else if (norm.includes("api") || norm.includes("rest")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/postman.svg";
    } else if (norm.includes("lucide")) {
      url = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/lucide.svg";
    }
    iconHtml = url
      ? `<img src="${url}" class="tech-icon-img" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`
      : `<svg viewBox="0 0 24 24" aria-hidden="true" style="width: 2.3rem; height: 2.3rem;" fill="none" stroke="#1c1d20" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296" /><path d="M13.9863 5L11.9995 12.4149L10.0127 19.8297" /><path d="M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296" /></svg>`;
  }

  return `
    <div class="tech-item-card">
      <div class="tech-icon-wrapper" aria-hidden="true">
        ${iconHtml}
      </div>
      <span class="tech-item-label">${name}</span>
    </div>
  `;
};

const renderCasePage = (project) => {
  const nextProject = getNextProject(project);

  document.body.classList.add("case-route");
  document.title = `${project.title} — Sagar Luitel | UI/UX Designer & Front End Developer Norway`;
  setMetaContent('meta[name="description"]', `${project.title} — ${project.service}. Case study by Sagar Luitel, freelance UI/UX designer and front end developer in Molde, Norway. Built with ${project.tech.slice(0, 3).join(', ')}.`);
  setMetaContent('meta[property="og:title"]', `${project.title} — Sagar Luitel | UI/UX Designer & Front End Developer Norway`);
  setMetaContent('meta[property="og:description"]', `${project.service}: ${project.summary.slice(0, 200)}`);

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
            </div>
          </header>

          <section class="case-intro">
            <div class="container container--medium">
              <div class="case-intro__grid">
                <div class="case-meta-col">
                  <h5>Role / Services</h5>
                  <span class="stripe reveal-stripe"></span>
                  <p>${project.role}</p>
                </div>
                <div class="case-meta-col">
                  <h5>Credits</h5>
                  <span class="stripe reveal-stripe"></span>
                  <p>${project.credits}</p>
                </div>
                <div class="case-meta-col">
                  <h5>Year</h5>
                  <span class="stripe reveal-stripe"></span>
                  <p>${project.year}</p>
                </div>
              </div>
            </div>
          </section>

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
                <div class="case-hero-card" data-scroll data-scroll-speed="-1">
                  ${renderArt({ ...project, image: project.laptopImage || project.image }, "case-hero-art")}
                </div>
              </div>
            </div>
          </section>
        </section>

        <section class="case-details-section section" style="background: var(--color-light);" data-scroll-section>
          <div class="container container--medium">
            <div class="case-details-grid">
              
              <div class="case-details-block case-details-about fade-up">
                <h3>About the Project</h3>
                <p class="case-paragraph">${project.summary}</p>
              </div>
              
              <div class="case-details-block case-details-challenge fade-up">
                <h3>The Challenge</h3>
                <p class="case-paragraph">${project.challenge}</p>
              </div>
              
              <div class="case-details-block case-details-solution fade-up">
                <h3>The Solution</h3>
                <p class="case-paragraph">${project.solution}</p>
              </div>
              
              <div class="case-details-block case-details-tech fade-up" style="--project-accent: ${project.accent}">
                <h3>Technologies Used</h3>
                <span class="stripe"></span>
                <div class="tech-icons">
                  ${project.tech.map((t) => renderTechIcon(t)).join("")}
                </div>
              </div>

            </div>
            ${project.desktopImage ? `
            <div class="case-showcase-wrap fade-up" style="margin-top: clamp(4rem, 8vw, 8rem); border-radius: clamp(1rem, 2vw, 2rem); overflow: hidden; box-shadow: 0 2rem 5rem rgba(0, 0, 0, 0.12);">
              <img src="${project.desktopImage}" alt="${project.title} Desktop View" loading="lazy" decoding="async" style="width: 100%; height: auto; display: block;" />
            </div>
            ` : ""}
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
  "hotel-management-dashboard",
  "rhinoxlabs",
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
  document.documentElement.style.setProperty("--vh", `${vh * 0.01}px`);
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
      .to(".preloader__screen", { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "<0.06")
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
  overlay.style.top = `${scrollTop}px`;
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

    // Mixed slow -> fast -> slow sweep (power4.inOut) with balanced liquid top arch
    tl.to(transitionVal, { y: -4, duration: 0.92, ease: "power4.inOut" }, 0)
      .to(transitionVal, { curve: maxCurve, duration: 0.44, ease: "power2.inOut" }, 0.02)
      .to(transitionVal, { curve: 0, duration: 0.46, ease: "power2.inOut" }, 0.46)
      .to(labelNode, { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: "power3.out" }, 0.5);
  });
};

const playRouteTransitionExit = (isLight = false) => {
  const overlay = document.querySelector(".page-transition");
  if (!overlay || prefersReducedMotion) {
    document.documentElement.classList.remove("route-transitioning-exit", "route-transitioning-exit--light");
    document.body.classList.remove("route-transitioning", "route-transitioning--light");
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
    overlay.classList.remove("page-transition--light");
    overlay.style.position = "";
    overlay.style.top = "";
    isRouteTransitioning = false;
    return;
  }

  activeRouteTimeline?.kill();
  activeRouteTimeline = null;

  document.documentElement.classList.remove("route-transitioning-exit", "route-transitioning-exit--light");
  overlay.style.position = "absolute";
  overlay.style.top = "0px";
  overlay.classList.toggle("page-transition--light", isLight);
  document.body.classList.toggle("route-transitioning--light", isLight);
  overlay.classList.add("is-active");

  gsap.killTweensOf([labelNode]);
  labelNode.textContent = getPathLabel(window.location.pathname);
  gsap.set(labelNode, { yPercent: 0, autoAlpha: 1 });

  const isMobileOrTouch = window.innerWidth <= 780 || window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const maxCurve = isMobileOrTouch ? 14 : 26;
  const transitionVal = { y: 104, curve: 0 };
  const updateExitPath = () => {
    const ySides = transitionVal.y;
    const yCenter = ySides - transitionVal.curve;
    const d = `M -2 -8 L 102 -8 L 102 ${ySides.toFixed(3)} Q 50 ${yCenter.toFixed(3)} -2 ${ySides.toFixed(3)} Z`;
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
        isRouteTransitioning = false;
        pathNode.setAttribute("d", "M -2 104 L -2 104 Q 50 104 102 104 L 102 104 Z");
        lenis?.resize();
        ScrollTrigger.refresh();
      },
    });
    activeRouteTimeline = tl;

    tl.to(labelNode, { yPercent: -60, autoAlpha: 0, duration: 0.36, ease: "power3.in" }, 0)
      .to(transitionVal, { y: -4, duration: 0.96, ease: "power4.inOut" }, 0.08)
      .to(transitionVal, { curve: maxCurve, duration: 0.44, ease: "power2.inOut" }, 0.08)
      .to(transitionVal, { curve: 0, duration: 0.52, ease: "power2.inOut" }, 0.52)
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
  document.body.classList.remove("case-route", "work-route", "about-route", "contact-route");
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

const destroySite = () => {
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
  document.body.classList.remove("case-route", "work-route", "about-route", "contact-route", "is-scrolled");
  closeNavigation(false, true);
};

const reinitSiteForNewPage = () => {
  window.scrollTo(0, 0);
  setViewportHeight();
  updateLocalTime();
  initLazyMedia();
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
      document.body.classList.remove("case-route", "work-route", "about-route", "contact-route");
      document.title = "Sagar Luitel — UI/UX Designer & Front End Developer in Molde, Norway";
      setMetaContent('meta[name="description"]', "Sagar Luitel is a freelance UI/UX designer and front end developer in Molde, Norway. Working from logo design to front-end engineering and full-stack web development with React, Next.js, Three.js, and GSAP.");
      document.querySelector("main")?.remove();
      if (homePageHTML) {
        document.body.insertAdjacentHTML("beforeend", homePageHTML);
      }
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
    drawerLayer.style.top = `${scrollTop}px`;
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

    const heroTl = gsap.timeline({ delay: 0.1 });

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

  animateFromIfPresent(".route-header h1 span, .case-header h1, .contact-heading h1 span", {
    y: 90,
    autoAlpha: 0,
    duration: 1,
    stagger: 0.08,
    ease: "power4.out",
  });

  animateFromIfPresent(".case-meta-col, .form-row, .contact-details, .about-copy, .single-about-image", {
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

  if (document.querySelector(".case-hero-card") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.fromTo(
      ".case-hero-card",
      { scale: 0.94 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".case-intro-image",
          start: "top 90%",
          end: "top 22%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      }
    );

    if (document.querySelector(".case-hero-card .case-hero-art img")) {
      gsap.fromTo(
        ".case-hero-card .case-hero-art img",
        { scale: 1.02, yPercent: -0.8 },
        {
          scale: 1.02,
          yPercent: 0.8,
          ease: "none",
          scrollTrigger: {
            trigger: ".case-intro-image",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      );
    }
  }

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
    gsap.to(".media-row--one", {
      xPercent: -8,
      ease: "none",
      scrollTrigger: {
        trigger: ".media-marquee",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5,
      },
    });

    gsap.to(".media-row--two", {
      xPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: ".media-marquee",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5,
      },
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

  // Project detail page paragraphs scrolly reveal (TextFluxUnveil effect)
  const isMobile = window.innerWidth <= 780;
  gsap.utils.toArray(".case-paragraph").forEach((element) => {
    if (isMobile) {
      // Optimize for mobile: simple fade-in transition instead of heavy word-splitting & scrubbing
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
      stagger: 0.03,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        end: "top 45%",
        scrub: 0.2,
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

const initSite = () => {
  document.documentElement.classList.add("app-ready");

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

  saveHomePageHTML();
  initGlobalListeners();

  setViewportHeight();
  updateLocalTime();
  initLazyMedia();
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

runPreloader().then(initSite);

window.addEventListener("load", () => {
  scheduleScrollTriggerRefresh(160);
});
