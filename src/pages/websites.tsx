import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Sparkles, 
  ArrowLeft,
  Check,
  X,
  Zap,
  Search,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  ChevronRight,
  MapPin,
  Flame,
  Award,
  Cpu,
  Clock,
  CheckCircle2
} from 'lucide-react';
import Footer from '../components/ui/footer';
import { getWhatsAppUrl } from '../lib/whatsapp';

interface PricingTier {
  id: string;
  name: string;
  price: string;
  priceUsd: string;
  originalPrice?: string;
  tagline: string;
  badge?: string;
  badgeColor?: string;
  highlightPill: string;
  bestFor: string;
  timeline: string;
  features: { title: string; included: boolean; detail?: string }[];
  exampleName: string;
  exampleUrl: string;
  exampleNote: string;
  demos?: {
    name: string;
    tag: string;
    url: string;
    note: string;
    shortLabel: string;
  }[];
  whatsappMessage: string;
  accentBorder: string;
  accentBg: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic-5k',
    name: 'Core Web System',
    price: '01',
    priceUsd: 'SSR / SPA',
    tagline: 'Lightweight single-page responsive UI engineered for speed',
    highlightPill: '⚡ Zero-CLS Responsive Architecture',
    bestFor: 'Fast product launchpads, executive profiles, and mobile-first inquiry funnels built with zero template bloat.',
    timeline: '< 500ms FCP Target',
    features: [
      { title: 'Responsive Mobile & Desktop UI (React + TypeScript)', included: true },
      { title: 'Global Edge CDN Deployment & Immutable Asset Caching', included: true },
      { title: 'Direct WhatsApp, Email & Accessible Keyboard CTAs', included: true },
      { title: 'Strict Type Safety, HTTPS & Security Headers', included: true },
      { title: 'Structured Typography & Modular Component System', included: true },
      { title: 'IndexNow & Automated Sitemap Submission', included: false, detail: 'Included in Track 02' },
      { title: 'Google LocalBusiness Schema & Knowledge Graph', included: false, detail: 'Included in Track 02' },
      { title: 'Interactive 3D WebGL Model Viewport', included: false, detail: 'Included in Track 03' },
    ],
    exampleName: 'Kirat Interior (Core UI)',
    exampleUrl: 'https://www.kiratinterior.com/',
    exampleNote: 'Hand-coded responsive catalog & fast mobile inquiry layout without bloated page builders',
    whatsappMessage: "Hi Gurdharam, I explored your Core Web System architecture on gurdharam.com/websites and would like to connect.",
    accentBorder: 'border-white/15 hover:border-white/40',
    accentBg: 'bg-[#111111]/90',
  },
  {
    id: 'basic-plus-7k',
    name: 'Full-Stack + SEO',
    price: '02',
    priceUsd: 'SSG + JSON-LD',
    tagline: 'Static pre-rendered platform engineered for technical SEO & conversion',
    badge: 'CORE PRODUCTION',
    badgeColor: 'bg-[#d4a853] text-[#080808]',
    highlightPill: '🔍 Pre-Rendered SSG + Schema Graph',
    bestFor: 'Multi-route web platforms, regional service hubs, and B2B products requiring instant crawler indexing and 98+ Core Web Vitals.',
    timeline: '98+ Lighthouse Score',
    features: [
      { title: 'Everything in Core Web System (Track 01)', included: true },
      { title: 'IndexNow & Automated Sitemap Sync', included: true, detail: 'Fast crawler discovery' },
      { title: 'Complete JSON-LD Schema, Geo & Breadcrumb Graph', included: true, detail: 'Rich search engine metadata' },
      { title: 'Static Pre-Rendering (SSR / SSG) Zero-Flicker Hydration', included: true, detail: 'Fast TTFB worldwide' },
      { title: 'Accessible WCAG UI & Responsive Grid Breakpoints', included: true },
      { title: '0.00 CLS Core Web Vitals & Font Swap Tuning', included: true },
      { title: 'Interactive 3D WebGL Model Viewport', included: false, detail: 'Included in Track 03' },
      { title: 'Multi-Scene GLSL Spatial Walkthrough', included: false, detail: 'Included in Track 04' },
    ],
    exampleName: 'Kirat Interior (Live Production Flagship)',
    exampleUrl: 'https://www.kiratinterior.com/',
    exampleNote: 'Ranked top locally in Bathinda via structured JSON-LD schema, SSR routes & WhatsApp lead capture',
    whatsappMessage: "Hi Gurdharam, I saw your Full-Stack + SEO architecture (Kirat Interior) and would like to discuss technical details.",
    accentBorder: 'border-[#d4a853] shadow-[0_0_40px_rgba(212,168,83,0.18)]',
    accentBg: 'bg-[#15130f]/95',
  },
  {
    id: 'interactive-12k',
    name: '2D + 3D Interactive',
    price: '03',
    priceUsd: 'Three.js / WebGL',
    tagline: 'GPU shader atmosphere, circular SVG arc kinematics & 120Hz motion',
    badge: 'WEBGL ENGINE',
    badgeColor: 'bg-[#38bdf8] text-[#080808]',
    highlightPill: '🧬 Three.js WebGL & Kinetic Motion',
    bestFor: 'Healthtech diagnostics, SaaS consoles, and engineering showcases pairing WebGL canvases with data telemetry.',
    timeline: '60–120 FPS Render',
    features: [
      { title: 'Everything in Full-Stack + SEO (Track 02)', included: true },
      { title: 'Three.js / WebGL Fog Atmosphere & 3D Interactive Canvas', included: true, detail: 'GPU-accelerated rendering' },
      { title: 'Interactive SVG Circular Arc Kinematics', included: true, detail: 'Scroll-linked choreography' },
      { title: 'Lenis Smooth Scroll & GPU Composite Transforms', included: true, detail: 'Zero main-thread jank' },
      { title: 'Interactive Data & Telemetry Console Layouts', included: true, detail: 'Dynamic tab filtering' },
      { title: 'Reduced-Motion Media Query & Fallbacks', included: true },
      { title: 'Real-Time Backend Webhook & Lead Routing', included: true },
      { title: 'Multi-Scene Architectural Spatial Twin', included: false, detail: 'Included in Track 04' },
      { title: 'Custom Procedural GLSL Fragment Shaders', included: false, detail: 'Included in Track 04' },
    ],
    exampleName: 'BioPrac (Live Production Flagship)',
    exampleUrl: 'https://bioprac.vercel.app',
    exampleNote: 'Clinical health platform featuring Three.js WebGL fog atmosphere, SVG arc kinematics & 500+ biomarker console',
    whatsappMessage: "Hi Gurdharam, I explored your 2D + 3D WebGL engineering showcase (BioPrac) and would like to connect.",
    accentBorder: 'border-[#38bdf8]/50 hover:border-[#38bdf8]/80 shadow-[0_0_30px_rgba(56,189,248,0.12)]',
    accentBg: 'bg-[#0b161b]/90',
  },
  {
    id: 'flagship-20k',
    name: 'Spatial 3D Flagship',
    price: '04',
    priceUsd: 'GLSL + Digital Twin',
    tagline: 'Multi-scene interactive 3D spatial environments & custom shaders',
    badge: 'SPATIAL TWIN',
    badgeColor: 'bg-gradient-to-r from-[#d4a853] to-[#e6c07b] text-[#080808]',
    highlightPill: '👑 Custom GLSL & Multi-Scene Spatial WebGL',
    bestFor: 'Architectural digital twins, interactive 3D product showcases, and hardware-accelerated flagship web experiences.',
    timeline: 'DRACO + 120Hz Pipeline',
    features: [
      { title: 'Full Three.js WebGL / Framer Spatial Architecture', included: true },
      { title: 'Interactive Camera Walkthroughs & State Transitions', included: true },
      { title: '3D Architectural / Digital Twin Visualizer', included: true, detail: 'Tower / spatial viewport' },
      { title: 'Custom Preloaders & Procedural GLSL Shaders', included: true },
      { title: 'Full Search Indexing, Sitemaps & Schema Graph', included: true },
      { title: 'Modular Design Tokens & High-Contrast Accessibility', included: true },
      { title: 'Full SSR / SSG Prerendered Zero-Flicker Architecture', included: true },
      { title: 'Automated Playwright Visual & Scroll Verification', included: true },
    ],
    exampleName: 'Dream Heights, Branders & Solum Minerals',
    exampleUrl: 'https://dreamheights-source.vercel.app/',
    exampleNote: 'Day/Night GLSL atmosphere engine (Dream Heights), Branders automotive showcase & Solum Minerals 3D twin',
    demos: [
      {
        name: 'Dream Heights',
        tag: 'REAL ESTATE 3D',
        url: 'https://dreamheights-source.vercel.app/',
        note: 'Residential 3D platform with interactive Day/Night lighting atmosphere engine',
        shortLabel: 'Dream Heights'
      },
      {
        name: 'Branders',
        tag: 'AUTOMOTIVE 3D',
        url: 'https://branders-auto.vercel.app',
        note: 'Automotive atelier showcase with custom entrance gate & continuous hero video blend',
        shortLabel: 'Branders'
      },
      {
        name: 'Solum Minerals',
        tag: 'BIO-AGRITECH 3D',
        url: 'https://solum-minerals.vercel.app',
        note: 'Product digital twin featuring 5-bar staggered preloader & interactive WebGL canvas',
        shortLabel: 'Solum Minerals'
      }
    ],
    whatsappMessage: "Hi Gurdharam, I reviewed your Spatial 3D Flagship architectures (Dream Heights / Branders / Solum) and would like to connect.",
    accentBorder: 'border-[#d4a853] shadow-[0_0_45px_rgba(212,168,83,0.25)]',
    accentBg: 'bg-[#18140c]/95',
  },
];

