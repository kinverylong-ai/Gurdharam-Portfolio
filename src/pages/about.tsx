import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowUpRight, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  Cpu, 
  GraduationCap, 
  CheckCircle2, 
  MessageCircle, 
  Globe, 
  Layers, 
  Zap, 
  ExternalLink 
} from 'lucide-react';
import Footer from '../components/ui/footer';
import { ThemeToggle } from '../components/ui/theme-toggle';
import { getWhatsAppUrl } from '../lib/whatsapp';

function GithubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About | Gurdharam Jeet Singh — Full-Stack & Applied AI Engineer';
    const metaDesc = document.querySelector("meta[name='description']");
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Gurdharam Jeet Singh — Self-taught Full-Stack & Applied AI Developer (B.Sc. Hons. Agriculture student at BFGI Bathinda, 2025–2029). Building Next.js/React, PostgreSQL, Meta WhatsApp Cloud API, and real-time voice AI systems.'
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const whatsappDirectUrl = getWhatsAppUrl(
    'Hi Gurdharam, I visited your portfolio About page and would like to connect.'
  );

  return (
    <div className="about-page-root min-h-screen bg-[#080808] text-[#f0ede6] selection:bg-[#d4a853] selection:text-black relative">
      <div className="daylight-aurora-bg" aria-hidden="true" />
      {/* Top Sticky Navigation */}
      <header className="about-page-header sticky top-0 z-50 backdrop-blur-md bg-[#080808]/85 border-b border-[#f0ede6]/10 px-4 md:px-8 py-3.5 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#d4a853] hover:opacity-80 transition uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Hub</span>
          </Link>
          <span className="hidden sm:inline text-xs text-[#f0ede6]/30">|</span>
          <span className="about-header-studio-name hidden sm:inline text-xs font-mono tracking-wider text-[#f0ede6]/60">
            GURDHARAM ENTERPRISE STUDIO
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/websites"
            className="about-nav-link hidden md:inline-block text-xs font-mono text-[#f0ede6]/70 hover:text-[#d4a853] transition"
          >
            Websites &amp; 3D
          </Link>
          <Link
            to="/services"
            className="about-nav-link hidden md:inline-block text-xs font-mono text-[#f0ede6]/70 hover:text-[#d4a853] transition"
          >
            AI Services
          </Link>
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider bg-[#d4a853]/15 text-[#d4a853] border border-[#d4a853]/40 hover:bg-[#d4a853] hover:text-black transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Direct WhatsApp</span>
          </a>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#f0ede6]/50 mb-8 uppercase tracking-widest">
          <Link to="/" className="hover:text-[#d4a853] transition">Home</Link>
          <span>/</span>
          <span className="text-[#d4a853]">Engineering Profile &amp; Systems</span>
        </div>

        {/* Page Header */}
        <section className="about-section-header mb-14 md:mb-20">
          <span className="about-kicker flex items-center gap-2 text-[#d4a853] font-mono text-xs tracking-widest uppercase mb-3">
            <Sparkles className="w-4 h-4 text-[#d4a853]" />
            SELF-TAUGHT ENGINEERING &amp; PRODUCTION SYSTEMS
          </span>
          <h1 className="about-hero-title text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase leading-[1.08] mb-6">
            Full-Stack Web Systems <span className="text-[#d4a853] font-light">×</span> Real-Time AI &amp; Field Software
          </h1>
          <p className="about-hero-subtitle text-base sm:text-lg text-[#f0ede6]/75 max-w-4xl leading-relaxed">
            Built in Bathinda, Punjab alongside academic studies at <strong>Baba Farid Group of Institutions (BFGI, Deon, Bathinda)</strong>. Focused on production TypeScript/React/Next.js web applications, official Meta WhatsApp Cloud API webhook services, real-time WebSocket voice telephony, and offline-first field utilities.
          </p>
        </section>

        {/* Co-Founders Grid */}
        <section className="about-founders-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-20">
          {/* Engineer 1: Gurdharam Jeet Singh */}
          <div className="founder-card p-6 sm:p-8 rounded-2xl bg-[#0e0e0e]/85 border border-[#f0ede6]/10 flex flex-col gap-5 hover:border-[#d4a853]/40 transition duration-300">
            <div className="founder-badges flex flex-wrap gap-2 items-center">
              <span className="founder-role-badge text-xs font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#d4a853]/15 text-[#d4a853] border border-[#d4a853]/40 font-semibold">
                Full-Stack &amp; AI Engineer
              </span>
              <span className="founder-degree-badge text-xs font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#5b8fd4]/15 text-[#79a8e8] border border-[#5b8fd4]/40 font-medium flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                B.Sc. (Hons.) Agriculture (2025–2029) • Self-Taught Dev
              </span>
            </div>

            <div className="founder-portrait-frame rounded-xl overflow-hidden bg-black border border-[#f0ede6]/10 aspect-[16/11] relative">
              <img
                src="/assets/portfolio/gurdharam-portrait.jpg"
                alt="Gurdharam Jeet Singh — Full-Stack and Applied AI Systems Engineer"
                className="w-full h-full object-cover object-[center_30%] filter saturate-90 contrast-105"
                loading="eager"
                decoding="async"
                width={600}
                height={412}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-[11px] font-mono tracking-widest text-[#d4a853] uppercase bg-black/60 px-2.5 py-1 rounded backdrop-blur-sm border border-[#d4a853]/30">
                  Full-Stack &amp; Voice AI Systems
                </span>
              </div>
            </div>

            <div className="founder-info flex flex-col gap-1">
              <h2 className="founder-name text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#f0ede6]">
                Gurdharam Jeet Singh
              </h2>
              <span className="founder-tagline text-xs sm:text-sm font-mono tracking-wider uppercase text-[#f0ede6]/60">
                Full-Stack Web, Real-Time Voice &amp; Automation Engineer
              </span>
              <div className="founder-socials flex flex-wrap items-center gap-2 pt-2">
                <a
                  href="https://github.com/kinverylong-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#d4a853]/60 hover:bg-[#d4a853]/10 text-xs font-mono text-[#f0ede6] transition duration-200"
                  aria-label="Gurdharam Jeet Singh GitHub Profile"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-[#d4a853]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href="https://in.linkedin.com/in/gurdharam-jeet-singh-691a17275"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#5b8fd4]/60 hover:bg-[#5b8fd4]/10 text-xs font-mono text-[#f0ede6] transition duration-200"
                  aria-label="Gurdharam Jeet Singh LinkedIn Profile"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-[#5b8fd4]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#d4a853]/10 border border-[#d4a853]/35 hover:bg-[#d4a853]/20 text-xs font-mono text-[#d4a853] transition duration-200"
                  aria-label="Gurdharam Jeet Singh Resume PDF"
                >
                  <span>Resume (PDF)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-75" />
                </a>
              </div>
            </div>

            <p className="founder-bio text-sm text-[#c8c4bc] leading-relaxed">
              Pursuing <strong>B.Sc. (Hons.) Agriculture at Baba Farid Group of Institutions (BFGI, Deon, Bathinda — 2025–2029 Expected)</strong> while independently building and shipping full-stack &amp; applied AI systems: Next.js/PostgreSQL web platforms (<strong>KhetiConnect</strong>), Express + MongoDB/PostgreSQL backends, <strong>EduCore ERP</strong> &amp; Frappe <strong>school_erp</strong>, real-time WebSocket telephony agents (Sarvam AI + Exotel + Pipecat), official Meta WhatsApp Cloud API CRM (<strong>CP System</strong>), and offline field apps (<strong>DoodhHisaab</strong>, <strong>FasalDoctor</strong>).
            </p>

            <div className="founder-chips flex flex-wrap gap-2 mt-auto pt-2">
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                B.Sc. (Hons.) Agriculture
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                Expected 2029 (2nd Yr)
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                BFGI Deon, Bathinda
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                React / Next.js
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                FastAPI / PostgreSQL
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                WebSocket Voice AI
              </span>
            </div>
          </div>

          {/* Founder 2: Manveer Singh */}
          <div className="founder-card p-6 sm:p-8 rounded-2xl bg-[#0e0e0e]/85 border border-[#f0ede6]/10 flex flex-col gap-5 hover:border-[#d4a853]/40 transition duration-300">
            <div className="founder-badges flex flex-wrap gap-2 items-center">
              <span className="founder-role-badge text-xs font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#d4a853]/15 text-[#d4a853] border border-[#d4a853]/40 font-semibold">
                Co-Founder &amp; Creative Director
              </span>
              <span className="founder-degree-badge text-xs font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#5b8fd4]/15 text-[#79a8e8] border border-[#5b8fd4]/40 font-medium flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                BCA (AI / ML) Student • BFGI Deon
              </span>
            </div>

            <div className="founder-portrait-frame rounded-xl overflow-hidden bg-gradient-to-br from-[#121216] via-[#0b0b0e] to-[#08080a] border border-[#f0ede6]/10 aspect-[16/11] relative flex flex-col items-center justify-center p-6">
              <div className="w-20 h-20 rounded-2xl border border-[#d4a853]/35 bg-[#d4a853]/10 flex items-center justify-center font-mono text-2xl font-bold tracking-widest text-[#d4a853] mb-3">
                MS
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#f0ede6]/70">
                Growth &amp; Product Positioning
              </span>
              <span className="text-[11px] font-mono text-[#9a958c] mt-1">
                BFGI • BCA (AI / ML)
              </span>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                <span className="text-[11px] font-mono tracking-widest text-[#d4a853] uppercase bg-black/60 px-2.5 py-1 rounded backdrop-blur-sm border border-[#d4a853]/30">
                  Head of Growth &amp; Creative Direction
                </span>
              </div>
            </div>

            <div className="founder-info flex flex-col gap-1">
              <h2 className="founder-name text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#f0ede6]">
                Manveer Singh
              </h2>
              <span className="founder-tagline text-xs sm:text-sm font-mono tracking-wider uppercase text-[#f0ede6]/60">
                Head of Growth, Marketing &amp; Creative Direction
              </span>
              <div className="founder-socials flex flex-wrap items-center gap-2 pt-2">
                <a
                  href="https://github.com/manveersinghmudher-hub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#d4a853]/60 hover:bg-[#d4a853]/10 text-xs font-mono text-[#f0ede6] transition duration-200"
                  aria-label="Manveer Singh GitHub Profile"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-[#d4a853]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href="https://www.linkedin.com/in/manveer-singh-25655337a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#5b8fd4]/60 hover:bg-[#5b8fd4]/10 text-xs font-mono text-[#f0ede6] transition duration-200"
                  aria-label="Manveer Singh LinkedIn Profile"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-[#5b8fd4]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>

            <p className="founder-bio text-sm text-[#c8c4bc] leading-relaxed">
              Currently pursuing <strong>BCA (AI / ML) at Baba Farid Group of Institutions (BFGI, Deon, Bathinda)</strong>. Handles brand positioning, editorial visual systems, client discovery, and go-to-market strategy across web platforms and automation deployments.
            </p>

            <div className="founder-chips flex flex-wrap gap-2 mt-auto pt-2">
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                BFGI Student
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                BFGI Deon, Bathinda
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                Creative Direction
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                BCA (AI / ML)
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                Growth Marketing
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#f0ede6]/80">
                Brand Strategy
              </span>
            </div>
          </div>
        </section>

        {/* Academic Synergy & Institutional Edge Banner */}
        <section className="synergy-section mb-20 rounded-2xl bg-gradient-to-br from-[#141414] to-[#0a0a0a] border border-[#d4a853]/25 p-6 sm:p-10 transition-colors duration-300">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
            <span className="synergy-kicker text-xs font-mono tracking-widest text-[#d4a853] uppercase flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#d4a853]" />
              THE BFGI DEON BATHINDA FOUNDATION
            </span>
            <span className="synergy-sub text-xs font-mono text-[#f0ede6]/60">
              Baba Farid Group of Institutions (BFGI), Deon, Bathinda
            </span>
          </div>

          <h3 className="synergy-heading text-xl sm:text-2xl font-bold uppercase tracking-tight mb-4">
            Why Our Academic Setting Drives Industrial Real-World Impact
          </h3>
          <p className="synergy-desc text-sm sm:text-base text-[#f0ede6]/75 leading-relaxed mb-8 max-w-4xl">
            Studying at Baba Farid Group of Institutions (BFGI), Deon, Bathinda keeps our engineering grounded in real operational constraints rather than isolated lab demos — validating offline-first field utilities, multi-tenant K-12 &amp; campus ERPs, and Meta Cloud API backends across active institutions and businesses in Punjab and Northern India.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="synergy-card p-5 rounded-xl bg-black/40 border border-white/5 flex flex-col gap-2 transition-all duration-300">
              <span className="synergy-num text-xs font-mono text-[#d4a853]">01 / FIELD RELIABILITY</span>
              <h4 className="synergy-card-title text-base font-bold uppercase text-white">Offline-First Systems</h4>
              <p className="synergy-card-desc text-xs text-[#c8c4bc] leading-relaxed">
                Resilient SQLite WAL storage, local CSV exports &amp; backups, and background Dart Isolate execution built for low-connectivity routes.
              </p>
            </div>
            <div className="synergy-card p-5 rounded-xl bg-black/40 border border-white/5 flex flex-col gap-2 transition-all duration-300">
              <span className="synergy-num text-xs font-mono text-[#d4a853]">02 / MULTI-TENANT &amp; DATA SYSTEMS</span>
              <h4 className="synergy-card-title text-base font-bold uppercase text-white">Strict Isolation &amp; QA</h4>
              <p className="synergy-card-desc text-xs text-[#c8c4bc] leading-relaxed">
                Parameterized SQL queries, Frappe/Express tenant permissions, JWT/OAuth RBAC, and multi-round Playwright E2E regression testing.
              </p>
            </div>
            <div className="synergy-card p-5 rounded-xl bg-black/40 border border-white/5 flex flex-col gap-2 transition-all duration-300">
              <span className="synergy-num text-xs font-mono text-[#d4a853]">03 / COMMERCIAL PACKAGING</span>
              <h4 className="synergy-card-title text-base font-bold uppercase text-white">Creative Storytelling</h4>
              <p className="synergy-card-desc text-xs text-[#c8c4bc] leading-relaxed">
                Transforming complex engineering pipelines into intuitive visual stories, spatial Three.js sites, and high-converting commercial funnels.
              </p>
            </div>
          </div>
        </section>

        {/* Deployed Systems & Enterprise Proof */}
        <section className="deployed-section mb-20 transition-colors duration-300">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-8">
            <div>
              <span className="deployed-kicker text-xs font-mono tracking-widest text-[#d4a853] uppercase block mb-1">
                [ 02 // PROOF &amp; DEPLOYED SYSTEMS ]
              </span>
              <h3 className="deployed-heading text-2xl sm:text-3xl font-bold uppercase tracking-tight">
                Architected &amp; Deployed Platforms
              </h3>
            </div>
            <span className="deployed-badge text-xs font-mono text-[#d4a853] bg-[#d4a853]/10 border border-[#d4a853]/30 px-3 py-1.5 rounded-full">
              MSME UDYAM-PB-03-0079744
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="deployed-card p-6 rounded-2xl bg-[#0e0e0e] border border-[#f0ede6]/10 flex flex-col gap-3 transition-all duration-300">
              <span className="deployed-num text-xs font-mono text-[#d4a853]">01 / AGRITECH &amp; RURAL ERP</span>
              <h4 className="deployed-card-title text-lg font-bold uppercase text-white">FasalDoctor &amp; DoodhHisaab</h4>
              <p className="deployed-card-desc text-xs text-[#c8c4bc] leading-relaxed">
                FasalDoctor detects plant pathology with offline on-device Edge ML. DoodhHisaab digitizes dairy procurement across rural collection centers with zero internet dependency.
              </p>
              <div className="mt-auto pt-3">
                <Link
                  to="/case-studies/fasal-doctor"
                  className="deployed-link text-xs font-mono text-[#d4a853] hover:underline flex items-center gap-1 uppercase"
                >
                  View Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="deployed-card p-6 rounded-2xl bg-[#0e0e0e] border border-[#f0ede6]/10 flex flex-col gap-3 transition-all duration-300">
              <span className="deployed-num text-xs font-mono text-[#d4a853]">02 / ERPS, WABA &amp; VOICE APIS</span>
              <h4 className="deployed-card-title text-lg font-bold uppercase text-white">Multi-Tenant &amp; Real-Time</h4>
              <p className="deployed-card-desc text-xs text-[#c8c4bc] leading-relaxed">
                Frappe school_erp &amp; EduCore ERPs, direct Meta WhatsApp Cloud API webhooks with HMAC-SHA256 verification, and Exotel/Sarvam real-time voice bridges.
              </p>
              <div className="mt-auto pt-3">
                <Link
                  to="/services"
                  className="deployed-link text-xs font-mono text-[#d4a853] hover:underline flex items-center gap-1 uppercase"
                >
                  Explore Systems Architecture <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="deployed-card p-6 rounded-2xl bg-[#0e0e0e] border border-[#f0ede6]/10 flex flex-col gap-3 transition-all duration-300">
              <span className="deployed-num text-xs font-mono text-[#d4a853]">03 / SPATIAL WEB PLATFORMS</span>
              <h4 className="deployed-card-title text-lg font-bold uppercase text-white">Production Web &amp; 3D Engineering</h4>
              <p className="deployed-card-desc text-xs text-[#c8c4bc] leading-relaxed">
                Hardware-accelerated Three.js interactive showcases, SSR/SSG pre-rendered architecture, and responsive React/Next.js builds.
              </p>
              <div className="mt-auto pt-3">
                <Link
                  to="/websites"
                  className="deployed-link text-xs font-mono text-[#d4a853] hover:underline flex items-center gap-1 uppercase"
                >
                  Explore Live Websites <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Engineering Contact & Resume CTA */}
        <section className="commission-section rounded-2xl bg-gradient-to-r from-[#121212] via-[#1a1712] to-[#121212] border border-[#d4a853]/35 p-8 sm:p-12 text-center flex flex-col items-center transition-all duration-300">
          <span className="commission-kicker text-xs font-mono tracking-widest text-[#d4a853] uppercase mb-2">
            DIRECT ENGINEERING ACCESS
          </span>
          <h3 className="commission-heading text-2xl sm:text-4xl font-bold uppercase tracking-tight mb-4">
            Connect on SWE Roles or Production Architecture
          </h3>
          <p className="commission-desc text-sm sm:text-base text-[#f0ede6]/75 max-w-2xl mx-auto leading-relaxed mb-8">
            Reach Gurdharam Jeet Singh directly at +91 90411 72159 or gurination1@gmail.com for Frontend, Full-Stack, and Applied AI engineering roles, technical walkthroughs, or production systems architecture.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="commission-btn-primary px-6 py-3.5 rounded-full text-xs sm:text-sm font-mono tracking-wider uppercase bg-[#d4a853] text-black font-semibold hover:opacity-90 transition flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp (+91 90411 72159)</span>
            </a>
            <a
              href="mailto:gurination1@gmail.com"
              className="commission-btn-secondary px-6 py-3.5 rounded-full text-xs sm:text-sm font-mono tracking-wider uppercase bg-white/5 text-[#f0ede6] border border-white/15 hover:bg-white/10 transition"
            >
              gurination1@gmail.com
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="commission-btn-pricing px-6 py-3.5 rounded-full text-xs sm:text-sm font-mono tracking-wider uppercase bg-[#5b8fd4]/10 text-[#79a8e8] border border-[#5b8fd4]/30 hover:bg-[#5b8fd4]/20 transition"
            >
              Download Resume (PDF)
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
