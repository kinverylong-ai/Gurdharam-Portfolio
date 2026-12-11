import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, Printer, Bluetooth, Zap, ArrowUpRight, Code2, Database, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '@/components/ui/footer';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export default function BlogPostFlutterEscpos() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Offline Flutter SQLite Dairy Ledger | Gurdharam";
  }, []);

  return (
    <main className="min-h-screen bg-[#080808] text-[#f0ede6] pt-24 px-6 md:px-16 pb-20 selection:bg-[#f59e0b]/30 selection:text-white font-sans antialiased">
      <div className="max-w-3xl mx-auto">
        <Link 
          to="/blog" 
          className="inline-flex items-center text-[#f59e0b] hover:opacity-80 transition-opacity mb-10 font-mono text-xs tracking-wider uppercase"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> [ RETURN TO ALL ENGINEERING ARTICLES ]
        </Link>
        
        <header className="mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f59e0b]/30 bg-[#f59e0b]/10 px-3.5 py-1 font-mono text-xs text-[#f59e0b]">
            <Printer className="h-3.5 w-3.5" />
            <span>ENGINEERING SPEC // OFFLINE-FIRST FLUTTER &amp; SQLITE ARCHITECTURE</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-['Syne'] font-extrabold leading-tight text-white mb-6">
            Offline Mobile Dairy Accounting <br />
            <span className="text-[#f59e0b]">Local SQLite Storage &amp; Riverpod in Flutter</span>
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#9a958c] mb-6">
            <span>By Gurdharam Jeet Singh</span>
            <span>•</span>
            <span>Published: Sep 2026</span>
            <span>•</span>
            <span>10 Min Read</span>
            <span>•</span>
            <span className="text-[#25D366]">Built for Rural Dairy Workflows</span>
          </div>
          <p className="text-base md:text-lg text-[#9a958c] leading-relaxed">
            How we structured DoodHisaab in Flutter for zero-connectivity rural dairy bookkeeping using local SQLite persistence, Riverpod state management, price history ledgers, local backups, and CSV export on budget Android phones.
          </p>
        </header>

        {/* Quantified Technical Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="rounded-xl border border-[#f59e0b]/30 bg-[#f59e0b]/5 p-5">
            <span className="font-mono text-[0.68rem] text-[#f59e0b] block mb-1">STATE LAYER</span>
            <div className="font-['Syne'] text-2xl font-extrabold text-white">Riverpod</div>
            <p className="font-mono text-[0.68rem] text-[#9a958c] mt-1">Deterministic State</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0f0f0f] p-5">
            <span className="font-mono text-[0.68rem] text-[#25D366] block mb-1">OFFLINE ENGINE</span>
            <div className="font-['Syne'] text-2xl font-extrabold text-white">100% Local</div>
            <p className="font-mono text-[0.68rem] text-[#9a958c] mt-1">Zero Cloud Lock-In</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0f0f0f] p-5">
            <span className="font-mono text-[0.68rem] text-[#38bdf8] block mb-1">STORAGE</span>
            <div className="font-['Syne'] text-2xl font-extrabold text-white">SQLite DB</div>
            <p className="font-mono text-[0.68rem] text-[#9a958c] mt-1">Structured Ledgers</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0f0f0f] p-5">
            <span className="font-mono text-[0.68rem] text-[#d4a853] block mb-1">PORTABILITY</span>
            <div className="font-['Syne'] text-2xl font-extrabold text-white">CSV Export</div>
            <p className="font-mono text-[0.68rem] text-[#9a958c] mt-1">Local Backup &amp; Statements</p>
          </div>
        </div>

        {/* Section 1: The Harsh Edge Reality */}
        <section className="mb-14 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#f59e0b]">
            // 01. THE RURAL FIELD DILEMMA
          </span>
          <h2 className="text-2xl md:text-3xl font-['Syne'] font-bold text-white">
            Why Cloud-Only Accounting Tools Fail in Rural Environments
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-[#9a958c]">
            In rural milk collection routes and village mandis across Punjab, mobile 4G connectivity drops frequently inside concrete or tin-roof sheds while entries must still be recorded continuously.
          </p>
          <p className="text-sm md:text-base leading-relaxed text-[#9a958c]">
            Keeping customer balances, historical rate schedules, and daily milk entries inside an on-device SQLite schema guarantees instant entry without waiting on cloud round-trips.
          </p>
        </section>

        {/* Section 2: Local Ledger Architecture */}
        <section className="mb-14 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#f59e0b]">
            // 02. LOCAL SQLITE &amp; CSV STATEMENT ARCHITECTURE
          </span>
          <h2 className="text-2xl md:text-3xl font-['Syne'] font-bold text-white">
            Structured Dairy Balance Tables &amp; Offline Statement Export
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-[#9a958c]">
            Transactions write directly into local SQLite tables managed via Riverpod providers, supporting price history lookups, local database backups, and shareable CSV ledger exports:
          </p>

          <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-5 my-6 space-y-4">
            <h3 className="text-sm font-bold font-mono text-[#f59e0b] flex items-center gap-2">
              <Code2 className="h-4 w-4" /> DART / FLUTTER CSV LEDGER FORMATTER
            </h3>
            <p className="text-xs text-[#9a958c]">
              We export clean customer settlement rows directly from local SQLite queries without requiring an active backend server:
            </p>
            <pre className="bg-[#121212] p-4 rounded-lg text-xs font-mono text-[#f59e0b] overflow-x-auto border border-white/5">
{`String formatDairyCsvRow({
  required String customerName,
  required double liters,
  required double ratePerLiter,
  required double balance,
}) {
  final safeName = customerName.replaceAll('"', '""');
  final amount = (liters * ratePerLiter).toStringAsFixed(2);
  return '"\${safeName}",\${liters.toStringAsFixed(1)},\${ratePerLiter.toStringAsFixed(2)},\${amount},\${balance.toStringAsFixed(2)}\\n';
}`}
            </pre>
          </div>
        </section>

        {/* Section 3: SQLite WAL Mode */}
        <section className="mb-14 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#f59e0b]">
            // 03. HIGH-CONCURRENCY DATABASE INTEGRITY
          </span>
          <h2 className="text-2xl md:text-3xl font-['Syne'] font-bold text-white">
            SQLite Write-Ahead Logging (WAL) Mode Under Heavy Field Load
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-[#9a958c]">
            When an operator is entering data for the next customer while the printer is reading the previous transaction record, default SQLite rollback journaling creates database lock exceptions (<code className="text-[#f59e0b]">database is locked</code>).
          </p>
          <p className="text-sm md:text-base leading-relaxed text-[#9a958c]">
            We configure embedded SQLite with Write-Ahead Logging (WAL). In WAL mode, writes are appended to a separate <code className="text-white">-wal</code> file, allowing readers to proceed concurrently without blocking writers:
          </p>
          <pre className="bg-[#121212] p-4 rounded-lg text-xs font-mono text-[#38bdf8] overflow-x-auto border border-white/5 my-4">
{`await db.execute('PRAGMA journal_mode = WAL;');
await db.execute('PRAGMA synchronous = NORMAL;');
await db.execute('PRAGMA cache_size = 10000;');`}
          </pre>
          <p className="text-sm md:text-base leading-relaxed text-[#9a958c]">
            Pairing WAL mode with indexed ledger queries prevents read/write contention on budget Android phones during peak intake hours.
          </p>
        </section>

        {/* Reverse Silo Links */}
        <section className="mb-14 rounded-2xl border border-white/10 bg-[#0a0a0a] p-6 md:p-8">
          <h3 className="text-lg font-bold font-['Syne'] text-white mb-4">
            Related Offline Mobile &amp; Agritech Deployments
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link 
              to="/case-studies/doodhisaab"
              className="flex items-center justify-between p-3 rounded-lg border border-[#f59e0b]/20 bg-[#f59e0b]/5 hover:bg-[#f59e0b]/10 text-xs font-mono text-[#f59e0b] transition-colors"
            >
              <span>DoodHisaab Dairy App Full Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link 
              to="/services/offline-ai-app-development"
              className="flex items-center justify-between p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-[#f0ede6] transition-colors"
            >
              <span>Offline Edge AI &amp; Mobile Development</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link 
              to="/case-studies/fasal-doctor"
              className="flex items-center justify-between p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-[#f0ede6] transition-colors"
            >
              <span>Fasal Doctor On-Device Crop AI</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link 
              to="/services/crop-disease-detection-app"
              className="flex items-center justify-between p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-[#f0ede6] transition-colors"
            >
              <span>Agritech Computer Vision Platform</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <div className="p-8 rounded-2xl border border-[#f59e0b]/30 bg-gradient-to-br from-[#f59e0b]/10 via-[#0a0a0a] to-[#0a0a0a] text-center space-y-4">
          <h2 className="text-xl md:text-2xl font-bold font-['Syne'] text-white">
            Need Offline Hardware or Mobile App Engineering?
          </h2>
          <p className="text-xs md:text-sm text-[#9a958c] max-w-lg mx-auto">
            We build rock-solid Flutter and embedded mobile systems for challenging field environments with zero margin for failure.
          </p>
          <div className="pt-2">
            <a
              href={getWhatsAppUrl("Hello Gurdharam, I read your Offline Flutter SQLite article and want to discuss mobile app development.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-mono text-xs font-bold text-black hover:bg-[#20bd5a] transition-colors"
            >
              <span>CONSULT ON OFFLINE APPS</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