interface ShowcaseItem {
  id: string;
  title: string;
  category: 'business' | 'spatial-3d' | 'apps';
  categoryLabel: string;
  nicheRegion?: string;
  nicheTags?: string[];
  tierBadge: string;
  tierColor: string;
  liveUrl: string;
  displayUrl: string;
  secondaryLiveUrl?: string;
  secondaryDisplayUrl?: string;
  imageSrc: string;
  tagline: string;
  description: string;
  highlightDeliverables: { label: string; value: string }[];
  specs: string[];
  techPills: string[];
  rateText: string;
  inquiryMessage: string;
  internalCaseStudyUrl?: string;
  internalCaseStudyLabel?: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'kirat',
    title: 'Kirat Interior // Luxury Furniture & Modular Studio',
    category: 'business',
    categoryLabel: 'CLIENT PRODUCTION FLAGSHIP',
    nicheRegion: 'Bathinda, Punjab',
    nicheTags: ['#1 Google Search', 'LocalBusiness Schema', 'Luxury Furniture'],
    tierBadge: 'ARCH: SSR + LOCAL SEO',
    tierColor: 'border-[#d4a853] bg-[#d4a853]/15 text-[#d4a853]',
    liveUrl: 'https://www.kiratinterior.com/',
    displayUrl: 'kiratinterior.com',
    imageSrc: '/assets/showcase/kirat-interior-pc.webp',
    tagline: 'Hand-crafted modular kitchens, luxury wardrobes & bespoke interiors by Handeep Singh',
    description: 'High-conversion regional flagship engineered for Kirat Interior. Designed with deep editorial typography, warm golden accents, direct room-dimension inquiry routing to WhatsApp, and 100% Google Local SEO dominance in Bathinda.',
    highlightDeliverables: [
      { label: 'Founder Authority', value: 'Handeep Singh' },
      { label: 'Primary Region', value: 'Bathinda & Punjab' },
      { label: 'Google Search', value: '#1 Ranked Locally' },
      { label: 'Inquiry Funnel', value: 'Instant WhatsApp CTA' }
    ],
    specs: [
      'Google LocalBusiness Schema & instant search ranking in Bathinda',
      'High-conversion luxury consultation booking with instant WhatsApp dispatch',
      '99/100 Core Web Vitals score on mobile and desktop devices'
    ],
    techPills: ['React', 'Local Schema', 'TailwindCSS', 'Meta Pixel', 'Vercel Edge'],
    rateText: 'React + LocalBusiness JSON-LD + Vercel Edge',
    inquiryMessage: "Hi Gurdharam, I saw the Kirat Interior website. I want to build a similar website for my business.",
    internalCaseStudyUrl: '/services/website-design-furniture-interior',
    internalCaseStudyLabel: 'FURNITURE & INTERIOR VERTICAL'
  },
  {
    id: 'bioprac',
    title: 'BioPrac // Precision Preventative Health & Cellular Diagnostics',
    category: 'spatial-3d',
    categoryLabel: 'CLINICAL INTELLIGENCE & INTERACTIVE ARCHITECTURE',
    nicheRegion: 'Global / Telehealth',
    nicheTags: ['Clinical AI', 'Three.js Fog', '500+ Biomarkers'],
    tierBadge: 'ARCH: 2D + 3D WEBGL ENGINE',
    tierColor: 'border-[#38bdf8] bg-[#38bdf8]/15 text-[#38bdf8]',
    liveUrl: 'https://bioprac.vercel.app',
    displayUrl: 'bioprac.vercel.app',
    imageSrc: '/assets/showcase/bioprac-pc.webp',
    tagline: '"Decode Your Biology. Master Your Vitality." — Clinical Intelligence Console',
    description: 'Next-generation clinical preventative healthcare web platform. Features interactive circular arc timeline choreography, Three.js Vanta WebGL fog atmosphere, split-type kinetic typography, iPad diagnostic telemetry console, dynamic tab matrix across 500+ biomarkers, and 120Hz Lenis hardware-accelerated scroll physics.',
    highlightDeliverables: [
      { label: 'WebGL Engine', value: 'Three.js Fog Atmosphere' },
      { label: 'Kinematics', value: 'Interactive Arc Timeline' },
      { label: 'Clinical Depth', value: '500+ Biomarkers Mapped' },
      { label: 'Scroll Physics', value: 'Lenis 120Hz Smooth Scroll' }
    ],
    specs: [
      'Procedural Three.js WebGL fog atmosphere with zero-lag GPU shader render',
      'Interactive SVG circular arc timeline with synchronized rotational step triggers',
      'High-DPI clinical diagnostic telemetry console & multi-system recovery tracking',
      'Cleanroom legal decoupling & bank-grade zero-knowledge data architecture'
    ],
    techPills: ['Three.js', 'Lenis Scroll', 'SVG Arc Matrix', 'TailwindCSS', 'Vercel Edge'],
    rateText: 'Three.js + SVG Arc Kinematics + 120Hz Lenis',
    inquiryMessage: "Hi Gurdharam, I saw the BioPrac website. I want to build a similar interactive platform for my business.",
    internalCaseStudyUrl: '/services/3d-webgl-website-development',
    internalCaseStudyLabel: '3D WEBGL SPECS'
  },
  {
    id: 'neovrit',
    title: 'NEOVRIT // 3D Simulation & AI Engineering Studio',
    category: 'spatial-3d',
    categoryLabel: '3D SPATIAL & AI AGENCY',
    nicheRegion: 'India & Global',
    nicheTags: ['3D Simulation', 'Three.js GLTF Orbit', 'Lenis Physics'],
    tierBadge: 'ARCH: 3D GLTF & LENIS',
    tierColor: 'border-[#38bdf8]/60 bg-[#38bdf8]/10 text-[#38bdf8]',
    liveUrl: 'https://neovrit.vercel.app',
    displayUrl: 'neovrit.vercel.app',
    imageSrc: '/assets/showcase/neovrit-pc.webp',
    tagline: '"VR LIKE IT\'S REAL" — Unity, Maya, AI/LLM & Interactive Three.js WebGL',
    description: 'Cutting-edge agency web environment featuring an interactive Three.js GLTF model viewport with mouse-orbit physics, stacked card scroll choreography via Lenis, and real-time Supabase backend integrations.',
    highlightDeliverables: [
      { label: 'Interactive 3D', value: 'Three.js GLTF Orbit' },
      { label: 'Motion Physics', value: 'Lenis 120Hz Smooth Scroll' },
      { label: 'Studio Traction', value: '200+ 3D Assets Delivered' },
      { label: 'Telemetry', value: 'Supabase Real-Time' }
    ],
    specs: [
      'Interactive Three.js r128 GLTF model viewport with mouse orbit controls',
      'Sticky-stack layered scroll physics engineered with Lenis',
      'Live Supabase client telemetry & instant lead capture'
    ],
    techPills: ['Three.js', 'GLTF Loader', 'Lenis Scroll', 'Supabase', 'Vercel'],
    rateText: 'Three.js GLTF + Supabase Telemetry',
    inquiryMessage: "Hi Gurdharam, I want an interactive 3D website like NEOVRIT with Three.js and smooth scrolling.",
    internalCaseStudyUrl: '/case-studies/neovrit',
    internalCaseStudyLabel: 'NEOVRIT 3D SPECS'
  },
  {
    id: 'dreamheights',
    title: 'Dream Heights // Luxury Gated Residences (Bathinda)',
    category: 'spatial-3d',
    categoryLabel: 'ULTRA-LUXURY ARCHITECTURAL FLAGSHIP',
    nicheRegion: 'Bathinda, Punjab',
    nicheTags: ['Luxury Real Estate', 'Day/Night GLSL Engine', '2&3 BHK Penthouses'],
    tierBadge: 'ARCH: SPATIAL 3D FLAGSHIP',
    tierColor: 'border-[#d4a853] bg-[#d4a853]/20 text-[#d4a853]',
    liveUrl: 'https://dreamheights-source.vercel.app/',
    displayUrl: 'dreamheights-source.vercel.app',
    secondaryLiveUrl: 'https://framersite.vercel.app/',
    secondaryDisplayUrl: 'framersite.vercel.app',
    imageSrc: '/assets/showcase/dreamheights-pc.webp',
    tagline: '"A place to live — to return year after year." — 2 & 3 BHK Gated Residences',
    description: 'Premier gated luxury community on Malout-Badal Ring Road, Bathinda by Dream Land Promoters. Features bespoke 2 & 3 BHK residences, ground floor basements, penthouse duplexes, interactive Day/Night lighting atmosphere engine, saltwater pool, spa, jacuzzi, 24/7 security, difference cursor canvas, and custom Lenis + Barba smooth choreography.',
    highlightDeliverables: [
      { label: 'Residences', value: '2 & 3 BHK Gated Penthouses' },
      { label: 'Lighting Engine', value: 'Day / Night Atmosphere Switcher' },
      { label: 'Wellness Amenities', value: 'Saltwater Pool, Spa & Jacuzzi' },
      { label: 'Location', value: 'Ring Road, Bathinda' }
    ],
    specs: [
      'Interactive Day / Night lighting atmosphere switch with architectural pin hotspots',
      'Bespoke editorial typography (Bodoni Moda & Pinyon Script) with difference cursor canvas',
      'Lenis hardware-accelerated smooth scrolling with Barba page transition engine',
      'Integrated VIP call booking modal & direct WhatsApp lead acquisition funnel'
    ],
    techPills: ['Day/Night Engine', 'Lenis Scroll', 'Barba.js', 'Typekit / Bodoni', 'WebGL Pins', 'Framer 3D'],
    rateText: 'Day/Night WebGL Atmosphere + Barba/Lenis',
    inquiryMessage: "Hi Gurdharam, I want a luxury architectural flagship website like Dream Heights (dreamheights-source.vercel.app).",
    internalCaseStudyUrl: '/services/website-design-real-estate-builders',
    internalCaseStudyLabel: 'REAL ESTATE 3D VERTICAL'
  },
  {
    id: 'branders',
    title: 'Branders // Bespoke Automotive Atelier & Custom Tuning Studio',
    category: 'spatial-3d',
    categoryLabel: 'AWWWARDS-GRADE AUTOMOTIVE FLAGSHIP',
    nicheRegion: 'Global Automotive',
    nicheTags: ['Supercar Atelier', 'Forge Preloader', '120Hz Video-Blend'],
    tierBadge: 'ARCH: SPATIAL 3D FLAGSHIP',
    tierColor: 'border-[#d4a853] bg-[#d4a853]/20 text-[#d4a853]',
    liveUrl: 'https://branders-auto.vercel.app',
    displayUrl: 'branders-auto.vercel.app',
    imageSrc: '/assets/showcase/branders-pc.webp',
    tagline: '"For Those Who Refuse Ordinary" — Bespoke Styling & Performance Engineering',
    description: 'Interactive automotive showcase combining an orchestrated entrance sequence, continuous hero video-blend choreography, Lenis smooth scroll physics, and responsive shader viewports.',
    highlightDeliverables: [
      { label: 'Architecture', value: 'Automotive 3D Showcase' },
      { label: 'Entrance', value: 'Timed Video-Blend Gate' },
      { label: 'Motion Physics', value: '120Hz Lenis Kinetic Flow' },
      { label: 'Fleet Models', value: 'G-Wagon, GT3 RS, Defender' }
    ],
    specs: [
      'Orchestrated entrance preloader with seamless video-blend hero transition',
      'Hardware-accelerated kinetic typography scale and Lenis smooth scroll engine',
      'Direct high-ticket booking funnel for vehicle customization & tuning inquiries'
    ],
    techPills: ['Awwwards Grade', 'Video Blend', 'Lenis Scroll', 'TailwindCSS', 'WebGL 3D', 'Vercel Edge'],
    rateText: 'WebGL Shaders + Lenis 120Hz + Video Blend',
    inquiryMessage: "Hi Gurdharam, I reviewed the Branders automotive WebGL showcase (branders-auto.vercel.app) and wanted to connect on frontend engineering.",
    internalCaseStudyUrl: '/case-studies/branders',
    internalCaseStudyLabel: 'AUTOMOTIVE 3D CASE STUDY'
  },
  {
    id: 'solum-minerals',
    title: 'Solum Minerals // Bio-Agritech & Carbon Soil Micronutrients',
    category: 'spatial-3d',
    categoryLabel: 'BIO-AGRITECH 3D SHOWCASE',
    nicheRegion: 'USA & Global',
    nicheTags: ['Bio-Agritech', 'Staggered Preloader', 'Carbon Digital Twin'],
    tierBadge: 'ARCH: SPATIAL 3D FLAGSHIP',
    tierColor: 'border-[#d4a853] bg-[#d4a853]/20 text-[#d4a853]',
    liveUrl: 'https://solum-minerals.vercel.app',
    displayUrl: 'solum-minerals.vercel.app',
    imageSrc: '/assets/showcase/solum-minerals-pc.webp',
    tagline: '"Fertilizer, Reinvented. For Your Crops. For the Planet." — Carbon Capsule Micronutrients',
    description: 'Agricultural biotechnology digital twin showcase built with a 5-bar staggered preloader sequence, interactive Three.js canvas visualization, Splide carousel choreography, and responsive cross-device layout scaling.',
    highlightDeliverables: [
      { label: 'Architecture', value: 'Bio-Agritech 3D Spatial' },
      { label: 'Preloader', value: '5-Bar Staggered Transition' },
      { label: 'Motion Physics', value: 'Splide + Three.js WebGL' },
      { label: 'Technology', value: 'Carbon Capsule Tech' }
    ],
    specs: [
      'Interactive 5-bar staggered preloader with seamless brand reveal transition',
      'Bio-agriculture digital twin visualization & carbon capsule micronutrient telemetry',
      'Direct B2B distributor booking funnel & product spec routing'
    ],
    techPills: ['Splide.js', 'TailwindCSS', 'Three.js WebGL', 'Zero-CLS SSR', 'Vercel Edge'],
    rateText: 'Three.js Digital Twin + Splide + Staggered Reveal',
    inquiryMessage: "Hi Gurdharam, I reviewed the Solum Minerals WebGL showcase (solum-minerals.vercel.app) and wanted to connect on frontend engineering.",
    internalCaseStudyUrl: '/case-studies/solum-minerals',
    internalCaseStudyLabel: 'BIO-AGRITECH 3D CASE STUDY'
  },
  {
    id: 'gurdharam-hq',
    title: 'Gurdharam.com // Autonomous AI & Spatial Flagship',
    category: 'spatial-3d',
    categoryLabel: 'STUDIO HEADQUARTERS FLAGSHIP',
    nicheRegion: 'Global Studio HQ',
    nicheTags: ['AI Systems Engineering', 'Sub-500ms Voice AI', 'WebGL Particles'],
    tierBadge: 'ARCH: SPATIAL 3D FLAGSHIP',
    tierColor: 'border-[#d4a853] bg-[#d4a853]/20 text-[#d4a853]',
    liveUrl: 'https://www.gurdharam.com',
    displayUrl: 'gurdharam.com',
    imageSrc: '/assets/showcase/gurdharam-pc.webp',
    tagline: 'Procedural particle canvas, zero-latency WebRTC voice AI & offline enterprise ML',
    description: 'Studio headquarters platform engineered with custom WebGL particle canvas, full static SSR prerendering, sub-500ms voice pipelines, and 100/100 Core Web Vitals score.',
    highlightDeliverables: [
      { label: 'Performance', value: '100/100 Core Web Vitals' },
      { label: 'Track Record', value: '1+ Yr Exp, 20+ Clients' },
      { label: 'Voice AI Latency', value: '<500ms WebRTC Stream' },
      { label: 'Codebase', value: '100% Custom & Air-Gapped' }
    ],
    specs: [
      '100/100 Core Web Vitals score across desktop and mobile devices',
      'Procedural WebGL interactive particle canvas & dark mode cybernetic styling',
      'Sub-500ms real-time WebRTC voice AI telephony integration'
    ],
    techPills: ['React 19', 'Three.js / WebGL', 'TailwindCSS', 'SSR Prerender', 'Vercel Edge'],
    rateText: 'Day/Night WebGL Atmosphere + Barba/Lenis',
    inquiryMessage: "Hi Gurdharam, I reviewed your full-stack portfolio and WebGL builds at Gurdharam.com."
  },
  {
    id: 'doodhisaab',
    title: 'DoodhHisaab // Offline Dairy Ledger App',
    category: 'apps',
    categoryLabel: 'OFFLINE ENTERPRISE SUITE',
    nicheRegion: 'Punjab, India',
    nicheTags: ['Offline SQLite', 'Bluetooth ESC/POS', 'Dairy ERP'],
    tierBadge: 'CUSTOM ENTERPRISE',
    tierColor: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400',
    liveUrl: 'https://www.gurdharam.com/case-studies/doodhisaab',
    displayUrl: 'gurdharam.com/case-studies/doodhisaab',
    imageSrc: '/assets/portfolio/doodhisaab-screenshot.jpg',
    tagline: 'Zero-internet milk pricing matrix, shift ledgers & Bluetooth thermal printing',
    description: 'Industrial-grade offline dairy management application engineered for rural dairy centers across Punjab. Operates 100% locally in SQLite without cloud dependencies.',
    highlightDeliverables: [
      { label: 'Database', value: '100% Offline SQLite' },
      { label: 'Hardware', value: 'ESC/POS Bluetooth Thermal' },
      { label: 'Languages', value: 'Punjabi, Hindi, English' },
      { label: 'Target', value: 'Rural Collection Centers' }
    ],
    specs: [
      '100% offline local SQLite storage with automated FAT/SNF pricing',
      'Thermal receipt printer integration via Bluetooth ESC/POS (58mm/80mm)',
      'Multilingual interface in Punjabi (Gurmukhi), Hindi, and English'
    ],
    techPills: ['Flutter', 'Dart', 'SQLite', 'Bluetooth ESC/POS', 'Offline-First'],
    rateText: 'Custom Enterprise Quoting',
    inquiryMessage: "Hi Gurdharam, I want to discuss a custom offline app or software system like DoodhHisaab."
  },
  {
    id: 'fasaldoctor',
    title: 'FasalDoctor // On-Device Neural Diagnostics',
    category: 'apps',
    categoryLabel: 'ON-DEVICE ML & AGRI',
    nicheRegion: 'Punjab, India',
    nicheTags: ['Quantized Edge-AI', '85ms On-Device TFLite', 'Plant Pathology'],
    tierBadge: 'CUSTOM ENTERPRISE',
    tierColor: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400',
    liveUrl: 'https://www.gurdharam.com/case-studies/fasal-doctor',
    displayUrl: 'gurdharam.com/case-studies/fasal-doctor',
    imageSrc: '/assets/portfolio/fasal-doctor-screenshot.png',
    tagline: '85ms quantized edge-AI neural network for crop disease diagnosis',
    description: 'Edge-AI mobile diagnostic tool built for farmers in Punjab. Runs quantized MobileNet neural network models directly on budget Android phones in 85ms with voice remedies.',
    highlightDeliverables: [
      { label: 'Latency', value: '85ms On-Device Inference' },
      { label: 'Model', value: 'Quantized MobileNetV3' },
      { label: 'Accuracy', value: '30+ Regional Crop Diseases' },
      { label: 'Audio', value: 'Punjabi & Hindi Voice TTS' }
    ],
    specs: [
      'Quantized MobileNetV3 / TFLite models running locally at 45 FPS',
      'Identifies 30+ regional crop diseases with zero internet connection',
      'Voice-guided Punjabi & Hindi audio playback of organic and chemical cures'
    ],
    techPills: ['TensorFlow Lite', 'Flutter', 'Edge Computer Vision', 'Voice TTS'],
    rateText: 'Custom Enterprise Quoting',
    inquiryMessage: "Hi Gurdharam, I want to discuss a computer vision or on-device AI project like FasalDoctor."
  },
  {
    id: 'takemyinterview',
    title: 'TakeMyInterview.ai // Realtime Voice AI Agent',
    category: 'apps',
    categoryLabel: 'REALTIME VOICE AI',
    nicheRegion: 'Global Enterprise',
    nicheTags: ['WebRTC Audio Stream', 'Sub-500ms Voice Agent', 'Interactive Coding'],
    tierBadge: 'CUSTOM ENTERPRISE',
    tierColor: 'border-purple-500/40 bg-purple-500/15 text-purple-400',
    liveUrl: 'https://www.gurdharam.com/case-studies/takemyinterview-ai',
    displayUrl: 'gurdharam.com/case-studies/takemyinterview-ai',
    imageSrc: '/assets/portfolio/aiinterviewer.png',
    tagline: 'Sub-500ms real-time voice AI interview simulation with live code testing',
    description: 'Enterprise technical interview simulation platform featuring continuous real-time audio streams, natural speech interruptions, and automated rubric scoring.',
    highlightDeliverables: [
      { label: 'Voice Latency', value: '<500ms WebRTC Stream' },
      { label: 'Evaluation', value: 'Automated Rubric Scoring' },
      { label: 'Testing', value: 'In-Browser Code Execution' },
      { label: 'Speech Model', value: 'Whisper + Sarvam AI' }
    ],
    specs: [
      'Sub-500ms voice round-trip latency via streaming WebRTC audio',
      'Adaptive question generation tailored to candidate seniority',
      'Instant code execution sandbox & competency scorecards'
    ],
    techPills: ['WebRTC', 'FastAPI', 'Whisper STT', 'Sarvam Voice', 'React'],
    rateText: 'Custom Enterprise Quoting',
    inquiryMessage: "Hi Gurdharam, I want to discuss a voice AI or automated agent platform like TakeMyInterview.ai."
  }
];

