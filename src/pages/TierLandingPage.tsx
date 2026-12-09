import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
  Flame, 
  Cpu, 
  Clock, 
  Layers,
  Globe,
  Award,
  CheckCircle2
} from 'lucide-react';
import Footer from '../components/ui/footer';
import { getWhatsAppUrl } from '../lib/whatsapp';

export type TierKey = 'basic-5k' | 'basic-plus-7k' | 'interactive-12k' | 'flagship-20k';

interface TierConfig {
  key: TierKey;
  path: string;
  alternatePath: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  badgeColor: string;
  h1Line1: string;
  h1Highlight: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  timeline: string;
  bestFor: string;
  highlightPill: string;
  accentBorder: string;
  accentBg: string;
  whatsappMessage: string;
  features: { title: string; included: boolean; detail?: string }[];
  deepFeatures: { icon: string; title: string; desc: string; stat: string }[];
  example: {
    title: string;
    displayUrl: string;
    liveUrl: string;
    secondaryUrl?: string;
    secondaryLabel?: string;
    tertiaryUrl?: string;
    tertiaryLabel?: string;
    imageSrc: string;
    tagline: string;
    description: string;
    deliverables: { label: string; value: string }[];
    specs: string[];
    rateText: string;
  };
  faqs: { q: string; a: string }[];
}

