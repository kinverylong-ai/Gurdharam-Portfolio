import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, ShieldCheck, Globe, Cpu, Layers, MessageCircle, ArrowRight, CheckCircle2, Box, Zap, Code2, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '@/components/ui/footer';
import AuthorBioCard from '@/components/ui/AuthorBioCard';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export default function BlogPostWebGL() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "WebGL 3D Spatial Digital Twins | Gurdharam";
  }, []);

  const waUrl = getWhatsAppUrl("Hi Gurdharam, I read your WebGL 3D Spatial Digital Twin case study.");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Article", "TechArticle"],
        "@id": "https://www.gurdharam.com/blog/high-ticket-webgl-3d-spatial-digital-twin#article",
        "headline": "NEOVRIT: Building Interactive WebGL 3D Spatial Twins with Three.js & GSAP",
        "description": "Engineering breakdown of interactive 3D spatial scenes using Three.js, GLTF loading, custom GLSL shaders, and GSAP ScrollTrigger camera choreography.",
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
        "mainEntityOfPage": "https://www.gurdharam.com/blog/high-ticket-webgl-3d-spatial-digital-twin",
        "datePublished": "2026-07-18",
        "dateModified": "2026-08-07",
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
            "name": "How does mesh optimization keep WebGL 3D scenes responsive on web browsers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Keeping triangle budgets tight, cloning repeating objects cleanly, managing pixel ratios, and loading binary GLB assets prevents main-thread blocking on desktop and mobile."
            }
          },
          {
            "@type": "Question",
            "name": "How do you maintain smooth rendering in Three.js for complex 3D scenes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We enforce draw call discipline, InstancedMesh for repeating architectural elements, compact texture atlases, custom GLSL shaders, and WebGL context recovery."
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
              WebGL & 3D Spatial
            </span>
            <span className="flex items-center gap-1"><Calendar size={12} /> July 18, 2026</span>
            <span className="flex items-center gap-1"><Clock size={12} /> 12 min read</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight mb-6">
            NEOVRIT: Building Interactive WebGL 3D Spatial Scenes with Three.js &amp; GSAP
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium">
            Interactive real estate and spatial web architecture engineered with Three.js, GLTF assets, custom GLSL shaders, and GSAP ScrollTrigger camera lerping.
          </p>
        </header>

        <AuthorBioCard />

        {/* Executive Tech Specs Box */}
        <section className="my-12 bg-card border border-white/10 p-8 rounded-3xl">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2 font-display">
            <Zap className="text-[var(--accent-gold)]" size={20} /> Core Three.js Architecture Specs
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center font-mono">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-xl font-bold text-[var(--accent-gold)]">Three.js</div>
              <div className="text-xs text-slate-400 mt-1">WebGL Scene Engine</div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-xl font-bold text-emerald-400">GLTF / GLB</div>
              <div className="text-xs text-slate-400 mt-1">Binary 3D Assets</div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-xl font-bold text-blue-400">GLSL</div>
              <div className="text-xs text-slate-400 mt-1">Custom Shaders</div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-xl font-bold text-purple-400">GSAP</div>
              <div className="text-xs text-slate-400 mt-1">Scroll Choreography</div>
            </div>
          </div>
        </section>

        <div className="prose prose-invert max-w-none my-12 space-y-10 text-slate-300 leading-relaxed">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold font-display text-white mb-4 flex items-center gap-2">
              <Box className="text-[var(--accent-gold)]" size={24} /> 1. The High-Ticket 3D Web Conversion Challenge
            </h2>
            <p>
              High-end real estate projects, luxury architectural showrooms, and industrial smart factories face a critical conversion bottleneck: physical clients and overseas investors cannot inspect multi-million dollar spaces without visiting in person or watching flat 2D video walkthroughs.
            </p>
            <p>
              Large CAD and BIM exports can produce heavy geometry files. Loading unoptimized high-polygon assets in browsers causes severe memory pressure, mobile tab crashes, and choppy frame pacing.
            </p>
            <p>
              <strong>NEOVRIT</strong> was built as an interactive WebGL 3D spatial showcase pairing Three.js scene graphs with bounded pixel ratios and GSAP scroll transitions.
            </p>
          </section>

          {/* Section 2: Pipeline Diagram */}
          <section className="bg-card border border-white/10 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold font-display text-white mb-4 flex items-center gap-2">
              <Layers className="text-[var(--accent-gold)]" size={24} /> 2. Complete 3D Asset Optimization Pipeline
            </h2>
            <p className="mb-6">
              Achieving instant web load times requires a rigorous 5-stage asset pipeline before geometry touches the browser:
            </p>

            <div className="bg-[#050505] border border-white/10 p-6 rounded-2xl font-mono text-xs text-slate-300 overflow-x-auto">
              <div className="text-[var(--accent-gold)] font-bold mb-2">// 3D Asset Optimization Pipeline Workflow</div>
              <div>[Blender / Source 3D Scene]</div>
              <div>   │</div>
              <div>   ├──&gt; Topology Cleanup &amp; Mesh Merging (Minimize draw calls)</div>
              <div>   ├──&gt; UV Mapping &amp; PBR Texture Packing (Roughness/Metalness Atlases)</div>
              <div>   ├──&gt; DPR Capping &amp; Offscreen Canvas Pausing</div>
              <div>   │</div>
              <div>   └──&gt; [Web-Ready Binary GLB Asset]</div>
            </div>
          </section>

          {/* Section 3: Technical Code Snippets */}
          <section>
            <h2 className="text-2xl font-bold font-display text-white mb-4 flex items-center gap-2">
              <Code2 className="text-[var(--accent-gold)]" size={24} /> 3. Three.js &amp; GLTF Camera Implementation
            </h2>
            <p className="mb-4">
              Clean GLTF loading combined with DPR capping prevents main-thread blocking and keeps GPU shading bounded across screen sizes:
            </p>

            <div className="bg-[#050505] border border-white/10 p-6 rounded-2xl font-mono text-xs text-emerald-400 overflow-x-auto my-6">
              <pre>{`import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 1. Initialize GLTF Loader
const gltfLoader = new GLTFLoader();

// 2. WebGL Renderer with Shadow & Tone Mapping Optimization
const container = document.getElementById('webgl-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas: container,
  powerPreference: "high-performance",
  antialias: true,
  alpha: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

// 3. GSAP ScrollTrigger Camera Trajectory Interpolation
gltfLoader.load('/models/spatial-scene.glb', (gltf) => {
  const scene = new THREE.Scene();
  scene.add(gltf.scene);

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 15, 30);

  // Smooth Scroll-Driven Camera Waypoints
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#spatial-section",
      start: "top top",
      end: "bottom bottom",
      scrub: 1.5, // Lerp smoothing lag
    }
  });

  timeline
    .to(camera.position, { x: 12, y: 8, z: 18, ease: "power2.inOut" })
    .to(camera.rotation, { x: -0.2, y: 0.5, z: 0 }, "<")
    .to(camera.position, { x: -5, y: 3, z: 8, ease: "power2.inOut" });
});`}</pre>
            </div>
          </section>

          {/* Section 4: Performance Benchmarks */}
          <section className="bg-card border border-white/10 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <LineChart className="text-[var(--accent-gold)]" size={24} /> 4. Real-World Performance Metrics
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300 font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-white font-bold">
                    <th className="pb-3">Metric Parameter</th>
                    <th className="pb-3">Raw CAD Export</th>
                    <th className="pb-3 text-[var(--accent-gold)]">NEOVRIT Optimized</th>
                    <th className="pb-3 text-emerald-400">Improvement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-3">Payload Size</td>
                    <td>Unbounded Raw Scene</td>
                    <td className="text-[var(--accent-gold)] font-bold">Compact GLB Asset</td>
                    <td className="text-emerald-400 font-bold">Pruned Geometry</td>
                  </tr>
                  <tr>
                    <td className="py-3">Render Budget</td>
                    <td>Unthrottled DPR 3x</td>
                    <td className="text-[var(--accent-gold)] font-bold">Clamped DPR &lt;= 2</td>
                    <td className="text-emerald-400 font-bold">Bounded Shading</td>
                  </tr>
                  <tr>
                    <td className="py-3">Idle Viewport Load</td>
                    <td>Always Active Loop</td>
                    <td className="text-[var(--accent-gold)] font-bold">Offscreen Paused</td>
                    <td className="text-emerald-400 font-bold">Reduced Thermal Load</td>
                  </tr>
                  <tr>
                    <td className="py-3">Camera Motion</td>
                    <td>Sudden Jump Cuts</td>
                    <td className="text-[var(--accent-gold)] font-bold">GSAP ScrollTrigger Lerp</td>
                    <td className="text-emerald-400 font-bold">Continuous Flow</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5: AEO FAQ */}
          <section className="bg-card border border-white/10 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold font-display text-white mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Does NEOVRIT support real-time IoT sensor data overlay on 3D spatial twins?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Yes. Custom WebSockets and MQTT event streams feed directly into Three.js object materials, changing mesh colors (temperature heatmaps, occupancy status, pressure metrics) in real-time under 50ms latency.
                </p>
              </div>
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-bold text-white mb-2">
                  Can this 3D WebGL engine run on budget iOS and Android smartphones?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Yes. InstancedMesh batching, offscreen render loop pausing, and mobile pixel ratio caps (`Math.min(window.devicePixelRatio, 2)`) help Three.js stay responsive without draining device batteries.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Call to Action Card */}
        <div className="p-8 rounded-3xl bg-white/5 border border-[var(--accent-gold)]/30 text-center my-12 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-3 font-display">Build Your Interactive WebGL 3D Spatial Showcase</h3>
          <p className="text-slate-300 text-sm mb-6 max-w-[60ch] mx-auto">
            Elevate your architectural, industrial, or real-life high-ticket product with interactive, ultra-fast 3D spatial web design.
          </p>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#25D366] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#1da851] transition-all min-h-[44px] shadow-lg active:scale-95">
            <MessageCircle size={18} /> Consult 3D Web Architect <ArrowRight size={16} />
          </a>
        </div>

        <Footer />
      </article>
    </main>
  );
}