const FAQS = [
  {
    q: 'Why custom SSR/SSG React & TypeScript instead of WordPress or page-builder themes?',
    a: 'Page-builder templates inject megabytes of unused JavaScript and blocking CSS. Building with custom React, TypeScript, and static pre-rendering (SSG) eliminates layout shifts (0.00 CLS), ships sub-500ms First Contentful Paint, and passes Core Web Vitals out of the box.'
  },
  {
    q: 'How are Three.js / WebGL 3D canvases kept smooth at 60–120 FPS on mobile devices?',
    a: 'We pair hardware-accelerated GPU transforms and Lenis scroll physics with compressed geometries (DRACO/GLTF), throttled particle densities, explicit prefers-reduced-motion fallbacks, and lazy canvas mounting only when sections enter the viewport.'
  },
  {
    q: 'How is technical SEO and structured metadata wired across production builds?',
    a: 'Every route ships pre-rendered static HTML with JSON-LD knowledge graph schema (Organization, Person, LocalBusiness, BreadcrumbList, FAQPage), canonical URLs, automated XML sitemaps, and direct Search Console / IndexNow synchronization.'
  },
  {
    q: 'Are automated quality checks run before shipping frontend releases?',
    a: 'Yes. Builds undergo TypeScript type checking, SSR bundle + static prerender validation, automated Playwright visual/scroll audits, and strict environment-secret separation before deployment to global edge CDNs.'
  }
];