const TIER_CONFIGS: Record<TierKey, TierConfig> = {
  'basic-5k': {
    key: 'basic-5k',
    path: '/services/website-design-under-5000',
    alternatePath: '/websites/under-5000',
    title: 'Core Web System Architecture',
    metaTitle: 'Core Web System Architecture | Gurdharam Jeet Singh',
    metaDescription: 'Hand-coded React & TypeScript SSR/SSG web architecture with edge CDN deployment, strict accessibility, and zero-CLS responsiveness.',
    badge: 'TRACK 01 // CORE WEB SYSTEM ARCHITECTURE',
    badgeColor: 'border-white/20 bg-white/10 text-[#f0ede6]',
    h1Line1: 'Core Web Systems.',
    h1Highlight: 'Hand-Coded React & Zero-CLS.',
    subtitle: 'Minimal, high-speed responsive frontend engineering built with modular TypeScript, semantic accessibility, and immutable Vercel Edge CDN caching.',
    price: 'Track 01',
    timeline: 'Core Frontend',
    bestFor: 'Responsive product landing architectures, editorial brand showcases, and low-latency edge deployments requiring sub-second mobile load.',
    highlightPill: 'Core Frontend System',
    accentBorder: 'border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.08)]',
    accentBg: 'bg-[#111111]/95',
    whatsappMessage: "Hi Gurdharam, I reviewed your Core Web System Architecture (Kirat Interior) and wanted to connect on engineering.",
    features: [
      { title: 'Responsive Mobile & Desktop UI (React + TypeScript)', included: true },
      { title: 'Global Edge CDN Deployment & Immutable Asset Caching', included: true },
      { title: 'Accessible Keyboard CTAs & Direct Contact Routing', included: true },
      { title: 'Custom Domain, Strict CSP & TLS Security Headers', included: true },
      { title: 'Structured Typography & Modular Design Tokens', included: true },
      { title: 'Google Search Console (GSC) API Indexing', included: false, detail: 'Covered in Track 02' },
      { title: 'JSON-LD LocalBusiness & Knowledge Graph', included: false, detail: 'Covered in Track 02' },
      { title: 'Interactive 3D WebGL Model Viewport', included: false, detail: 'Covered in Track 03' },
    ],
    deepFeatures: [
      {
        icon: 'zap',
        title: 'Zero-Bloat Static Delivery Pipeline',
        desc: 'Automated Vite build and static asset optimization delivering sub-second First Contentful Paint with zero third-party CMS runtime overhead.',
        stat: '< 1s FCP'
      },
      {
        icon: 'globe',
        title: 'Global Edge CDN Infrastructure',
        desc: 'Deployed across global edge POPs with deterministic cache invalidation, immutable hashed assets, and clean TLS routing.',
        stat: 'Edge CDN'
      },
      {
        icon: 'code',
        title: '100% Typed React & Tailwind',
        desc: 'Clean, maintainable React + TypeScript components free of heavy plugin bloat and third-party page builders.',
        stat: '99/100 Speed'
      },
      {
        icon: 'message',
        title: 'Event-Tracked Contact Routing',
        desc: 'Accessible direct WhatsApp, Email, and form routing with low-latency serverless verification.',
        stat: 'Accessible UI'
      }
    ],
    example: {
      title: 'Kirat Interior // Core Production Showcase',
      displayUrl: 'kiratinterior.com',
      liveUrl: 'https://www.kiratinterior.com/',
      imageSrc: '/assets/showcase/kirat-interior-pc.webp',
      tagline: 'Responsive editorial UI & Express/MongoDB backend',
      description: 'Clean responsive flagship built with modular CSS, warm editorial typography, high-res optimized asset pipelines, and Node.js backend inquiry routing.',
      deliverables: [
        { label: 'Frontend', value: 'Modular HTML / TS' },
        { label: 'Hosting', value: 'Vercel Edge CDN' },
        { label: 'Performance', value: '99/100 Mobile Speed' },
        { label: 'Backend', value: 'Node + MongoDB' }
      ],
      specs: [
        'Responsive mobile-first layout tested across desktop and mobile viewports',
        'Custom domain routing with automated HTTPS TLS encryption',
        'Clean source ownership in GitHub (kinverylong-ai/kirat-interior)'
      ],
      rateText: 'Track 01'
    },
    faqs: [
      {
        q: 'Why build custom React & static builds instead of CMS templates?',
        a: 'Hand-coded React and Vite builds eliminate bloated DOM trees, render-blocking scripts, and plugin vulnerabilities, achieving consistent 99+ Lighthouse performance.'
      },
      {
        q: 'How is global Edge latency kept under 100ms?',
        a: 'Pre-rendered HTML and hashed Vite chunks are served directly from Vercel Edge nodes with immutable caching headers.'
      },
      {
        q: 'How is mobile responsiveness verified across devices?',
        a: 'Automated Playwright scripts validate viewport overflow, LCP, and typography contrast across mobile, tablet, and desktop breakpoints.'
      },
      {
        q: 'Where can I inspect the codebase architecture?',
        a: 'Source snapshots and full architectural documentation are publicly available at github.com/kinverylong-ai and on the /websites showcase.'
      }
    ]
  },

  'basic-plus-7k': {
    key: 'basic-plus-7k',
    path: '/services/website-design-under-10000',
    alternatePath: '/websites/under-10000',
    title: 'Full-Stack + Technical SEO Engine',
    metaTitle: 'Full-Stack + Technical SEO Engine | Gurdharam Jeet Singh',
    metaDescription: 'Pre-rendered SSR/SSG web architecture with automated Google Search Console API indexing, JSON-LD knowledge graph, and 0.00 CLS.',
    badge: 'TRACK 02 // FULL-STACK + TECHNICAL SEO',
    badgeColor: 'border-[#d4a853] bg-[#d4a853]/20 text-[#d4a853]',
    h1Line1: 'Full-Stack + Technical SEO.',
    h1Highlight: 'SSR Prerendering & Schema Graph.',
    subtitle: 'Engineered with automated Google Search Console API indexing pipelines, complete JSON-LD structured graphs, SSR/SSG hydration, and 0.00 CLS.',
    price: 'Track 02',
    timeline: 'SSR + Indexing',
    bestFor: 'Content-rich platforms and full-stack apps demanding instant crawlability, rich search graph metadata, and zero layout shift.',
    highlightPill: 'SSR + Technical SEO',
    accentBorder: 'border-[#d4a853] shadow-[0_0_40px_rgba(212,168,83,0.22)]',
    accentBg: 'bg-[#15130f]/95',
    whatsappMessage: "Hi Gurdharam, I reviewed your Full-Stack + Technical SEO architecture (Kirat Interior) and wanted to discuss engineering.",
    features: [
      { title: 'Everything in Core Web System (Track 01)', included: true },
      { title: 'Google Search Console (GSC) API & IndexNow Sync', included: true, detail: 'Automated scriptable submission' },
      { title: 'Complete JSON-LD Schema & Breadcrumb Graph', included: true, detail: 'Structured search metadata' },
      { title: 'SSR / SSG Prerendering Zero-Flicker Hydration', included: true, detail: 'Fast TTFB worldwide' },
      { title: 'Semantic HTML5 & WCAG Contrast Verification', included: true },
      { title: '98+ Google Lighthouse Performance & Zero-CLS', included: true },
      { title: 'Interactive 3D WebGL Model Viewport', included: false, detail: 'Covered in Track 03' },
      { title: 'Multi-Scene GLSL Spatial Walkthrough', included: false, detail: 'Covered in Track 04' },
    ],
    deepFeatures: [
      {
        icon: 'search',
        title: 'Programmatic IndexNow & Sitemap Pipeline',
        desc: 'Automated build hooks validate route metadata and notify search engines via IndexNow and clean XML sitemaps on deploy.',
        stat: 'Automated Sync'
      },
      {
        icon: 'globe',
        title: 'Complete JSON-LD Schema Graph',
        desc: 'Structured Person, SoftwareApplication, Organization, and BreadcrumbList schema verified in static HTML prior to hydration.',
        stat: 'Schema.org'
      },
      {
        icon: 'zap',
        title: 'Sub-1s Core Web Vitals & Zero-CLS',
        desc: 'Static SSR prerendering achieves 0.00 Cumulative Layout Shift with font display swap and explicit media dimension locking.',
        stat: '98+ Score'
      },
      {
        icon: 'award',
        title: 'Deterministic Route Pre-Rendering',
        desc: 'Custom Vite SSR prerender pipeline generates static indexable HTML for every route before edge deployment.',
        stat: 'SSR + SSG'
      }
    ],
    example: {
      title: 'Kirat Interior // Production Full-Stack + SEO Build',
      displayUrl: 'kiratinterior.com',
      liveUrl: 'https://www.kiratinterior.com/',
      imageSrc: '/assets/showcase/kirat-interior-pc.webp',
      tagline: 'Node.js, Express 5, MongoDB & automated SEO pipeline',
      description: 'Full-stack Express 5 and MongoDB Atlas web application with bcrypt admin authentication, LocalBusiness JSON-LD graphs, and static SEO route generation.',
      deliverables: [
        { label: 'Backend Stack', value: 'Node + Express + Mongo' },
        { label: 'SEO Engine', value: 'JSON-LD + IndexNow' },
        { label: 'Source Repo', value: 'kinverylong-ai/kirat-interior' },
        { label: 'Vitals Score', value: '99/100 Performance' }
      ],
      specs: [
        'Serverless Express + Mongoose REST API with admin content management',
        'Structured JSON-LD schema and fast static pre-rendered routes',
        '99/100 Core Web Vitals score across mobile and desktop audits'
      ],
      rateText: 'Track 02'
    },
    faqs: [
      {
        q: 'How is SSR pre-rendering combined with Vite React SPA?',
        a: 'Vite compiles both client bundles and an SSR server entry, executing a deterministic Node prerender step that injects rendered markup and JSON-LD directly into static HTML files.'
      },
      {
        q: 'How does programmatic Google Search Console API indexing work?',
        a: 'Deploy scripts authenticate via OAuth2 service accounts to ping Google Indexing and sitemap endpoints whenever new routes ship.'
      },
      {
        q: 'How is 0.00 CLS maintained across dynamic components?',
        a: 'Above-the-fold typography uses preloaded font fallbacks, locked aspect-ratio containers, and GPU-composited transforms only.'
      },
      {
        q: 'Can this backend run on Express, MongoDB, or PostgreSQL?',
        a: 'Yes — Kirat Interior runs serverless Express + MongoDB on Vercel, while EduCore uses pooled PostgreSQL/MariaDB.'
      }
    ]
  },

  'interactive-12k': {
    key: 'interactive-12k',
    path: '/services/3d-webgl-website-development',
    alternatePath: '/websites/interactive-3d',
    title: '3D WebGL & Kinetic Arc Engineering',
    metaTitle: '3D WebGL & Kinetic Arc Engineering | Gurdharam Jeet Singh',
    metaDescription: 'Interactive Three.js WebGL applications featuring procedural GPU fog shaders, SVG arc kinematics, and 120Hz Lenis scroll physics.',
    badge: 'TRACK 03 // THREE.JS WEBGL & KINETIC ARC MOTION',
    badgeColor: 'border-[#38bdf8] bg-[#38bdf8]/20 text-[#38bdf8]',
    h1Line1: '3D WebGL & Kinetic Arc.',
    h1Highlight: 'GPU Shaders & Telemetry UI.',
    subtitle: 'Interactive Three.js WebGL environments featuring procedural fog shaders, SVG circular arc kinematics, 120Hz Lenis scroll physics, and data consoles.',
    price: 'Track 03',
    timeline: 'Three.js + WebGL',
    bestFor: 'Technical telemetry platforms, interactive data visualizers, and product engineering interfaces requiring smooth WebGL depth.',
    highlightPill: 'Three.js WebGL & Kinetic Arc',
    accentBorder: 'border-[#38bdf8] shadow-[0_0_40px_rgba(56,189,248,0.2)]',
    accentBg: 'bg-[#0b161b]/95',
    whatsappMessage: "Hi Gurdharam, I reviewed your 3D WebGL architecture (BioPrac / NEOVRIT) and wanted to connect on frontend engineering.",
    features: [
      { title: 'Everything in Full-Stack + SEO (Track 02)', included: true },
      { title: 'Three.js / WebGL Fog Atmosphere & 3D Canvas', included: true, detail: 'Procedural GPU shader render' },
      { title: 'Interactive SVG Circular Arc Kinematics', included: true, detail: 'Scroll-linked choreography' },
      { title: 'Lenis Hardware-Accelerated Smooth Scroll', included: true, detail: '60–120Hz composite physics' },
      { title: 'Clinical & Technical Telemetry Dashboards', included: true, detail: 'Dynamic tabs & data matrices' },
      { title: 'Reduced-Motion Fallbacks & Responsive DPR', included: true },
      { title: 'Real-time Express / Webhook Routing', included: true },
      { title: 'Multi-Scene Architectural Spatial Twin', included: false, detail: 'Covered in Track 04' },
    ],
    deepFeatures: [
      {
        icon: 'cpu',
        title: 'Procedural Three.js WebGL Shader Render',
        desc: 'GPU-accelerated canvas render loops with dynamic DPR scaling, RAF throttling, and zero-lag particle/fog choreography.',
        stat: '60–120 FPS'
      },
      {
        icon: 'layers',
        title: 'Interactive SVG Circular Arc Kinematics',
        desc: 'Rotational step-triggered timeline choreography mapping complex workflows and multi-step states cleanly.',
        stat: 'Kinetic Arc'
      },
      {
        icon: 'zap',
        title: 'Lenis Smooth Scroll Physics',
        desc: 'Scroll interpolation synchronized with sticky viewport sections, kinetic typography, and interactive 3D rotations.',
        stat: 'Zero-Jank Scroll'
      },
      {
        icon: 'globe',
        title: 'High-DPI Telemetry Console UI',
        desc: 'Interactive metric tabs, filterable state matrices, and responsive diagnostic dashboards built in modular React/JS.',
        stat: '500+ Metrics'
      }
    ],
    example: {
      title: 'BioPrac // Clinical WebGL & Telemetry Console',
      displayUrl: 'bioprac.vercel.app',
      liveUrl: 'https://bioprac.vercel.app',
      imageSrc: '/assets/showcase/bioprac-pc.webp',
      tagline: 'Interactive SVG kinematics, Three.js shaders & biomarker matrix',
      description: 'Interactive diagnostics platform featuring circular arc timeline choreography, Three.js WebGL fog atmosphere, split-type kinetic typography, high-DPI telemetry console UI, and 500+ filterable metrics.',
      deliverables: [
        { label: 'WebGL Engine', value: 'Three.js Fog Atmosphere' },
        { label: 'Kinematics', value: 'Interactive Arc Timeline' },
        { label: 'Data Layer', value: '500+ Biomarkers Mapped' },
        { label: 'Source Repo', value: 'kinverylong-ai/bioprac' }
      ],
      specs: [
        'Procedural Three.js WebGL fog atmosphere with clamped DPR scaling',
        'Interactive SVG circular arc timeline with synchronized step triggers',
        'High-DPI clinical telemetry UI & multi-tab filtering'
      ],
      rateText: 'Track 03'
    },
    faqs: [
      {
        q: 'How does Three.js maintain 60 FPS across mobile devices?',
        a: 'Canvas renderers cap devicePixelRatio, pause offscreen animation frames via IntersectionObserver, and dispose WebGL geometries cleanly on unmount.'
      },
      {
        q: 'Why use procedural WebGL shaders instead of heavy background videos?',
        a: 'Procedural shaders execute in under 150KB of code with zero buffering, instant load times, and interactive pointer responsiveness.'
      },
      {
        q: 'What production codebases demonstrate this architecture?',
        a: 'Explore BioPrac (bioprac.vercel.app) and NEOVRIT (neovrit.vercel.app) along with open source snapshots on github.com/kinverylong-ai.'
      }
    ]
  },

  'flagship-20k': {
    key: 'flagship-20k',
    path: '/services/luxury-3d-spatial-website-design',
    alternatePath: '/websites/spatial-flagship',
    title: '3D Spatial Digital Twin Engineering',
    metaTitle: '3D Spatial Digital Twin Engineering | Gurdharam Jeet Singh',
    metaDescription: 'Multi-scene Three.js & GLSL spatial web engineering: Day/Night lighting engines, camera walkthroughs, NestJS backends & zero-CLS SSR.',
    badge: 'TRACK 04 // SPATIAL 3D DIGITAL TWIN ARCHITECTURE',
    badgeColor: 'border-[#d4a853] bg-gradient-to-r from-[#d4a853]/20 to-[#e6c07b]/20 text-[#d4a853]',
    h1Line1: 'Spatial 3D Web Systems.',
    h1Highlight: 'Architectural Digital Twins.',
    subtitle: 'Full-stack Three.js, React, NestJS & WebGL spatial web systems featuring interactive Day/Night lighting engines, hotspot camera paths, and Playwright QA.',
    price: 'Track 04',
    timeline: 'Spatial 3D Stack',
    bestFor: 'Architectural digital twins, spatial WebGL interfaces, custom Camera Kit AR viewers, and full-stack TypeScript/NestJS applications.',
    highlightPill: 'Spatial 3D Architecture',
    accentBorder: 'border-[#d4a853] shadow-[0_0_45px_rgba(212,168,83,0.25)]',
    accentBg: 'bg-[#18140c]/95',
    whatsappMessage: "Hi Gurdharam, I reviewed your Spatial 3D Digital Twin architecture (Dream Heights / Branders / Solum / NestEstate) and wanted to connect.",
    features: [
      { title: 'Full Three.js / React / Framer Spatial Architecture', included: true },
      { title: 'Interactive Camera Paths & State Transitions', included: true },
      { title: '3D Architectural Hotspot Projection (screenPos)', included: true, detail: 'Interactive pin explorer' },
      { title: 'Custom Procedural GLSL & Day/Night Shaders', included: true },
      { title: 'NestJS + TypeScript Backend Telemetry Modules', included: true },
      { title: 'Full Search Console Indexing & Schema Graph', included: true },
      { title: 'Full SSR / SSG Prerendered Zero-Flicker Shell', included: true },
      { title: 'Automated Playwright Visual & Scroll Verification', included: true },
    ],
    deepFeatures: [
      {
        icon: 'layers',
        title: 'Full Three.js Spatial Digital Twin',
        desc: 'Interactive 3D architectural scenes with world-to-screen projected hotspots, floorplan drilldowns, and smooth orbital controls.',
        stat: 'Spatial Twin'
      },
      {
        icon: 'cpu',
        title: 'Interactive Day / Night Lighting Engine',
        desc: 'Real-time shader & lighting presets (Daylight, GoldenHour, BlueHour, Nocturne) with material finish switchers.',
        stat: 'Day/Night GLSL'
      },
      {
        icon: 'zap',
        title: '60–120 FPS Camera Choreography',
        desc: 'Bounded camera lerps engineered with Lenis scroll physics and Barba/Framer transitions for smooth continuous motion.',
        stat: 'Fluid Motion'
      },
      {
        icon: 'award',
        title: 'NestJS & TypeScript Full-Stack Backing',
        desc: 'Production REST API modules (NestEstate / Aetheris) handling dynamic valuations, unit inventories, and telemetry.',
        stat: 'NestJS + Three'
      }
    ],
    example: {
      title: 'Dream Heights, Branders & Solum Minerals',
      displayUrl: 'dreamheights-source.vercel.app',
      liveUrl: 'https://dreamheights-source.vercel.app/',
      secondaryUrl: 'https://branders-auto.vercel.app',
      secondaryLabel: 'BRANDERS 3D LIVE',
      tertiaryUrl: 'https://solum-minerals.vercel.app',
      tertiaryLabel: 'SOLUM MINERALS 3D LIVE',
      imageSrc: '/assets/showcase/dreamheights-pc.webp',
      tagline: 'Three.js spatial digital twins, Framer 3D, and custom GLSL pipelines',
      description: 'Flagship spatial engineering builds spanning Dream Heights (interactive Day/Night atmosphere engine and Lenis/Framer choreography), Branders (custom Forge progress preloader and 4K blend streams), Solum Minerals (scroll-driven WebGL visual storytelling), plus open TypeScript codebases (dreamheights-3d, nest-estate, aetheris-3d-realestate).',
      deliverables: [
        { label: 'Frontend', value: 'React + Three.js + Lenis' },
        { label: 'Lighting Engine', value: 'Day / Night Presets' },
        { label: 'Backend', value: 'NestJS / Vercel Edge' },
        { label: 'GitHub', value: 'kinverylong-ai' }
      ],
      specs: [
        'Interactive Day / Night lighting switcher with 3D world-projected pin hotspots',
        'Clean TypeScript architecture (NestEstate + Aetheris + DreamHeights 3D)',
        'Lenis smooth scroll + Playwright E2E regression checks'
      ],
      rateText: 'Track 04'
    },
    faqs: [
      {
        q: 'How are 3D architectural hotspots synchronized with React overlays?',
        a: 'Three.js projects 3D Vector3 world anchors through the active perspective camera per frame to update hardware-accelerated DOM overlay coordinates smoothly.'
      },
      {
        q: 'Which GitHub repositories contain these spatial builds?',
        a: 'Inspect dreamheights-3d, nest-estate, aetheris-3d-realestate, branders-showcase, solum-minerals, snap-lens-studio, and neovrit-3d at github.com/kinverylong-ai.'
      },
      {
        q: 'What production demos run live right now?',
        a: 'Dream Heights (dreamheights-source.vercel.app), Branders (branders-auto.vercel.app), Solum Minerals (solum-minerals.vercel.app), Framer Spatial (framersite.vercel.app), and Gurdharam.com.'
      }
    ]
  }
};

