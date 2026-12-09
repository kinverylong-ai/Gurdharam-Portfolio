import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Portfolio project cards data for the StackedCards component. */
export const cardData = [
  {
    id: 1,
    title: 'AI Voice Calling Agent — Sub-500ms Real-Time Indic Telephony',
    description: 'Full-duplex conversational voice pipelines over WebSocket PSTN streams. Integrates Exotel media bridges, Sarvam Indic speech, and Silero VAD barge-in across Hindi, Punjabi, and English.',
    color: 'rgba(245, 158, 11, 0.9)',
    cardType: 'calling-agent',
    metrics: ['⚡ <500ms Turn Latency', '🎙️ Exotel + WebSockets', '🗣️ Punjabi & Hindi AI', '🛡️ Silero VAD Barge-in'],
  },
  {
    id: 2,
    title: 'Meta Cloud API WABA CRM & Multi-Tenant ERPs',
    description: 'Direct Meta WhatsApp Cloud API webhooks with constant-time HMAC-SHA256 verification alongside Frappe school_erp (9-round Playwright isolation) and EduCore full-stack campus SaaS.',
    color: 'rgba(34, 197, 94, 0.9)',
    cardType: 'whatsapp-bot',
    metrics: ['🔒 Multi-Tenant RBAC', '📱 Meta Cloud API v20', '🧪 Playwright E2E Audited', '📄 MCP JSON-RPC Server'],
  },
  {
    id: 3,
    title: 'Fasal Doctor & DoodhiSaab — Offline-First Flutter Apps',
    description: 'Offline-first mobile apps engineered for low-connectivity field operations: TensorFlow Lite crop diagnostic scanner running in Dart Isolates and SQLite WAL dairy ledger with ESC/POS print.',
    color: 'rgba(56, 189, 248, 0.9)',
    cardType: 'cow-apps',
    metrics: ['⚡ <1.4s On-Device AI', '📱 Background Isolates', '📦 SQLite WAL Offline', '🖨️ ESC/POS Thermal PDF'],
  },
  {
    id: 4,
    title: 'Curated Open-Source Systems & Spatial 3D Web Showcase',
    description: 'Clean public repositories spanning Dream Heights / Branders / SOLUM Minerals 3D platforms, Genesis staged coding agent, MobileExam WebRTC bridge, PhoneAgent Kotlin runtime, and yt-auto GHA CI/CD fleet.',
    color: 'rgba(91, 143, 212, 0.95)',
    cardType: 'videogen',
    metrics: ['⚡ Curated GitHub', '🎬 yt-auto CI/CD QA', '🧠 Genesis & MobileExam', '🌐 Dream Heights & Branders'],
  },
];
