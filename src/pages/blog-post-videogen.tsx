import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Video, Cpu, Terminal, Zap, Code2, LineChart, CheckCircle2, MessageCircle, ArrowRight, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '@/components/ui/footer';
import AuthorBioCard from '@/components/ui/AuthorBioCard';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export default function BlogPostVideoGen() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "VideoGen 1080p60 Pipeline | Gurdharam";
  }, []);

  const waUrl = getWhatsAppUrl("Hi Gurdharam, I read your Automated 1080p60 Video Pipeline case study.");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Article", "TechArticle"],
        "@id": "https://www.gurdharam.com/blog/automated-1080p60-videogen-pipeline#article",
        "headline": "yt-auto: Autonomous Multi-Channel Cloud Video & QA Pipeline on GitHub Actions",
        "description": "Technical architecture of yt-auto-fleet: Python, Gemini 2.5 Flash grounded topics, Gemini/Kokoro TTS, FFmpeg ASS captions, blackdetect checks, and Multimodal Judge AI on GitHub Actions.",
        "image": "https://www.gurdharam.com/og-card.png",
        "author": {
          "@type": "Person",
          "@id": "https://www.gurdharam.com/#person",
          "name": "Gurdharam Jeet Singh",
          "url": "https://www.gurdharam.com"
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://www.gurdharam.com/#organization",
          "name": "Gurdharam AI Engineering",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.gurdharam.com/og-card.png"
          }
        },
        "mainEntityOfPage": "https://www.gurdharam.com/blog/automated-1080p60-videogen-pipeline",
        "datePublished": "2026-07-20",
        "dateModified": "2026-11-29",
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["h1", "p.leading-relaxed"]
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How does yt-auto avoid local workstation lock-in and rendering bills?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Every stage—grounded topic generation, Gemini/Kokoro CPU TTS synthesis, FFmpeg 1080x1920 filtergraph assembly, and quality validation—runs headlessly inside GitHub Actions Linux containers without local daemons or paid SaaS render seats."
            }
          },
          {
            "@type": "Question",
            "name": "How does yt-auto prevent defective or corrupted uploads?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Before calling YouTube Data API v3, every MP4 passes FFmpeg blackdetect (d=0.8s, pix_th=0.10) verification and Gemini Multimodal Judge AI scoring (threshold >= 85/100)."
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="min-h-screen bg-void text-primary pt-24 px-6 md:px-16 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="max-w-4xl mx-auto">
        <Link to="/blog" className="inline-flex items-center text-[var(--accent-gold)] hover:opacity-80 transition-opacity mb-8 font-mono text-sm tracking-widest uppercase">
          <ArrowLeft className="mr-2" size={16} /> Back to Engineering Blog
        </Link>

        <header className="mb-12">
          <div className="flex flex-wrap gap-4 items-center text-xs font-mono text-slate-400 mb-6">
            <span className="px-3 py-1 border border-[var(--accent-gold)]/30 bg-[var(--accent-gold)]/10 rounded-full text-[var(--accent-gold)] uppercase tracking-wider font-bold">
              Autonomous Media Pipeline
            </span>
            <span className="flex items-center gap-1"><Calendar size={12} /> November 29, 2026</span>
            <span className="flex items-center gap-1"><Clock size={12} /> 10 min read</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight mb-6">
            yt-auto: Headless Multi-Channel Video &amp; QA Pipeline on GitHub Actions
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium">
            Decoupled Python pipeline combining Gemini 2.5 Flash search grounding, Gemini/Kokoro TTS synthesis, `.ass` word-level subtitles, Numpy procedural SFX, FFmpeg assembly, and multimodal QA gates across 5 automated channels.
          </p>
        </header>

        <AuthorBioCard />

        {/* Technical Specs Box */}
        <section className="my-12 bg-card border border-white/10 p-8 rounded-3xl">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2 font-display">
            <Zap className="text-[var(--accent-gold)]" size={20} /> Fleet Telemetry &amp; Quality Gates
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center font-mono">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-2xl font-bold text-emerald-400">5 Channels</div>
              <div className="text-xs text-slate-400 mt-1">15 Slots / Day Fleet</div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-2xl font-bold text-[var(--accent-gold)]">&ge; 85 / 100</div>
              <div className="text-xs text-slate-400 mt-1">Judge AI Pass Gate</div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-2xl font-bold text-blue-400">1080&times;1920</div>
              <div className="text-xs text-slate-400 mt-1">FFmpeg + ASS Captions</div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-2xl font-bold text-purple-400">GHA Linux</div>
              <div className="text-xs text-slate-400 mt-1">100% Cloud Execution</div>
            </div>
          </div>
        </section>

        <div className="prose prose-invert max-w-none my-12 space-y-10 text-slate-300 leading-relaxed">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold font-display text-white mb-4 flex items-center gap-2">
              <Video className="text-[var(--accent-gold)]" size={24} /> 1. Why Decouple Phases &amp; Run Strictly in Cloud CI
            </h2>
            <p>
              Running automated multi-channel media pipelines on personal machines creates brittle cron drift, missed network uploads, and environment breakage. Instead, <strong>yt-auto-fleet</strong> runs entirely inside scheduled GitHub Actions Linux workflows across discrete modular stages (`phase1_topics.py` through `phase13_threads.py`).
            </p>
            <p>
              Every API dependency implements graceful provider fallback: Gemini 2.5 Flash search-grounded topic discovery deduplicates against historical ledgers, voice synthesis falls back seamlessly from Gemini TTS to local CPU Kokoro inference, and B-roll retrieval cascades across Pexels 4K, Pixabay, Internet Archive, and sliced references.
            </p>
          </section>

          {/* Section 2: Pipeline Diagram */}
          <section className="bg-card border border-white/10 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold font-display text-white mb-4 flex items-center gap-2">
              <Server className="text-[var(--accent-gold)]" size={24} /> 2. End-to-End 13-Phase Fleet Architecture
            </h2>
            <p className="mb-6">
              Real implementation layout inside <code className="text-[var(--accent-gold)]">github.com/kinverylong-ai/yt-auto-fleet</code>:
            </p>

            <div className="bg-[#050505] border border-white/10 p-6 rounded-2xl font-mono text-xs text-slate-300 overflow-x-auto">
              <div className="text-[var(--accent-gold)] font-bold mb-2">// yt-auto-fleet Headless Pipeline (GHA Linux Runner)</div>
              <div>[GitHub Actions Schedule Matrix — 5 Independent Channels]</div>
              <div>   │</div>
              <div>   ├──&gt; Phase 1-2: Gemini 2.5 Flash Grounded Topic + Hook Script (published_topics.json dedupe)</div>
              <div>   ├──&gt; Phase 3:   Gemini TTS with CPU Kokoro Fallback</div>
              <div>   ├──&gt; Phase 4-5: Multi-Source B-Roll Fetch + Timed .ass Word Captions</div>
              <div>   ├──&gt; Phase 6-7: Numpy Procedural Pad/SFX Ducking + FFmpeg 1080x1920 Assembly</div>
              <div>   ├──&gt; Gate A:    FFmpeg blackdetect=d=0.8:pix_th=0.10 &amp; Stream Verification</div>
              <div>   ├──&gt; Gate B:    Gemini Multimodal Judge AI (&ge;85/100 threshold)</div>
              <div>   │</div>
              <div>   └──&gt; Phase 9-13: YouTube Data API v3 (containsSyntheticMedia=True) + Multi-Platform Sync</div>
            </div>
          </section>

          {/* Section 3: FFmpeg Gate Code */}
          <section>
            <h2 className="text-2xl font-bold font-display text-white mb-4 flex items-center gap-2">
              <Code2 className="text-[var(--accent-gold)]" size={24} /> 3. Quality-Gate Enforcement Before Upload
            </h2>
            <p className="mb-4">
              No rendered asset touches external publishing APIs until deterministic FFmpeg structural checks and multimodal critique complete:
            </p>

            <div className="bg-[#050505] border border-white/10 p-6 rounded-2xl font-mono text-xs text-emerald-400 overflow-x-auto my-6">
              <pre>{`# 1. Deterministic dead-frame check (pipeline QA gate)
ffmpeg -i rendered_short.mp4 -vf "blackdetect=d=0.8:pix_th=0.10" -an -f null -

# 2. Burn word-level ASS captions & Ken Burns normalization into 9:16 H.264
ffmpeg -y -i video_concat.mp4 -i audio_mix.m4a \\
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,ass=subtitles.ass" \\
  -c:v libx264 -preset superfast -crf 21 -c:a aac -b:a 192k rendered_short.mp4`}</pre>
            </div>
          </section>

          {/* Section 4: Comparison */}
          <section className="bg-card border border-white/10 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <LineChart className="text-[var(--accent-gold)]" size={24} /> 4. Architecture Tradeoffs: Cloud Matrix vs Naive Wrappers
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300 font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-white font-bold">
                    <th className="pb-3">Design Dimension</th>
                    <th className="pb-3">Unattended Scripts</th>
                    <th className="pb-3 text-[var(--accent-gold)]">yt-auto-fleet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-3">Execution Model</td>
                    <td>Local Machine Crons (Drift Prone)</td>
                    <td className="text-[var(--accent-gold)] font-bold">100% Cloud GitHub Actions Matrix</td>
                  </tr>
                  <tr>
                    <td className="py-3">Silent Failure Handling</td>
                    <td>Publishes Black Frames / Out-of-Sync Audio</td>
                    <td className="text-[var(--accent-gold)] font-bold">FFmpeg blackdetect + Judge AI (&ge;85)</td>
                  </tr>
                  <tr>
                    <td className="py-3">Voice / Media Resilience</td>
                    <td>Single API Key Crash</td>
                    <td className="text-[var(--accent-gold)] font-bold">Key Rotation + CPU Kokoro Fallback</td>
                  </tr>
                  <tr>
                    <td className="py-3">Policy Compliance</td>
                    <td>Missing Synthetic Disclosures</td>
                    <td className="text-[var(--accent-gold)] font-bold">Automated containsSyntheticMedia Flag</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5: FAQ */}
          <section className="bg-card border border-white/10 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold font-display text-white mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Can yt-auto operate cleanly without running local background daemons?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Yes. Every scheduled channel slot triggers directly inside ephemeral GitHub Actions Linux containers (`ubuntu-latest`) with automatic secret injection and artifact logging.
                </p>
              </div>
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-bold text-white mb-2">
                  Where is the public source repository hosted?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  The sanitized pipeline source code and phase modules are available at github.com/kinverylong-ai/yt-auto-fleet.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Call to Action Card */}
        <div className="p-8 rounded-3xl bg-white/5 border border-[var(--accent-gold)]/30 text-center my-12 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-3 font-display">Explore Cloud Automation &amp; Pipeline Code</h3>
          <p className="text-slate-300 text-sm mb-6 max-w-[60ch] mx-auto">
            Stop paying per-minute SaaS API rendering bills. Build custom programmatic 1080p60 video automation pipelines today.
          </p>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#25D366] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#1da851] transition-all min-h-[44px] shadow-lg active:scale-95">
            <MessageCircle size={18} /> Consult Video Automation Engineer <ArrowRight size={16} />
          </a>
        </div>

        <Footer />
      </article>
    </main>
  );
}