const ALL_TIER_KEYS: TierKey[] = ['basic-5k', 'basic-plus-7k', 'interactive-12k', 'flagship-20k'];

export default function TierLandingPage({ tierKey: propKey }: { tierKey?: TierKey }) {
  const { pathname } = useLocation();

  // Determine active tier from prop or URL
  let activeKey: TierKey = propKey || 'basic-5k';
  if (!propKey) {
    if (pathname.includes('under-5000') || pathname.includes('5k')) {
      activeKey = 'basic-5k';
    } else if (pathname.includes('under-10000') || pathname.includes('7k') || pathname.includes('10k')) {
      activeKey = 'basic-plus-7k';
    } else if (pathname.includes('3d-webgl') || pathname.includes('interactive-3d') || pathname.includes('12k')) {
      activeKey = 'interactive-12k';
    } else if (pathname.includes('spatial') || pathname.includes('flagship') || pathname.includes('20k')) {
      activeKey = 'flagship-20k';
    }
  }

  const config = TIER_CONFIGS[activeKey];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = config.metaTitle;
  }, [config.metaTitle]);

  return (
    <div className="min-h-screen bg-[#080808] text-[#f0ede6] selection:bg-[#d4a853]/30 selection:text-white font-sans antialiased">
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/websites"
            className="group flex items-center gap-2 font-mono text-xs tracking-wider text-[#9a958c] transition-colors hover:text-[#d4a853]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>[ RETURN TO ARCHITECTURE SHOWCASE ]</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#9a958c]">
              <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>PRODUCTION ARCHITECTURE // 2026</span>
            </div>
            <Link
              to="/websites"
              className="rounded-lg bg-white/5 border border-white/15 px-3 py-1.5 font-mono text-xs text-[#d4a853] hover:border-[#d4a853] transition-colors"
            >
              ALL SHOWCASE TRACKS
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 pt-16 pb-16 lg:pt-20 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,168,83,0.12),transparent_70%)]" />
        
        <div className="relative mx-auto max-w-5xl text-center">
          <div className={`mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs ${config.badgeColor}`}>
            <Sparkles className="h-3.5 w-3.5" />
            <span>{config.badge}</span>
          </div>

          <h1 className="mb-6 font-['Syne'] text-[clamp(1.5rem,6vw,3.5rem)] font-extrabold uppercase tracking-tight text-white leading-[1.2]">
            {config.h1Line1}<br />
            <span className={activeKey === 'interactive-12k' ? 'text-[#38bdf8]' : 'text-[#d4a853]'}>
              {config.h1Highlight}
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#9a958c] sm:text-lg">
            {config.subtitle}
          </p>

          {/* Quick Selector Pills Between Tracks */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 max-w-3xl mx-auto backdrop-blur-md">
            <span className="font-mono text-[0.68rem] uppercase tracking-widest text-[#d4a853] block mb-2.5">
              // SWITCH BETWEEN ARCHITECTURE TRACKS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 font-mono text-xs">
              {ALL_TIER_KEYS.map((k) => {
                const item = TIER_CONFIGS[k];
                const isActive = k === activeKey;
                return (
                  <Link
                    key={k}
                    to={item.path}
                    className={`rounded-lg border p-2.5 text-left transition-all ${
                      isActive
                        ? 'border-[#d4a853] bg-[#d4a853]/15 text-[#d4a853] shadow-[0_0_15px_rgba(212,168,83,0.15)] font-bold'
                        : 'border-white/10 bg-white/5 text-[#9a958c] hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div className={isActive ? 'text-[#d4a853]' : 'text-white'}>
                      {item.price} — {item.key === 'basic-5k' ? 'Core Web' : item.key === 'basic-plus-7k' ? 'SEO + SSR' : item.key === 'interactive-12k' ? '3D WebGL' : 'Spatial Twin'}
                    </div>
                    <div className="text-[0.65rem] opacity-80 truncate">{item.timeline}</div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Core Guarantees Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-[#f0ede6]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <Zap className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>{config.price} Blueprint</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[#25D366]" />
              <span>{config.timeline}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span>Open Engineering Proof</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <Globe className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>Vercel Edge SSR/SSG</span>
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 1: TARGET TRACK SPOTLIGHT CARD */}
      <section className="relative border-b border-white/10 px-6 py-16 bg-[#0a0a0a]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
              // ARCHITECTURE SPECIFICATIONS &amp; STACK
            </span>
            <h2 className="mt-1 font-['Syne'] text-2xl font-bold text-white sm:text-3xl">
              Technical Components in {config.price}
            </h2>
          </div>

          <div className={`relative overflow-hidden rounded-3xl border ${config.accentBorder} ${config.accentBg} p-8 sm:p-10 backdrop-blur-2xl`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
              <div>
                <span className="font-mono text-xs text-[#d4a853] block mb-1">
                  SYSTEM ARCHITECTURE
                </span>
                <h3 className="font-['Syne'] text-3xl font-extrabold text-white">
                  {config.title}
                </h3>
                <p className="mt-2 text-sm text-[#9a958c] max-w-xl leading-relaxed">
                  {config.bestFor}
                </p>
              </div>

              <div className="text-left md:text-right shrink-0">
                <div className="flex items-baseline gap-2 md:justify-end">
                  <span className="font-['Syne'] text-4xl font-extrabold text-white">
                    {config.price}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[#25D366] md:justify-end">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{config.timeline}</span>
                </div>
              </div>
            </div>

            {/* Checklist of Features */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm">
                  {feat.included ? (
                    <Check className="h-4 w-4 shrink-0 text-[#25D366] mt-0.5" />
                  ) : (
                    <X className="h-4 w-4 shrink-0 text-red-400/50 mt-0.5" />
                  )}
                  <div className={feat.included ? 'text-[#f0ede6]' : 'text-[#9a958c]/60 line-through'}>
                    <span>{feat.title}</span>
                    {feat.detail && (
                      <span className="block font-mono text-[0.68rem] text-[#9a958c] mt-0.5">
                        {feat.detail}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Action Bar */}
            <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#9a958c]">
                Typed React &amp; Node.js · GitHub Source Available · Playwright Verified
              </div>
              <a
                href={getWhatsAppUrl(config.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#d4a853] px-8 py-3.5 font-mono text-xs font-bold text-[#080808] transition-all hover:bg-white hover:shadow-[0_0_25px_rgba(212,168,83,0.35)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>DISCUSS {config.price} ARCHITECTURE</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4 DEEP ARCHITECTURAL PILLARS */}
      <section className="border-b border-white/10 px-6 py-20 bg-[#080808]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
              // TECHNICAL ADVANTAGES
            </span>
            <h2 className="mt-1 font-['Syne'] text-3xl font-extrabold text-white">
              Why This Architecture Dominates Competitors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.deepFeatures.map((df, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-6 backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 inline-flex items-center justify-center h-10 w-10 rounded-xl border border-white/10 bg-white/5 text-[#d4a853]">
                    {df.icon === 'zap' && <Zap className="h-5 w-5" />}
                    {df.icon === 'globe' && <Globe className="h-5 w-5" />}
                    {df.icon === 'code' && <Cpu className="h-5 w-5" />}
                    {df.icon === 'message' && <MessageCircle className="h-5 w-5" />}
                    {df.icon === 'search' && <Search className="h-5 w-5" />}
                    {df.icon === 'award' && <Award className="h-5 w-5" />}
                    {df.icon === 'cpu' && <Cpu className="h-5 w-5" />}
                    {df.icon === 'layers' && <Layers className="h-5 w-5" />}
                  </div>
                  <span className="font-mono text-[0.65rem] text-[#d4a853] block mb-1 uppercase tracking-wider">
                    {df.stat}
                  </span>
                  <h3 className="font-['Syne'] text-base font-bold text-white mb-2">
                    {df.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#9a958c]">
                    {df.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: VERIFIED REAL-WORLD PRODUCTION PROOF */}
      <section className="relative scroll-mt-20 px-6 py-20 lg:py-24 border-b border-white/10 bg-[#0c0c0c]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
              // REAL PRODUCTION BENCHMARK
            </span>
            <h2 className="mt-1 font-['Syne'] text-3xl font-extrabold text-white">
              Live Proof in Production
            </h2>
            <p className="mt-2 text-sm text-[#9a958c]">
              We don&apos;t sell mockups or template concepts. Inspect actual client applications running live.
            </p>
          </div>

          <article className="overflow-hidden rounded-2xl border border-white/15 bg-[#111111] p-6 sm:p-8 backdrop-blur-md shadow-2xl">
            {/* Device Mockup Shell */}
            <div className="relative mb-6 overflow-hidden rounded-xl border border-white/15 bg-[#050505] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#181818] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/80" />
                </div>
                <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-black/60 px-3 py-1 font-mono text-[0.68rem] text-[#9a958c]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                  <span>https://{config.example.displayUrl}</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#9a958c]" />
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/90">
                <img
                  src={config.example.imageSrc}
                  alt={config.example.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Content & Deliverables */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-['Syne'] text-2xl font-bold text-white">
                  {config.example.title}
                </h3>
                <p className="font-mono text-xs text-[#d4a853] mt-1">
                  {config.example.tagline}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={config.example.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-white hover:border-[#d4a853] hover:text-[#d4a853] transition-colors"
                >
                  <span>VISIT LIVE BUILD</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {config.example.secondaryUrl && (
                  <a
                    href={config.example.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-2 font-mono text-xs text-[#d4a853] hover:bg-[#d4a853] hover:text-black transition-colors"
                  >
                    <span>{config.example.secondaryLabel || 'SECONDARY LINK'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {config.example.tertiaryUrl && (
                  <a
                    href={config.example.tertiaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366]/30 bg-[#25D366]/10 px-3 py-2 font-mono text-xs text-[#25D366] hover:bg-[#25D366] hover:text-black transition-colors"
                  >
                    <span>{config.example.tertiaryLabel || 'TERTIARY LINK'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-[#9a958c] mb-6">
              {config.example.description}
            </p>

            {/* Highlight Deliverables Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-white/10 bg-black/40 p-4 mb-6">
              {config.example.deliverables.map((d, dIdx) => (
                <div key={dIdx} className="font-mono text-xs">
                  <span className="text-[#9a958c] block text-[0.65rem]">{d.label}:</span>
                  <strong className="text-white font-semibold">{d.value}</strong>
                </div>
              ))}
            </div>

            {/* Bullet Specs */}
            <ul className="space-y-2 border-t border-white/10 pt-4 text-xs text-[#f0ede6]">
              {config.example.specs.map((spec, sIdx) => (
                <li key={sIdx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a853]" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* SECTION 4: FREQUENTLY ASKED QUESTIONS */}
      <section className="border-b border-white/10 px-6 py-20 bg-[#080808]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
              // QUESTIONS &amp; ANSWERS
            </span>
            <h2 className="mt-1 font-['Syne'] text-3xl font-extrabold text-white">
              Technical FAQ — {config.price}
            </h2>
          </div>

          <div className="space-y-4">
            {config.faqs.map((faq, idx) => (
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

      {/* SECTION 5: FINAL ENGINEERING CALLOUT */}
      <section className="px-6 py-20 bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#d4a853]/40 bg-[#14120e] p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#d4a853]/10 blur-3xl" />
          
          <span className="font-mono text-xs uppercase tracking-widest text-[#d4a853]">
            // ENGINEERING CONTACT
          </span>
          <h2 className="mt-3 font-['Syne'] text-3xl font-extrabold text-white sm:text-4xl">
            Explore Full Architecture &amp; Resume
          </h2>
          <p className="mt-3 text-sm text-[#9a958c] max-w-xl mx-auto">
            Open to Software Engineering Intern, Full-Stack &amp; Frontend roles — inspect source code on github.com/kinverylong-ai or connect directly.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsAppUrl(config.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 font-mono text-xs font-bold text-black transition-all hover:bg-white hover:shadow-[0_0_25px_rgba(37,211,102,0.4)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WHATSAPP (+91 90411 72159)</span>
            </a>
            <Link
              to="/websites"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 font-mono text-xs font-semibold text-white hover:border-white/40 transition-colors"
            >
              <span>VIEW ALL SHOWCASE TRACKS</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Global Studio Footer */}
      <Footer />
    </div>
  );
}
