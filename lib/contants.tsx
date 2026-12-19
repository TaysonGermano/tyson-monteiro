import {
  Building2,
  LayoutGrid,
  Smartphone,
  Server,
  Globe,
  Search,
  Wrench,
  LifeBuoy,
} from "lucide-react";
import type { Project, ProjectCategory } from "@/lib/types";

export const FILTERS: { id: ProjectCategory | "all"; name: string }[] = [
  { id: "all", name: "All" },
  { id: "website", name: "Website" },
  { id: "web-app", name: "Web Apps" },
  { id: "mobile-app", name: "Mobile Apps" },
];

export const PROJECTS: Project[] = [
  {
    id: 11,
    name: "Picks Football",
    slug: "picks-football",
    category: "web-app",
    blurb: "Football prediction platform for Europe’s biggest leagues",
    description:
      "Picks works out the chance of every result in Europe’s biggest leagues, shows you the reasoning behind each number, and keeps a public record of how those predictions actually turned out.",
    role: "Full-stack Developer",
    stack: [
      {
        id: 3,
        name: "Nextjs",
      },
      {
        id: 2,
        name: "Typescript",
      },
      {
        id: 20,
        name: "Postgres",
      },
      {
        id: 21,
        name: "Neon",
      },
      {
        id: 22,
        name: "Drizzle ORM",
      },
      {
        id: 23,
        name: "Better Auth",
      },
      {
        id: 4,
        name: "Tailwind CSS",
      },
      {
        id: 1,
        name: "Reactjs",
      },
    ],
    tag: "",
    access: "Public",
    owner: "self",
    link: "https://picks.tysonmonteiro.dev/",
    image: "/dashboard-en-light.webp",
  },
  {
    id: 2,
    name: "PlaylistGenius",
    slug: "playlistgenius",
    category: "web-app",
    blurb: "Playlist generator for DJs & music lovers",
    description:
      "PlaylistGenius crafts personalized playlists tailored to the user's criteria. Perfect for DJs and music enthusiasts, it includes features like exporting to YouTube and Spotify, merging two or more playlists, and creating playlists based on mood, BPM, genre, and more.",
    role: "Full-stack Developer",
    stack: [
      {
        id: 3,
        name: "Nextjs",
      },
      {
        id: 2,
        name: "Typescript",
      },
      {
        id: 20,
        name: "Postgres",
      },
      {
        id: 21,
        name: "Neon",
      },
      {
        id: 22,
        name: "Drizzle ORM",
      },
      {
        id: 23,
        name: "Better Auth",
      },
      {
        id: 4,
        name: "Tailwind CSS",
      },
      {
        id: 1,
        name: "Reactjs",
      },
    ],
    tag: "",
    access: "Public",
    owner: "self",
    link: "https://www.playlistgenius.app/",
    image: "/screenshot-playlistgenius-v2.png",
  },
  {
    id: 1,
    name: "Yenza Prep",
    slug: "yenza-prep",
    category: "web-app",
    blurb: "Online learning platform for Grade 6 & 7 students",
    description:
      "Yenza Prep is an innovative online learning platform built for Grade 6 & 7 students. It combines interactive quizzes, assessments, and exercises with personalized learning paths tailored to each learner’s interests and strengths. Students also gain access to career insights to help guide their future choices.",
    role: "Frontend Developer",
    stack: [
      {
        id: 3,
        name: "Nextjs",
      },
      {
        id: 4,
        name: "Tailwind CSS",
      },
      {
        id: 6,
        name: "Mongodb",
      },
      {
        id: 2,
        name: "Typescript",
      },
      {
        id: 18,
        name: "Zustand",
      },
      {
        id: 5,
        name: "Nodejs",
      },
      {
        id: 1,
        name: "Reactjs",
      },
    ],
    tag: "",
    access: "Public for schools",
    link: "https://app.yenzaprep.com/en/auth/login",
    image: "/yenzaprep.png",
  },
  {
    id: 3,
    name: "Host Agents for Owners",
    slug: "host-agents-for-owners",
    category: "mobile-app",
    blurb: "React Native app for property owners",
    description:
      "Host Agents for Owners is a React Native app designed for property owners to manage their properties with ease. This app is a testament to my expertise in React Native, showcasing my ability to create user-friendly interfaces and seamless functionality.",
    role: "Mobile Developer",
    stack: [
      {
        id: 12,
        name: "React Native",
      },
      {
        id: 13,
        name: "Expo Go",
      },
      {
        id: 14,
        name: "React Native Paper",
      },
    ],
    tag: "",
    access: "Private",
    link: "https://play.google.com/store/apps/details?id=com.virtual_designs.hostagentsforowners01",
    image: "/hosta_agents_for_owners.png",
  },
  {
    id: 4,
    name: "Host Agents for Property Hosts",
    slug: "host-agents-for-property-hosts",
    category: "mobile-app",
    blurb: "Cross-platform property management app",
    description:
      "My inaugural venture into React Native, Host Agents for Managers, stands as a testament to my early expertise. Tailored primarily for company employees engaged in property management, this versatile app is accessible on both Android and iOS platforms. Seamless fusion of functionality and user-friendly design.",
    role: "Mobile Developer",
    stack: [
      {
        id: 12,
        name: "React Native",
      },
      {
        id: 13,
        name: "Expo Go",
      },
      {
        id: 14,
        name: "React Native Paper",
      },
    ],
    tag: "",
    access: "Private",
    link: "https://play.google.com/store/apps/details?id=com.virtual_designs.hostagentsforpropertyhosts01",
    image: "/hostagentsformanagers.png",
  },
  {
    id: 12,
    name: "Online Building",
    slug: "online-building",
    category: "website",
    blurb: "Online timber & building material store in the Western Cape",
    description:
      "Online Building is a Cape Town building material supplier, established in 2007, serving hardware stores, builders, shopfitters, project managers, carpenters and manufacturers across the Western and Southern Cape. The site is a full WooCommerce store for pine, hardwoods, boards, Nutec, fibre cement and fasteners, with trade accounts, ex-VAT pricing, a deck calculator, a blog and careers pages.",
    role: "Web Developer",
    stack: [
      { id: 32, name: "WordPress" },
      { id: 33, name: "WooCommerce" },
    ],
    tag: "",
    access: "Public",
    link: "https://onlinebuilding.co.za/",
    image: "/onlinebuilding.webp",
  },
  {
    id: 13,
    name: "Purely Local",
    slug: "purely-local",
    category: "website",
    blurb: "South African travel, food & lifestyle magazine",
    description:
      "Purely Local is a South African lifestyle publication that grew out of a community print magazine. The site covers what's on, travel, eating and drinking and lifestyle stories across Cape Town, Johannesburg, KwaZulu-Natal and the Eastern Cape, keeps an archive of every past print issue, and offers advertising for local businesses.",
    role: "Web Developer",
    stack: [
      { id: 32, name: "WordPress" },
    ],
    tag: "",
    access: "Public",
    link: "https://purely-local.co.za/",
    image: "/purelylocal.webp",
  },
  {
    id: 14,
    name: "Tombake",
    slug: "tombake",
    category: "website",
    blurb: "Commercial bakery & catering equipment supplier",
    description:
      "Tombake is a South African manufacturer and distributor of commercial bakery, catering and hot food equipment, supplying retailers such as Shoprite, SPAR and Food Lover's Market for over 19 years. The site presents a large product catalogue, from rotary rack ovens, proofers and mixers to refrigeration and full industrial production lines, alongside equipment rental, news, a gallery, support and a quote request flow.",
    role: "Web Developer",
    stack: [
      { id: 32, name: "WordPress" },
      { id: 33, name: "WooCommerce" },
    ],
    tag: "",
    access: "Public",
    link: "https://www.tombake.co.za/",
    image: "/tombake.webp",
  },
  {
    id: 15,
    name: "GreaseOff",
    slug: "greaseoff",
    category: "website",
    blurb: "Eco-friendly, food-safe cleaning product site",
    description:
      "GreaseOff is a non-toxic, biodegradable cleaning product for breaking down fat, oil and grease on floors, walls, cooking equipment and grease traps. The site explains how the product works across its six applications, includes interactive before-and-after comparison sliders, a full product specification, the green science behind it, its SABS 1828, ISO 9001 and Halaal certifications, and an order and contact flow.",
    role: "Web Developer",
    stack: [
      { id: 34, name: "HTML" },
      { id: 35, name: "CSS" },
      { id: 8, name: "Javascript" },
    ],
    tag: "",
    access: "Public",
    link: "https://www.greaseoff.co.za/",
    image: "/greaseoff.webp",
  },
  {
    id: 7,
    name: "Holiday Apartments",
    slug: "holiday-apartments",
    category: "website",
    blurb: "Short-term rental booking platform",
    description:
      "Holiday Apartments is your go-to booking platform for delightful short-term rentals. Following the footsteps of Airbnb and Booking.com, they provide an array of listings across South Africa, ensuring you find the perfect accommodation for your stay.",
    role: "Frontend Developer",
    stack: [
      {
        id: 3,
        name: "Nextjs",
      },
      {
        id: 1,
        name: "Reactjs",
      },
      {
        id: 7,
        name: "MUI",
      },
      {
        id: 2,
        name: "Typescript",
      },
      {
        id: 10,
        name: "My SQL",
      },
      {
        id: 15,
        name: "Redux",
      },
    ],
    tag: "",
    access: "Public",
    link: "https://www.holidayapartments.co.za/",
    image: "/holidayapartments.png",
  },
  {
    id: 5,
    name: "ActivityHub",
    slug: "activityhub",
    category: "website",
    blurb: "Curated tours & activities platform in Cape Town",
    description:
      "ActivityHub is your premier platform for curated tours and activities. Nestled in the heart of Cape Town, ActivityHub has been dedicated to providing clients with the finest vacation experiences and more. Explore the wonders of South Africa, where each activity is crafted to make your journey truly memorable.",
    role: "Frontend Developer",
    stack: [
      {
        id: 8,
        name: "Javascript",
      },
      {
        id: 9,
        name: "Jquery",
      },
      {
        id: 10,
        name: "My SQL",
      },
      {
        id: 11,
        name: "PHP",
      },
    ],
    tag: "",
    access: "Public",
    link: "https://activityhub.co.za/",
    image: "/activityhub.png",
  },
  {
    id: 6,
    name: "Host Agents Dashboard",
    slug: "host-agents-dashboard",
    category: "web-app",
    blurb: "Legacy PHP backend rebuilt in modern React",
    description:
      "In response to the company's vision for an enhanced business system, I spearheaded the transformation of their antiquated PHP backend to a modern React.js version. This revamped system integrates with their existing PHP/Laravel API, facilitating secure and efficient data transfer.",
    role: "Frontend Developer",
    stack: [
      {
        id: 1,
        name: "Reactjs",
      },
      {
        id: 2,
        name: "Typescript",
      },
      {
        id: 11,
        name: "PHP",
      },
      {
        id: 10,
        name: "My SQL",
      },
      {
        id: 15,
        name: "Redux",
      },
    ],
    tag: "",
    access: "Private",
    link: "",
    image: "/hostagentsredbacked.png",
  },
  {
    id: 9,
    name: "BClear",
    slug: "bclear",
    category: "web-app",
    blurb: "SEO tool that tells you exactly which pages to improve",
    description:
      "BClear reads your own Google Search Console data and tells you exactly which pages to improve, which keywords to chase, and what to write next. Real data, clear actions, no guesswork.",
    role: "Full-stack Developer",
    stack: [
      { id: 3, name: "Nextjs" },
      { id: 2, name: "Typescript" },
      { id: 29, name: "Tailwind CSS v4" },
      { id: 26, name: "Turso" },
      { id: 27, name: "Upstash Redis" },
      { id: 28, name: "Resend" },
      { id: 24, name: "Vitest" },
      { id: 25, name: "Playwright" },
      { id: 1, name: "Reactjs" },
    ],
    tag: "",
    access: "Public",
    owner: "self",
    link: "https://bclear.tysonmonteiro.dev/",
    image: "/bclear.webp",
  },
  {
    id: 10,
    name: "ShortlistCV",
    slug: "shortlist-cv",
    category: "web-app",
    blurb: "CV builder with true-to-export live PDF preview",
    description:
      "ShortlistCV is a guided, section-based CV editor with a live preview that renders the actual PDF export (via @react-pdf/renderer, painted to canvas with pdf.js) rather than an HTML approximation. It ships 16 templates, 9 of them flagged ATS-safe, a transparent 0–100 CV score built from 16 weighted, convention-backed rules, and in-browser import from PDF, TXT or Markdown so files never touch the server. Accounts use Better Auth (Google OAuth and email/password), with opt-in private shareable links, a curated job-portals directory, and full English/Portuguese internationalization at 457 keys each. Built with Next.js 16 and React 19, including a custom Kysely dialect for libSQL and a security model where ownership always comes from the session, never the request.",
    role: "Full-stack Developer",
    stack: [
      { id: 3, name: "Nextjs" },
      { id: 2, name: "Typescript" },
      { id: 29, name: "Tailwind CSS v4" },
      { id: 23, name: "Better Auth" },
      { id: 26, name: "Turso" },
      { id: 30, name: "Kysely" },
      { id: 31, name: "Tiptap" },
      { id: 28, name: "Resend" },
      { id: 1, name: "Reactjs" },
    ],
    tag: "",
    access: "Public",
    owner: "self",
    link: "https://shortlistcv.app/",
    image: "/editor-2026.webp",
  },
];

