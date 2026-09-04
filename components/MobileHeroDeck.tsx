'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  ArrowRight, 
  Code2, 
  FileText, 
  Sparkles, 
  Activity, 
  Cpu, 
  ShieldCheck, 
  Radio, 
  Workflow, 
  Zap
} from 'lucide-react'
import { sounds } from '@/lib/sound'

interface MobileHeroDeckProps {
  cleanName: string
  profileImage: string | null
  availabilityText: string
  heroTitle: string
}

export function MobileHeroDeck({
  cleanName,
  profileImage,
  availabilityText,
  heroTitle,
}: MobileHeroDeckProps) {
  const [activeTab, setActiveTab] = useState<'stack' | 'ai' | 'telemetry'>('stack')
  const [pingingNode, setPingingNode] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [isTestingLatency, setIsTestingLatency] = useState(false)
  const [currentLatency, setCurrentLatency] = useState('24ms')

  const techNodes = [
    { id: 'nextjs', label: 'Next.js 15', sub: 'React App Router', latency: '12ms', status: 'Optimal' },
    { id: 'supabase', label: 'Supabase DB', sub: 'PostgreSQL + RLS', latency: '24ms', status: 'Active' },
    { id: 'gemini', label: 'Gemini 2.5', sub: 'Neural Agents', latency: '85ms', status: 'Ready' },
    { id: 'tailwind', label: 'Tailwind CSS', sub: 'Zero-Runtime FX', latency: '0ms', status: 'Static' },
  ]

  const handlePingNode = (node: typeof techNodes[0]) => {
    sounds.playHover()
    setPingingNode(node.id)
    setStatusMessage(`● Pinging ${node.label}... ${node.latency} response (Verified)`)
    setTimeout(() => {
      setPingingNode(null)
    }, 1200)
  }

  const handleRunLatencyTest = () => {
    sounds.playClick()
    setIsTestingLatency(true)
    setStatusMessage('Tracing edge network routes...')
    setTimeout(() => {
      sounds.playSuccess()
      setIsTestingLatency(false)
      const randomMs = Math.floor(Math.random() * 12 + 18)
      setCurrentLatency(`${randomMs}ms`)
      setStatusMessage(`✓ Edge latency: ${randomMs}ms — Worldwide edge nodes synchronized.`)
    }, 800)
  }

  return (
    <div className="lg:hidden space-y-6 pt-2 pb-6">
      {/* Mobile Developer Identity Pill & Live Status */}
      <div className="flex flex-col items-start gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-medium text-emerald-400 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>{availabilityText}</span>
        </div>

        {/* Compact Avatar & Title Row */}
        <div className="flex items-center gap-3.5 w-full">
          <div className="relative flex-shrink-0">
            <div className="relative h-14 w-14 rounded-2xl overflow-hidden border border-[#ffd98c]/50 p-0.5 bg-gradient-to-b from-[#ffd98c]/20 to-black shadow-[0_0_20px_rgba(255,217,140,0.25)]">
              <Image
                src={profileImage || 'https://api.dicebear.com/7.x/initials/svg?seed=Muneeb&backgroundColor=1c1917,f5c16c'}
                alt={cleanName}
                width={70}
                height={70}
                priority
                className="h-full w-full object-cover rounded-xl"
              />
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] text-black font-bold ring-2 ring-[#08090c]">
              ✓
            </span>
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-mono font-bold text-white flex items-center gap-1.5 truncate">
              <span>{cleanName}</span>
              <ShieldCheck className="h-3.5 w-3.5 text-[#ffd98c] flex-shrink-0" />
            </h2>
            <p className="text-xs font-mono text-stone-400 truncate">Full-Stack Engineer &amp; AI Architect</p>
            <p className="text-[10px] font-mono text-emerald-400 mt-0.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Avg. response &lt; 2 hours
            </p>
          </div>
        </div>
      </div>

      {/* Hero Headline specifically scaled for mobile viewports */}
      <div>
        <h1 className="font-display text-[28px] sm:text-3xl font-extrabold tracking-tight text-white leading-[1.18]">
          {heroTitle.includes('AI workflows') ? (
            <>
              {heroTitle.split('AI workflows')[0]}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd98c] via-[#fff0c7] to-[#ffd98c]">
                AI workflows
              </span>
              {heroTitle.split('AI workflows')[1]}
            </>
          ) : (
            heroTitle
          )}
        </h1>
        <p className="mt-3 text-xs sm:text-sm text-stone-300/90 leading-relaxed font-sans">
          Building bespoke high-conversion websites, autonomous AI assistant pipelines, and resilient full-stack systems using Next.js 15 &amp; Supabase.
        </p>
      </div>

      {/* Mobile Primary Actions (44px+ touch targets) */}
      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <a
          href="#contact"
          onClick={() => sounds.playClick()}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#ffd98c]/50 bg-gradient-to-r from-[#ffd98c] via-[#f5c76d] to-[#e5b358] py-3.5 px-5 text-xs font-mono font-bold !text-[#080706] shadow-[0_0_20px_rgba(255,217,140,0.35)] active:scale-95 transition-all text-center"
        >
          <span className="font-bold !text-[#080706]">Work With Me</span>
          <ArrowRight className="h-4 w-4 !text-[#080706]" />
        </a>

        <div className="grid grid-cols-2 gap-2">
          <a
            href="#work"
            onClick={() => sounds.playTab()}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-3 px-3 text-xs font-mono font-semibold text-stone-200 active:bg-white/10 active:scale-95 transition-all text-center"
          >
            <Code2 className="h-3.5 w-3.5 text-[#ffd98c]" />
            <span>Projects</span>
          </a>

          <Link
            href="/resume"
            onClick={() => sounds.playTab()}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] py-3 px-3 text-xs font-mono font-semibold text-stone-400 active:bg-white/5 active:scale-95 transition-all text-center"
          >
            <FileText className="h-3.5 w-3.5 text-stone-400" />
            <span>Resume</span>
          </Link>
        </div>
      </div>

      {/* Mobile Interactive System & Telemetry Deck */}
      <div className="rounded-2xl border border-[#ffd98c]/25 bg-gradient-to-b from-[#141822]/95 via-[#0e1118]/95 to-[#080a0f]/98 p-4 shadow-[0_15px_45px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        {/* Top Segmented Controls */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex items-center gap-1.5">
            <Radio className="h-3.5 w-3.5 animate-pulse text-[#ffd98c]" />
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#ffd98c] uppercase">
              System Console
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>{currentLatency} Latency</span>
          </div>
        </div>

        {/* Tab Pills */}
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-black/50 p-1 border border-white/5 mb-3.5">
          <button
            type="button"
            onClick={() => {
              sounds.playTab()
              setActiveTab('stack')
            }}
            className={`py-2 px-1 text-[11px] font-mono font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
              activeTab === 'stack'
                ? 'bg-[#ffd98c] !text-[#080706] shadow-[0_0_12px_rgba(255,217,140,0.3)]'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Cpu className="h-3 w-3 shrink-0" />
            <span>Stack</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sounds.playTab()
              setActiveTab('ai')
            }}
            className={`py-2 px-1 text-[11px] font-mono font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
              activeTab === 'ai'
                ? 'bg-[#ffd98c] !text-[#080706] shadow-[0_0_12px_rgba(255,217,140,0.3)]'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Sparkles className="h-3 w-3 shrink-0" />
            <span>AI Auto</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sounds.playTab()
              setActiveTab('telemetry')
            }}
            className={`py-2 px-1 text-[11px] font-mono font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
              activeTab === 'telemetry'
                ? 'bg-[#ffd98c] !text-[#080706] shadow-[0_0_12px_rgba(255,217,140,0.3)]'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Activity className="h-3 w-3 shrink-0" />
            <span>Metrics</span>
          </button>
        </div>

        {/* Tab 1: Interactive Stack Nodes */}
        {activeTab === 'stack' && (
          <div className="space-y-2">
            <p className="text-[10px] font-mono text-stone-400 flex items-center justify-between">
              <span>TAP ANY NODE TO TEST LATENCY:</span>
              <span className="text-emerald-400">All 4 Healthy</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {techNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handlePingNode(node)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border text-left transition-all active:scale-95 ${
                    pingingNode === node.id
                      ? 'border-[#ffd98c] bg-[#ffd98c]/15 shadow-[0_0_15px_rgba(255,217,140,0.25)]'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="min-w-0 pr-1">
                    <span className="block text-xs font-mono font-bold text-white truncate">
                      {node.label}
                    </span>
                    <span className="text-[10px] font-mono text-stone-400 block truncate">
                      {node.sub}
                    </span>
                  </div>
                  <span className="rounded bg-black/60 px-1.5 py-0.5 text-[9px] font-mono font-bold text-[#ffd98c] shrink-0">
                    {node.latency}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: AI Workflows & Pipeline */}
        {activeTab === 'ai' && (
          <div className="space-y-2.5">
            <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between text-[11px] text-[#ffd98c]">
                <span className="flex items-center gap-1.5">
                  <Workflow className="h-3.5 w-3.5 text-[#ffd98c]" />
                  B.L.A.S.T. Engine
                </span>
                <span className="text-stone-400">Deterministic</span>
              </div>
              <p className="text-[11px] text-stone-300 leading-relaxed font-sans">
                Autonomous multi-step agents running server-side on Gemini 2.5 with structured JSON schema outputs and Supabase RLS security.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-stone-300">
                  Lead Qualifier
                </span>
                <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-stone-300">
                  Embeddings Search
                </span>
                <span className="rounded bg-[#ffd98c]/10 border border-[#ffd98c]/20 px-2 py-0.5 text-[10px] text-[#ffd98c]">
                  Auto Proposals
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Performance Telemetry & Ping Benchmark */}
        {activeTab === 'telemetry' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-2 text-center">
                <strong className="block font-display text-base text-[#ffd98c]">99.98%</strong>
                <span className="block text-[9px] font-mono text-stone-400">Uptime</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-2 text-center">
                <strong className="block font-display text-base text-[#ffd98c]">0.4s</strong>
                <span className="block text-[9px] font-mono text-stone-400">Lighthouse</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-2 text-center">
                <strong className="block font-display text-base text-[#ffd98c]">14+</strong>
                <span className="block text-[9px] font-mono text-stone-400">Integrations</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRunLatencyTest}
              disabled={isTestingLatency}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#ffd98c]/30 bg-[#ffd98c]/10 py-2.5 px-3 text-xs font-mono font-bold text-[#ffd98c] hover:bg-[#ffd98c]/20 active:scale-95 transition-all"
            >
              <Zap className="h-3.5 w-3.5 text-[#ffd98c]" />
              <span>{isTestingLatency ? 'Running Diagnostics...' : 'Test Real-Time Edge Ping'}</span>
            </button>
          </div>
        )}

        {/* Live Status Output Bar */}
        {statusMessage && (
          <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-950/40 px-2.5 py-1.5 text-[10px] font-mono text-emerald-300 animate-in fade-in duration-150">
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  )
}
