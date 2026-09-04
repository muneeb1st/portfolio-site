'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Volume2, VolumeX, ArrowUpRight, Menu, X } from 'lucide-react'
import { sounds } from '@/lib/sound'

const navItems = [
  { href: '#work', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certificates', label: 'Credentials' },
  { href: '#services', label: 'Services' },
  { href: '#timeline', label: 'Journey' },
  { href: '#about', label: 'About' },
  { href: '/resume', label: 'Resume', isRoute: true },
]

function subscribeSound(callback: () => void) {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('storage', callback)
  return () => window.removeEventListener('storage', callback)
}

function getSoundClientSnapshot() {
  return sounds.isSoundEnabled()
}

function getSoundServerSnapshot() {
  return true
}

export function SiteHeader() {
  const soundEnabled = useSyncExternalStore(subscribeSound, getSoundClientSnapshot, getSoundServerSnapshot)
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleToggleAudio = () => {
    sounds.toggleSound()
    window.dispatchEvent(new Event('storage'))
    if (sounds.isSoundEnabled()) sounds.playSuccess()
  }

  const handleNavClick = () => {
    sounds.playTab()
    setMobileMenuOpen(false)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled || mobileMenuOpen
        ? 'bg-[#08090c]/95 border-b border-white/10 backdrop-blur-xl py-2.5 sm:py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]' 
        : 'bg-transparent border-b border-white/5 py-3 sm:py-4'
    }`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-6">
        {/* Brand Identity */}
        <Link 
          href="/" 
          onClick={() => { sounds.playClick(); setMobileMenuOpen(false) }}
          className="group flex items-center gap-2 sm:gap-3 min-w-0 flex-shrink"
          aria-label="Muneeb Ur Rehman Home"
        >
          <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border border-[#ffd98c]/40 bg-black/80 shadow-[0_0_15px_rgba(255,217,140,0.2)] group-hover:border-[#ffd98c] group-hover:shadow-[0_0_22px_rgba(255,217,140,0.4)] transition-all overflow-hidden p-0.5">
            <Image
              src="/logo.png"
              alt="MR Brand Logo"
              width={36}
              height={36}
              className="h-full w-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <div className="min-w-0 max-w-[130px] min-[390px]:max-w-[160px] sm:max-w-none">
            <span className="block font-display text-xs sm:text-sm font-bold tracking-tight text-white group-hover:text-[#ffd98c] transition-colors truncate">
              Muneeb Ur Rehman
            </span>
            <span className="block text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-stone-400 truncate">
              Full-Stack &amp; AI
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-md lg:flex">
          {navItems.map((item) => (
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-full px-3 py-1.5 text-xs font-mono font-medium text-stone-300 hover:text-white hover:bg-white/10 transition-all"
              >
                {item.label}
              </Link>
            ) : (
              <a 
                key={item.href} 
                href={item.href} 
                onClick={handleNavClick}
                className="rounded-full px-3 py-1.5 text-xs font-mono font-medium text-stone-300 hover:text-white hover:bg-white/10 transition-all"
              >
                {item.label}
              </a>
            )
          ))}
        </div>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 ml-2">
          {/* Audio Synthesizer Toggle - hidden on extra small mobile to eliminate collision, accessible in mobile menu */}
          <button
            type="button"
            onClick={handleToggleAudio}
            title={soundEnabled ? 'Mute interaction audio' : 'Enable interaction audio'}
            className="hidden sm:flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-stone-300 hover:border-[#ffd98c]/40 hover:text-[#ffd98c] transition-all"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#ffd98c]" /> : <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-stone-500" />}
          </button>

          {/* Contact Button */}
          <a 
            href="#contact" 
            onClick={() => { sounds.playClick(); setMobileMenuOpen(false) }}
            className="relative inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#ffd98c]/50 bg-gradient-to-r from-[#ffd98c] via-[#f5c76d] to-[#e5b358] px-2.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-mono font-bold !text-[#080706] shadow-[0_0_15px_rgba(255,217,140,0.25)] hover:shadow-[0_0_25px_rgba(255,217,140,0.45)] whitespace-nowrap transition-all hover:scale-105 active:scale-95 shrink-0"
          >
            <span className="font-bold !text-[#080706]">Let&apos;s Build</span>
            <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 !text-[#080706]" />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => {
              sounds.playClick()
              setMobileMenuOpen(!mobileMenuOpen)
            }}
            className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-stone-300 hover:border-white/20 hover:text-white lg:hidden transition-all"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4 text-[#ffd98c]" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-3 pb-5 border-t border-white/10 bg-[#0a0c12]/98 backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1 max-w-md mx-auto">
            {navItems.map((item) => (
              item.isRoute ? (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-mono text-stone-300 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-stone-500 font-mono">View &rarr;</span>
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-mono text-stone-300 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-stone-500 font-mono">Jump</span>
                </a>
              )
            ))}

            {/* Mobile Dedicated Audio Synthesizer Control */}
            <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03]">
              <div className="flex items-center gap-2">
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#ffd98c]" />
                ) : (
                  <VolumeX className="h-4 w-4 text-stone-500" />
                )}
                <span className="text-xs font-mono text-stone-300">Micro-Interaction Sounds</span>
              </div>
              <button
                type="button"
                onClick={handleToggleAudio}
                className={`px-3 py-1 text-xs font-mono font-bold rounded-lg border transition-all ${
                  soundEnabled
                    ? 'border-[#ffd98c]/40 bg-[#ffd98c]/20 text-[#ffd98c]'
                    : 'border-white/10 bg-white/5 text-stone-400'
                }`}
              >
                {soundEnabled ? 'ON' : 'MUTED'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
