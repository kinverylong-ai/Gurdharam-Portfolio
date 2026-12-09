'use client'

import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { motion } from "framer-motion"
import { Search, MessageCircle, Mic, Smartphone, ShieldCheck, Clock, HelpCircle, ArrowRight } from 'lucide-react'
import { WHATSAPP_NUMBER, getWhatsAppUrl } from '@/lib/whatsapp'

export default function TextRevealFAQs() {
  const faqItems = [
    {
      id: 'item-1',
      icon: Search,
      question: 'What is Technical SEO & GEO and how does structured markup help AI search visibility?',
      answer: 'Technical SEO & Generative Engine Optimization (GEO) structure every route with pre-rendered HTML, validated JSON-LD Schema graphs, semantic headings, and clean /llms.txt documentation so traditional search crawlers and AI search assistants parse system capabilities accurately without client hydration barriers.',
      waPrompt: 'Hi Gurdharam, I have a question about Technical SEO & GEO architecture.'
    },
    {
      id: 'item-2',
      icon: MessageCircle,
      question: 'How do your WhatsApp AI Agents operate with zero third-party SaaS markup fees?',
      answer: 'Unlike reseller middleware platforms that layer recurring ₹3,000–₹15,000/mo subscriptions onto every number, direct integrations talk to Meta\'s official WhatsApp Cloud API via self-hosted Express webhooks with constant-time HMAC-SHA256 verification and full database ownership.',
      waPrompt: 'Hi Gurdharam, I want to build a direct Meta WhatsApp Cloud API backend.'
    },
    {
      id: 'item-3',
      icon: Mic,
      question: 'What makes your Voice AI Calling Agents different from standard IVR systems?',
      answer: 'Standard IVR relies on rigid keypress menus. Our streaming WebSocket voice bridges pair Exotel PSTN audio, Silero VAD interruption detection, and Sarvam Indic speech models at <500ms turn-taking latency, executing live API lookups during calls.',
      waPrompt: 'Hi Gurdharam, I\'d like to discuss streaming Indic Voice AI telephony architecture.'
    },
    {
      id: 'item-4',
      icon: Smartphone,
      question: 'Can your mobile applications run AI models and databases completely offline?',
      answer: 'Yes. We build Flutter mobile apps backed by local SQLite WAL databases and embedded TensorFlow Lite models running in background Dart Isolates. Inference and transaction ledgers operate cleanly in zero-signal field environments.',
      waPrompt: 'Hi Gurdharam, I\'m interested in an offline-first Flutter mobile architecture.'
    },
    {
      id: 'item-5',
      icon: ShieldCheck,
      question: 'How are security, multi-tenant isolation, and code quality verified before release?',
      answer: 'Production backends enforce parameterized SQL queries, constant-time webhook signature verification, strict multi-tenant RBAC/row-level isolation, OWASP headers, and automated Playwright end-to-end regression suites prior to shipping.',
      waPrompt: 'Hi Gurdharam, I want to discuss security hardening & automated QA workflows.'
    },
    {
      id: 'item-6',
      icon: Clock,
      question: 'What does a typical engineering engagement look like from scoping to release?',
      answer: 'Standalone WhatsApp webhook backends and static SSR sites ship rapidly with clean documentation; full multi-tenant ERPs, voice telephony pipelines, and custom 3D WebGL builds run with milestone demos, automated E2E tests, and zero-downtime deployment.',
      waPrompt: 'Hi Gurdharam, I\'d like to discuss system scoping and technical milestones.'
    },
  ];

  const mainWaUrl = getWhatsAppUrl("Hi Gurdharam, I have a custom project requirement after reading your website FAQs.");

  return (
    <section className="py-16 md:py-24 bg-black/60 border-t border-white/5 relative overflow-hidden" id="faq">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start z-10 pr-2">
            <span className="text-xs font-mono tracking-widest text-[var(--accent-gold)] uppercase flex items-center gap-2 mb-3">
              <HelpCircle className="w-4 h-4 text-[var(--accent-gold)]" /> [ FREQUENTLY ASKED QUESTIONS ]
            </span>
            <h2 className="text-white text-3xl sm:text-4xl lg:text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight mb-4">
              HAVE<br className="hidden sm:inline" /> QUESTIONS?
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Technical answers covering Indic voice telephony, direct Meta Cloud API webhooks, 3D WebGL optimization, offline Flutter SQLite apps, and Technical SEO / GEO.
            </p>

            {/* Direct WhatsApp Support Tile */}
            <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3 max-w-sm">
              <span className="text-xs text-slate-300 font-mono flex items-center gap-2 font-semibold">
                <MessageCircle className="w-4 h-4 text-[#25D366]" /> Direct WhatsApp Support
              </span>
              <p className="text-xs text-slate-400">
                Have a custom requirement or technical question? Ask directly via WhatsApp.
              </p>
              <a
                href={mainWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1da851] text-black font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 min-h-[44px]"
              >
                Chat Directly on WhatsApp <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 z-10">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item) => {
                const Icon = item.icon;
                const itemWaUrl = getWhatsAppUrl(item.waPrompt);
                return (
                  <AccordionItem
                    key={item.id}
                    value={item.id}
                    className="border-b border-white/10"
                  >
                    <AccordionTrigger className="cursor-pointer text-base md:text-lg font-bold hover:no-underline py-5 text-left flex items-start gap-3 group focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] rounded-lg">
                      <span className="p-2 rounded-lg bg-white/5 text-[var(--accent-gold)] group-hover:bg-[var(--accent-gold)] group-hover:text-black transition-colors shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="flex-1">{item.question}</span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pt-2 pb-4 text-slate-300 text-sm md:text-base leading-relaxed space-y-3">
                        <p>{item.answer}</p>
                        <div>
                          <a
                            href={itemWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#25D366] hover:underline py-1.5 min-h-[44px]"
                          >
                            <MessageCircle className="w-3.5 h-3.5" /> Ask about this on WhatsApp →
                          </a>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}

