import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Portfolio project cards data for the StackedCards component. */
export const cardData = [
  {
    id: 1,
    title: 'AI Voice Calling Agent — Streaming Indic Telephony',
    description: 'Full-duplex conversational voice pipelines over WebSocket PSTN streams. Integrates Exotel media bridges, Sarvam Indic speech, Pipecat, and Silero VAD barge-in across Hindi, Punjabi, and English.',
    color: 'rgba(245, 158, 11, 0.9)',
    cardType: 'calling-agent',
    metrics: ['⚡ Streaming Turn Pipeline', '🎙️ Exotel + WebSockets', '🗣️ Punjabi & Hindi AI', '🛡️ Silero VAD Barge-in'],
  },
  {
    id: 2,
    title: 'Meta Cloud API WABA CRM & Multi-Tenant ERPs',
    description: 'Direct Meta WhatsApp Cloud API webhooks with constant-time HMAC-SHA256 verification alongside Frappe school_erp (15 DocTypes, 78 staging checks) and EduCore full-stack campus SaaS.',
    color: 'rgba(34, 197, 94, 0.9)',
    cardType: 'whatsapp-bot',
    metrics: ['🔒 Multi-Tenant RBAC', '📱 Meta Cloud API v20', '🧪 Staging Checks Verified', '📄 MCP JSON-RPC Server'],
  },
  {
    id: 3,
    title: 'Fasal Doctor & DoodhiSaab — Offline-First Flutter Apps',
    description: 'Offline-first mobile apps engineered for low-connectivity field operations: TensorFlow Lite crop diagnostic scanner running in Dart Isolates and SQLite dairy ledger with backups & CSV export.',
    color: 'rgba(56, 189, 248, 0.9)',
    cardType: 'cow-apps',
    metrics: ['⚡ On-Device TFLite AI', '📱 Background Isolates', '📦 Offline SQLite', '📄 Local Backups & CSV'],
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
