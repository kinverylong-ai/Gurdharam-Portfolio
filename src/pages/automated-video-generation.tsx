import React, { useEffect } from 'react';
import { ArrowLeft, Video, Cpu, Server, Zap, CheckCircle2, MessageCircle, ArrowRight, Code2, LineChart, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '@/components/ui/footer';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export default function AutomatedVideoGeneration() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "VideoGen 1080p60 Pipeline | Gurdharam";
  }, []);

  const waUrl = getWhatsAppUrl("Hi Gurdharam, I'd like to discuss building an automated 1080p60 VideoGen engine for our business.");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://www.gurdharam.com/services/automated-video-generation-engine#service",
        "name": "Automated Cloud Video Generation & QA Pipeline",
        "provider": {
          "@type": "Organization",
          "@id": "https://www.gurdharam.com/#organization",
          "name": "Gurdharam AI Engineering",
          "url": "https://www.gurdharam.com",
          "image": "https://www.gurdharam.com/og-card.png"
        },
        "description": "Headless 5-channel cloud video automation fleet on GitHub Actions using Python, Gemini 2.5 Flash, Gemini/Kokoro TTS, FFmpeg + ASS captions, and Multimodal Judge AI QA gates.",
        "areaServed": "Global"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How does your cloud video automation pipeline enforce zero-defect publishing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Every generated 1080x1920 video passes FFmpeg blackdetect (d=0.8) frame checks and Gemini Multimodal Judge AI scoring (threshold >= 85/100) before syndication."
            }
          },
          {
            "@type": "Question",
            "name": "Which video formats and aspect ratios are supported?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Supports 9:16 vertical shorts (1080x1920) and 16:9 widescreen builds with animated .ass subtitles and procedural audio mixing."
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="min-h-screen bg-void text-primary pt-24 px-6 md:px-16 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-5xl mx-auto">
        <Link to="/" className="inline-flex items-center text-[var(--accent-gold)] hover:opacity-80 transition-opacity mb-12 font-mono text-sm tracking-widest uppercase">
          <ArrowLeft className="mr-2" size={16} /> Back to Portfolio
        </Link>

        {/* Hero Header */}
        <header className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] font-mono text-xs uppercase tracking-widest mb-6">
            <Video size={14} /> Cloud Media CI/CD Pipeline
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold leading-tight text-white mb-6">
            Automated Multi-Channel Video Pipeline <br />
            <span className="text-[var(--accent-gold)]">on GitHub Actions &amp; FFmpeg</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-[68ch] leading-relaxed mb-8 font-medium">
            Autonomous Python media pipeline orchestrating topic grounding (Gemini 2.5 Flash), Gemini/Kokoro TTS synthesis, `.ass` animated captions, and FFmpeg assembly with automated black-frame and Multimodal Judge QA gates.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="bg-[var(--accent-gold)] text-black font-bold py-3.5 px-8 rounded-full hover:bg-white transition-colors duration-300 shadow-lg min-h-[44px] inline-flex items-center gap-2">
              <MessageCircle size={18} /> Build Video Engine
            </a>
            <Link to="/blog/automated-1080p60-videogen-pipeline" className="border border-white/20 text-white font-semibold py-3.5 px-8 rounded-full hover:border-[var(--accent-gold)] transition-colors duration-300 min-h-[44px] inline-flex items-center gap-2">
              Read Technical Case Study →
            </Link>
          </div>
        </header>

        {/* Performance Grid */}
        <section className="mb-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-center font-mono">
          <div className="p-6 bg-card border border-white/10 rounded-3xl">
            <div className="text-3xl font-bold text-emerald-400">5 Channels</div>
            <div className="text-xs text-slate-400 mt-2">GitHub Actions Matrix</div>
          </div>
          <div className="p-6 bg-card border border-white/10 rounded-3xl">
            <div className="text-3xl font-bold text-[var(--accent-gold)]">&ge; 85 / 100</div>
            <div className="text-xs text-slate-400 mt-2">Multimodal Judge Gate</div>
          </div>
          <div className="p-6 bg-card border border-white/10 rounded-3xl">
            <div className="text-3xl font-bold text-blue-400">1080&times;1920</div>
            <div className="text-xs text-slate-400 mt-2">FFmpeg + ASS Assembly</div>
          </div>
          <div className="p-6 bg-card border border-white/10 rounded-3xl">
            <div className="text-3xl font-bold text-purple-400">0.8s Gate</div>
            <div className="text-xs text-slate-400 mt-2">Black-Screen Check</div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="mb-16 space-y-8">
          <h2 className="text-3xl font-bold font-display text-white">Pipeline Stage Architecture</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-white/10 p-8 rounded-3xl">
              <Code2 className="text-[var(--accent-gold)] mb-4" size={28} />
              <h3 className="font-bold text-white text-xl mb-2">Grounded Scripting &amp; Voice Fallback</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Uses Gemini 2.5 Flash search grounding with historical deduplication (`published_topics.json`), paired with Gemini TTS and automatic CPU Kokoro fallback synthesis.
              </p>
            </div>

            <div className="bg-card border border-white/10 p-8 rounded-3xl">
              <Zap className="text-[var(--accent-gold)] mb-4" size={28} />
              <h3 className="font-bold text-white text-xl mb-2">FFmpeg Black-Screen &amp; Audio Ducking</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Enforces deterministic `blackdetect=d=0.8:pix_th=0.10` validation alongside procedural Numpy pad SFX mixing and FFmpeg vertical filtergraphs inside Linux CI runners.
              </p>
            </div>

            <div className="bg-card border border-white/10 p-8 rounded-3xl">
              <Play className="text-[var(--accent-gold)] mb-4" size={28} />
              <h3 className="font-bold text-white text-xl mb-2">Timed `.ass` Word Captions</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Generates synchronized Bebas Neue word-level ASS subtitles with platform safe-zone clearance prior to compositing.
              </p>
            </div>

            <div className="bg-card border border-white/10 p-8 rounded-3xl">
              <Server className="text-[var(--accent-gold)] mb-4" size={28} />
              <h3 className="font-bold text-white text-xl mb-2">Multimodal Judge AI &amp; Syndication</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Aborts upload on scores below 85/100 and syndicates passing videos with explicit `containsSyntheticMedia` disclosure via YouTube Data API v3 and social connectors.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16 bg-card border border-white/10 p-8 rounded-3xl">
          <h2 className="text-2xl font-bold text-white mb-6 font-display">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Does yt-auto run locally or strictly on cloud runners?</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                All scheduled runs execute 100% headlessly on GitHub Actions Linux containers (`ubuntu-latest`) with zero local cron jobs or background workstation dependency.
              </p>
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white mb-2">How does the quality gate prevent defective uploads?</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Two independent gates block publication on failure: FFmpeg `blackdetect` structural checks and Gemini Multimodal Judge evaluation requiring a minimum 85/100 score.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="p-8 rounded-3xl bg-white/5 border border-[var(--accent-gold)]/30 text-center my-12 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-3 font-display">Explore yt-auto-fleet Architecture</h3>
          <p className="text-slate-300 text-sm mb-6 max-w-[60ch] mx-auto">
            Inspect the modular Python stages, FFmpeg QA scripts, and GitHub Actions workflow specs.
          </p>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#25D366] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#1da851] transition-all min-h-[44px] shadow-lg active:scale-95">
            <MessageCircle size={18} /> Connect on Cloud Automation <ArrowRight size={16} />
          </a>
        </div>

        <Footer />
      </div>
    </main>
  );
}