export const SERVICES = [
  {
    title: "In-house software development",
    description:
      "Custom internal tools and business systems built around how your team actually works.",
    icon: <Building2 size={28} />,
  },
  {
    title: "Web app development",
    description:
      "Fast, scalable web applications with clean, maintainable code and great UX.",
    icon: <LayoutGrid size={28} />,
  },
  {
    title: "Mobile app development",
    description:
      "iOS and Android apps built from a single React Native codebase.",
    icon: <Smartphone size={28} />,
  },
  {
    title: "API & backend development",
    description:
      "Robust APIs and backend systems designed for reliability and scale.",
    icon: <Server size={28} />,
  },
  {
    title: "Website development",
    description: "Responsive, fast websites and landing pages that convert.",
    icon: <Globe size={28} />,
  },
  {
    title: "SEO",
    description:
      "Technical SEO and on page optimization to help your site rank and get found.",
    icon: <Search size={28} />,
  },
  {
    title: "WordPress optimization & maintenance",
    description:
      "Speed, security and ongoing upkeep for existing WordPress websites.",
    icon: <Wrench size={28} />,
  },
  {
    title: "Rescue & Repair",
    description:
      "Diagnose and fix bugs, breakages and performance issues on any existing web app or website.",
    icon: <LifeBuoy size={28} />,
  },
];

export const STACK = [
  {
    name: "TypeScript",
    description: "Typed JavaScript for safer, more maintainable code.",
  },
  {
    name: "React",
    description: "My core library for building interactive user interfaces.",
  },
  {
    name: "Next.js",
    description: "Full-stack React framework for fast apps that rank well.",
  },
  {
    name: "React Native",
    description: "One codebase shipping to both iOS and Android.",
  },
  {
    name: "Node.js",
    description: "JavaScript on the server for APIs and backend services.",
  },
  {
    name: "PostgreSQL",
    description: "Reliable relational database for structured data.",
  },
  {
    name: "MongoDB",
    description: "Flexible document database for products that move fast.",
  },
  {
    name: "Tailwind CSS",
    description: "Utility first styling for consistent, responsive design.",
  },
  {
    name: "WordPress",
    description: "Building, optimizing and maintaining WordPress websites.",
  },
];