export default function WebsitesShowcase() {
  const [activeShowcaseFilter, setActiveShowcaseFilter] = useState<'all' | 'business' | 'spatial-3d' | 'apps'>('all');
  const [highlightedTier, setHighlightedTier] = useState<string | null>(null);
  const [activeTierDemos, setActiveTierDemos] = useState<Record<string, number>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Web Architecture & Production Showcase | Gurdharam Jeet Singh";
  }, []);

  const filteredItems = activeShowcaseFilter === 'all' 
    ? SHOWCASE_ITEMS 
    : SHOWCASE_ITEMS.filter((item) => item.category === activeShowcaseFilter);

  const scrollToTier = (tierId: string) => {
    setHighlightedTier(tierId);
    const el = document.getElementById(tierId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#f0ede6] selection:bg-[#d4a853]/30 selection:text-white font-sans antialiased">
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="group flex items-center gap-2 font-mono text-xs tracking-wider text-[#9a958c] transition-colors hover:text-[#d4a853]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>[ RETURN TO HOME ]</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#9a958c]">
              <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>PRODUCTION WEB &amp; 3D SYSTEMS // 2026</span>
            </div>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white/5 border border-white/15 px-3 py-1.5 font-mono text-xs text-[#d4a853] hover:border-[#d4a853] transition-colors"
            >
              RESUME (PDF)
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 pt-20 pb-16 lg:pt-24 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,168,83,0.12),transparent_70%)]" />
        
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-4 py-1.5 font-mono text-xs text-[#d4a853]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>ENGINEERING ARCHITECTURE &amp; PRODUCTION SHOWCASE // 2026</span>
          </div>

          <h1 className="mb-6 font-['Syne'] text-[clamp(1.4rem,6.2vw,3.5rem)] font-extrabold uppercase tracking-tight text-white leading-[1.2]">
            Systems That Scale.<br />
            <span className="text-[#d4a853]">Web Architecture That Ships.</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#9a958c] sm:text-lg">
            Production React, TypeScript, and Three.js builds engineered with SSR/SSG pre-rendering, 0.00 CLS Core Web Vitals, and accessible UI architecture.
          </p>

          {/* Interactive Track Selector */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 max-w-3xl mx-auto backdrop-blur-md">
            <span className="font-mono text-[0.68rem] uppercase tracking-widest text-[#d4a853] block mb-2.5">
              // EXPLORE ARCHITECTURE STACKS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 font-mono text-xs">
              <button
                onClick={() => scrollToTier('basic-5k')}
                className="cursor-pointer rounded-lg border border-white/10 bg-white/5 p-2.5 text-left hover:border-[#d4a853] hover:text-[#d4a853] transition-all"
              >
                <div className="text-white font-bold">01 // Core Web</div>
                <div className="text-[0.65rem] text-[#9a958c]">React &amp; Zero-CLS SPA</div>
              </button>
              <button
                onClick={() => scrollToTier('basic-plus-7k')}
                className="cursor-pointer rounded-lg border border-[#d4a853] bg-[#d4a853]/15 p-2.5 text-left text-[#d4a853] transition-all shadow-[0_0_15px_rgba(212,168,83,0.15)]"
              >
                <div className="font-bold flex items-center justify-between">
                  <span>02 // Full-Stack SEO</span>
                  <Flame className="h-3 w-3 text-[#d4a853]" />
                </div>
                <div className="text-[0.65rem] text-[#d4a853]/80">SSG + JSON-LD Graph</div>
              </button>
              <button
                onClick={() => scrollToTier('interactive-12k')}
                className="cursor-pointer rounded-lg border border-white/10 bg-white/5 p-2.5 text-left hover:border-[#38bdf8] hover:text-[#38bdf8] transition-all"
              >
                <div className="text-white font-bold">03 // 3D WebGL</div>
                <div className="text-[0.65rem] text-[#9a958c]">Three.js &amp; Lenis 120Hz</div>
              </button>
              <button
                onClick={() => scrollToTier('flagship-20k')}
                className="cursor-pointer rounded-lg border border-white/10 bg-white/5 p-2.5 text-left hover:border-[#d4a853] hover:text-[#d4a853] transition-all"
              >
                <div className="text-white font-bold">04 // Spatial Twin</div>
                <div className="text-[0.65rem] text-[#9a958c]">GLSL &amp; 3D Environments</div>
              </button>
            </div>
          </div>

          {/* Core Engineering Benchmarks */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-[#f0ede6]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <Zap className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>0.00 CLS SSR / SSG Architecture</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <Check className="h-3.5 w-3.5 text-[#25D366]" />
              <span>98+ Core Web Vitals</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <Search className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span>JSON-LD Schema &amp; WCAG UI</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>TypeScript &amp; Playwright QA</span>
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 1: SYSTEM ARCHITECTURE TRACKS */}
      <section id="pricing" className="relative scroll-mt-20 border-b border-white/10 px-6 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
              // ARCHITECTURAL BLUEPRINTS &amp; STACK CAPABILITIES
            </span>
            <h2 className="mt-2 font-['Syne'] text-2xl sm:text-4xl font-extrabold text-white leading-snug">
              Production Web Systems &amp; Interactive Architectures
            </h2>
            <p className="mt-3 text-sm text-[#9a958c] max-w-xl mx-auto">
              Compare how frontend performance, SSR/SSG SEO graphs, and Three.js WebGL layers compose across shipped deployments.
            </p>
          </div>

          {/* 4 Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                id={tier.id}
                className={`relative flex flex-col justify-between rounded-2xl border ${
                  highlightedTier === tier.id 
                    ? 'border-[#d4a853] ring-2 ring-[#d4a853]/50 scale-[1.02]' 
                    : tier.accentBorder
                } ${tier.accentBg} p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1`}
              >
                {/* Badge if present */}
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className={`whitespace-nowrap rounded-full px-3 py-1 font-mono text-[0.65rem] font-extrabold tracking-wider ${tier.badgeColor} shadow-md`}>
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Tier Title & Price */}
                  <div className="mb-4">
                    <h3 className="font-['Syne'] text-xl font-bold text-white">
                      {tier.name}
                    </h3>
                    <div className="mt-1 inline-block rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[0.68rem] text-[#d4a853]">
                      {tier.highlightPill}
                    </div>
                    <p className="mt-2 font-mono text-xs text-[#9a958c] min-h-[32px]">
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Track Stack Label */}
                  <div className="mb-6 border-b border-white/10 pb-5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-['Syne'] text-3xl font-extrabold text-white">
                        Track {tier.price}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#d4a853]">
                        / {tier.priceUsd}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[0.7rem] text-[#25D366]">
                      <Clock className="h-3 w-3" />
                      <span>{tier.timeline}</span>
                    </div>
                  </div>

                  {/* Best For */}
                  <div className="mb-5 rounded-lg border border-white/5 bg-white/[0.02] p-3 text-xs">
                    <span className="font-mono text-[0.68rem] text-[#d4a853] block mb-1 uppercase tracking-wider font-semibold">
                      Best For:
                    </span>
                    <p className="text-[#9a958c] leading-relaxed">
                      {tier.bestFor}
                    </p>
                  </div>

                  {/* What's Included */}
                  <div className="mb-6 space-y-2.5">
                    <span className="font-mono text-[0.68rem] text-[#f0ede6] block uppercase tracking-wider font-semibold">
                      Included Architecture:
                    </span>
                    <ul className="space-y-2">
                      {tier.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs">
                          {feat.included ? (
                            <Check className="h-4 w-4 shrink-0 text-[#25D366] mt-0.5" />
                          ) : (
                            <X className="h-4 w-4 shrink-0 text-red-400/50 mt-0.5" />
                          )}
                          <span className={feat.included ? 'text-[#f0ede6]' : 'text-[#9a958c]/60 line-through'}>
                            {feat.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Real Client Example Proof */}
                  <div className="mb-6 rounded-xl border border-white/10 bg-black/40 p-3.5">
                    {tier.demos && tier.demos.length > 0 ? (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[0.62rem] uppercase tracking-wider text-[#d4a853]">
                            REAL PRODUCTION DEMOS ({tier.demos.length}):
                          </span>
                          <div className="flex items-center gap-1">
                            {tier.demos.map((d, dIdx) => {
                              const isActive = (activeTierDemos[tier.id] ?? 0) === dIdx;
                              return (
                                <button
                                  key={dIdx}
                                  type="button"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setActiveTierDemos(prev => ({ ...prev, [tier.id]: dIdx }));
                                  }}
                                  className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[0.6rem] transition-all ${
                                    isActive
                                      ? 'bg-[#d4a853] text-[#080808] font-bold shadow-[0_0_8px_rgba(212,168,83,0.3)]'
                                      : 'bg-white/5 text-[#9a958c] hover:bg-white/10 hover:text-white'
                                  }`}
                                >
                                  {d.shortLabel}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        {(() => {
                          const curDemo = tier.demos[activeTierDemos[tier.id] ?? 0];
                          return (
                            <>
                              <a 
                                href={curDemo.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="font-['Syne'] font-bold text-sm text-white hover:text-[#d4a853] flex items-center justify-between transition-colors"
                              >
                                <span className="flex items-center gap-1.5 truncate mr-1">
                                  <span>{curDemo.name}</span>
                                  <span className="text-[0.6rem] font-mono text-[#d4a853]/80 border border-[#d4a853]/30 rounded px-1.5 py-0.2 shrink-0">
                                    {curDemo.tag}
                                  </span>
                                </span>
                                <ExternalLink className="h-3 w-3 text-[#d4a853] shrink-0" />
                              </a>
                              <p className="mt-1 font-mono text-[0.68rem] text-[#9a958c] leading-normal min-h-[32px]">
                                {curDemo.note}
                              </p>
                            </>
                          );
                        })()}
                      </div>
                    ) : (
                      <>
                        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-[#d4a853] block mb-1">
                          REAL PRODUCTION EXAMPLE:
                        </span>
                        <a 
                          href={tier.exampleUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="font-['Syne'] font-bold text-sm text-white hover:text-[#d4a853] flex items-center gap-1.5 transition-colors"
                        >
                          <span>{tier.exampleName}</span>
                          <ExternalLink className="h-3 w-3 text-[#d4a853]" />
                        </a>
                        <p className="mt-1 font-mono text-[0.68rem] text-[#9a958c] leading-normal min-h-[32px]">
                          {tier.exampleNote}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Direct Demo / Architecture CTA */}
                <a
                  href={tier.exampleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center rounded-xl py-3 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    tier.id === 'basic-plus-7k' || tier.id === 'flagship-20k'
                      ? 'bg-[#d4a853] text-[#080808] hover:bg-white hover:shadow-[0_0_20px_rgba(212,168,83,0.35)]'
                      : 'border border-white/20 bg-white/5 text-white hover:border-[#d4a853] hover:text-[#d4a853]'
                  }`}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>EXPLORE LIVE SYSTEM</span>
                </a>

                {/* Deep Tier Specs Link */}
                <div className="mt-3 text-center">
                  <Link
                    to={
                      tier.id === 'basic-5k'
                        ? '/services/website-design-under-5000'
                        : tier.id === 'basic-plus-7k'
                        ? '/services/website-design-under-10000'
                        : tier.id === 'interactive-12k'
                        ? '/services/3d-webgl-website-development'
                        : '/services/luxury-3d-spatial-website-design'
                    }
                    className="inline-flex items-center gap-1 font-mono text-[0.68rem] text-[#9a958c] hover:text-[#d4a853] transition-colors"
                  >
                    <span>View {tier.name} Specs &amp; Architecture</span>
                    <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: SCANNABLE COMPARISON TABLE */}
      <section className="border-b border-white/10 px-6 py-16 bg-[#0a0a0a]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
              // FEATURE BREAKDOWN
            </span>
            <h2 className="mt-1 font-['Syne'] text-2xl font-bold text-white sm:text-3xl">
              Side-by-Side Architectural Comparison
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080808]">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02] font-mono">
                  <th className="p-4 text-[#9a958c]">FEATURE / ARCHITECTURE LAYER</th>
                  <th className="p-4 text-center text-white">TRACK 01<br/><span className="text-[#9a958c] text-[0.65rem]">CORE WEB</span></th>
                  <th className="p-4 text-center text-[#d4a853] bg-[#d4a853]/5">TRACK 02<br/><span className="text-[0.65rem]">SSR + SEO</span></th>
                  <th className="p-4 text-center text-[#38bdf8]">TRACK 03<br/><span className="text-[#9a958c] text-[0.65rem]">2D + 3D WEBGL</span></th>
                  <th className="p-4 text-center text-[#d4a853]">TRACK 04<br/><span className="text-[#9a958c] text-[0.65rem]">SPATIAL TWIN</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-[0.75rem]">
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Performance / Motion Target</td>
                  <td className="p-4 text-center text-[#9a958c]">&lt;500ms FCP</td>
                  <td className="p-4 text-center text-[#d4a853] bg-[#d4a853]/5 font-bold">98+ Lighthouse</td>
                  <td className="p-4 text-center text-[#9a958c]">60–120 FPS WebGL</td>
                  <td className="p-4 text-center text-[#d4a853] font-bold">Multi-Scene 120Hz</td>
                </tr>
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Responsive Mobile + Desktop</td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366] bg-[#d4a853]/5"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Free Edge CDN Hosting (₹0/mo)</td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366] bg-[#d4a853]/5"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Google Search Console (GSC) API Fast-Indexing</td>
                  <td className="p-4 text-center text-red-400/50"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366] bg-[#d4a853]/5 font-bold"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Google LocalBusiness Schema Markup</td>
                  <td className="p-4 text-center text-red-400/50"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366] bg-[#d4a853]/5 font-bold"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Three.js / WebGL 3D Model Canvas</td>
                  <td className="p-4 text-center text-red-400/50"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-red-400/50 bg-[#d4a853]/5"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#38bdf8] font-bold">Single GLTF Viewport</td>
                  <td className="p-4 text-center text-[#d4a853] font-bold">Multi-Scene Spatial</td>
                </tr>
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Kinetic Lenis Smooth Scroll</td>
                  <td className="p-4 text-center text-red-400/50"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-red-400/50 bg-[#d4a853]/5"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#25D366]"><Check className="h-4 w-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Custom GLSL Shaders &amp; Transitions</td>
                  <td className="p-4 text-center text-red-400/50"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-red-400/50 bg-[#d4a853]/5"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-red-400/50"><X className="h-4 w-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#d4a853] font-bold"><Check className="h-4 w-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-sans font-medium text-white">Real-World Production Proof</td>
                  <td className="p-4 text-center text-[#9a958c]">Kirat Interior (Core)</td>
                  <td className="p-4 text-center text-[#d4a853] bg-[#d4a853]/5 font-bold">Kirat Interior (Live)</td>
                  <td className="p-4 text-center text-[#38bdf8]">BioPrac &amp; NEOVRIT</td>
                  <td className="p-4 text-center text-[#d4a853] font-bold">Dream Heights, Branders &amp; Solum</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 3: VISUAL CLIENT SHOWCASE (ADELT.IO EDITORIAL STYLE) */}
      <section id="showcase" className="relative scroll-mt-20 px-6 py-20 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
                // PRODUCTION SHOWCASE &amp; VERIFIED CASES
              </span>
              <h2 className="mt-2 font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Featured Cases
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#9a958c] max-w-xl">
                Explore production builds engineered for commercial conversion, architectural 3D spatial immersion, and Google search dominance.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              <button
                onClick={() => setActiveShowcaseFilter('all')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 transition-all ${
                  activeShowcaseFilter === 'all'
                    ? 'border border-[#d4a853] bg-[#d4a853]/15 font-semibold text-[#d4a853]'
                    : 'border border-white/10 bg-white/5 text-[#9a958c] hover:border-white/20 hover:text-white'
                }`}
              >
                ALL PROJECTS ({SHOWCASE_ITEMS.length})
              </button>
              <button
                onClick={() => setActiveShowcaseFilter('business')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 transition-all ${
                  activeShowcaseFilter === 'business'
                    ? 'border border-[#d4a853] bg-[#d4a853]/15 font-semibold text-[#d4a853]'
                    : 'border border-white/10 bg-white/5 text-[#9a958c] hover:border-white/20 hover:text-white'
                }`}
              >
                WEB &amp; FULL-STACK PLATFORMS
              </button>
              <button
                onClick={() => setActiveShowcaseFilter('spatial-3d')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 transition-all ${
                  activeShowcaseFilter === 'spatial-3d'
                    ? 'border border-[#d4a853] bg-[#d4a853]/15 font-semibold text-[#d4a853]'
                    : 'border border-white/10 bg-white/5 text-[#9a958c] hover:border-white/20 hover:text-white'
                }`}
              >
                3D WEBGL SPATIAL SYSTEMS
              </button>
              <button
                onClick={() => setActiveShowcaseFilter('apps')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 transition-all ${
                  activeShowcaseFilter === 'apps'
                    ? 'border border-[#d4a853] bg-[#d4a853]/15 font-semibold text-[#d4a853]'
                    : 'border border-white/10 bg-white/5 text-[#9a958c] hover:border-white/20 hover:text-white'
                }`}
              >
                ENTERPRISE APPS & AI
              </button>
            </div>
          </div>

          {/* Adelt.io Style Case Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#0d0d0d] p-6 lg:p-7 backdrop-blur-md transition-all duration-500 hover:border-white/25 hover:bg-[#121212] hover:shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
              >
                <div>
                  {/* Top Bar: Region / Category & Tier Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[0.65rem] tracking-wider text-[#9a958c]">
                      {item.categoryLabel}
                    </span>
                    <span className={`rounded-full border px-3 py-1 font-mono text-[0.65rem] font-bold ${item.tierColor}`}>
                      {item.tierBadge}
                    </span>
                  </div>

                  {/* Visual Preview Shell (Adelt Thumbnail Style) */}
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mb-6 block overflow-hidden rounded-2xl border border-white/10 bg-[#050505] shadow-2xl transition-transform duration-500 aspect-[16/10] w-full"
                  >
                    {/* Floating URL Badge */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/80 px-3 py-1 font-mono text-[0.62rem] text-white/90 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] animate-pulse" />
                      <span>https://{item.displayUrl}</span>
                    </div>

                    {/* Image with Adelt-style Zoom on Hover */}
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-500" />

                    {/* Floating Hover Visit Pill (Bottom-Right) */}
                    <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-white text-black px-3.5 py-1.5 font-bold text-xs opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
                      <span>Visit Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </a>

                  {/* Title & Signature Adelt Niche Line */}
                  <h3 className="font-['Syne'] text-2xl font-bold tracking-tight text-white group-hover:text-[#d4a853] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {/* Adelt.io Niche Tagline: Region – Tag 1, Tag 2 */}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm text-[#9a958c]">
                    <span className="text-white font-medium">{item.nicheRegion || 'Production'}</span>
                    <span className="text-white/40">–</span>
                    <span className="text-[#d4a853]">{item.nicheTags ? item.nicheTags.join(', ') : item.categoryLabel}</span>
                  </div>

                  <p className="mt-2 font-mono text-xs text-[#d4a853]/90 italic">
                    &ldquo;{item.tagline.replace(/^"|"$/g, '')}&rdquo;
                  </p>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#9a958c] line-clamp-3">
                    {item.description}
                  </p>

                  {/* Key Highlights Deliverables Box */}
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                    {item.highlightDeliverables.map((d, dIdx) => (
                      <div key={dIdx} className="font-mono text-[0.68rem]">
                        <span className="text-[#9a958c] block">{d.label}:</span>
                        <strong className="text-white font-medium">{d.value}</strong>
                      </div>
                    ))}
                  </div>

                  {/* Bullet Specs */}
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-[#f0ede6]">
                    {item.specs.map((spec, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a853]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.techPills.map((p, pIdx) => (
                      <span
                        key={pIdx}
                        className="rounded-md border border-white/5 bg-white/5 px-2.5 py-0.5 font-mono text-[0.65rem] text-[#9a958c]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-6 border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="font-mono text-xs text-[#d4a853]">
                    Rate: <strong className="text-white">{item.rateText}</strong>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-white transition-colors hover:border-[#d4a853] hover:text-[#d4a853]"
                    >
                      <span>VISIT LIVE</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {item.secondaryLiveUrl && (
                      <a
                        href={item.secondaryLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-2 font-mono text-xs text-[#d4a853] transition-colors hover:bg-[#d4a853] hover:text-[#080808]"
                        title="View Framer 3D Architectural Site"
                      >
                        <span>FRAMER 3D</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {item.internalCaseStudyUrl && (
                      <Link
                        to={item.internalCaseStudyUrl}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-[#d4a853] transition-colors hover:border-[#d4a853] hover:text-white"
                        title={item.internalCaseStudyLabel}
                      >
                        <span>{item.internalCaseStudyLabel}</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <a
                      href={getWhatsAppUrl(item.inquiryMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#d4a853] px-3.5 py-2 font-mono text-xs font-bold text-[#080808] transition-all hover:bg-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>DISCUSS ARCHITECTURE</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: STRAIGHTFORWARD FAQS */}
      <section className="border-b border-white/10 px-6 py-20 bg-[#080808]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
              // FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="mt-2 font-['Syne'] text-3xl font-extrabold text-white">
              Everything You Need to Know Before Starting
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-6 backdrop-blur-sm"
              >
                <h3 className="font-['Syne'] text-base font-bold text-white sm:text-lg flex items-start gap-3">
                  <span className="font-mono text-xs text-[#d4a853] shrink-0 mt-1">0{idx + 1}.</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#9a958c] pl-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DIRECT ENGINEERING CONTACT & RESUME CALLOUT */}
      <section className="px-6 py-20 bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#d4a853]/40 bg-[#14120e] p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#d4a853]/10 blur-3xl" />
          
          <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
            // TECHNICAL WALKTHROUGHS &amp; HIRING INQUIRIES
          </span>
          <h2 className="mt-3 font-['Syne'] text-3xl font-extrabold text-white sm:text-4xl">
            Need Full-Stack Engineering or 3D Web Architecture?
          </h2>
          <p className="mt-3 text-sm text-[#9a958c] max-w-xl mx-auto">
            Connect directly with Gurdharam Jeet Singh for engineering roles, architecture reviews, or custom full-stack builds.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsAppUrl("Hi Gurdharam, I explored your gurdharam.com/websites production showcase and would like to connect.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 font-mono text-xs font-bold text-black transition-all hover:bg-white hover:shadow-[0_0_25px_rgba(37,211,102,0.4)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>CHAT ON WHATSAPP (+91 90411 72159)</span>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 font-mono text-xs font-semibold text-white hover:border-white/40 transition-colors"
            >
              <span>DOWNLOAD RESUME (PDF)</span>
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Global Studio Footer */}
      <Footer />
    </div>
  );
}
