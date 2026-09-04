'use client'

import { useState, useEffect } from 'react'
import { Code2, Cpu, Award, Milestone, Mail, ArrowUpRight } from 'lucide-react'
import { sounds } from '@/lib/sound'

const DOCK_ITEMS = [
  { id: 'work', label: 'Work', href: '#work', icon: Code2 },
  { id: 'skills', label: 'Stack', href: '#skills', icon: Cpu },
  { id: 'certificates', label: 'Creds', href: '#certificates', icon: Award },
  { id: 'timeline', label: 'Journey', href: '#timeline', icon: Milestone },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
]

export function MobileBottomDock() {
  const [activeSection, setActiveSection] = useState('work')

  useEffect(() => {
    const handleScroll = () => {
      // Determine active section based on scroll offset
      const sections = ['work', 'skills', 'certificates', 'timeline', 'contact']
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 260 && rect.bottom >= 120) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = (id: string) => {
    sounds.playTab()
    setActiveSection(id)
  }

  return (
    <div 
      id="mobile-bottom-dock"
      className="fixed bottom-3 inset-x-3 z-40 md:hidden flex justify-center pointer-events-none transition-transform duration-300"
    >
      <nav 
        aria-label="Mobile Navigation"
        className="pointer-events-auto flex items-center justify-between w-full max-w-sm rounded-full border border-white/20 bg-[#0c0e14]/92 px-2 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(255,217,140,0.12)] backdrop-blur-2xl ring-1 ring-white/10"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => handleClick(item.id)}
              className={`relative flex flex-col items-center justify-center rounded-full py-1.5 px-3 transition-all duration-200 ${
                isActive
                  ? 'text-[#ffd98c]'
                  : 'text-stone-400 hover:text-stone-200 active:scale-95'
              }`}
            >
              {isActive && (
                <span className="absolute inset-0 rounded-full bg-gradient-to-b from-[#ffd98c]/20 to-[#ffd98c]/5 border border-[#ffd98c]/40 shadow-[0_0_12px_rgba(255,217,140,0.25)]" />
              )}
              <Icon className={`relative z-10 h-4 w-4 transition-transform ${isActive ? 'scale-110 text-[#ffd98c]' : ''}`} />
              <span className="relative z-10 text-[9px] font-mono font-semibold tracking-tight mt-0.5">
                {item.label}
              </span>
            </a>
          )
        })}

        {/* Quick Hire CTA Pill inside dock */}
        <a
          href="#contact"
          onClick={() => sounds.playClick()}
          className="relative z-10 ml-1 flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-r from-[#ffd98c] to-[#e5b358] !text-[#080706] shadow-[0_0_15px_rgba(255,217,140,0.4)] active:scale-90 transition-transform shrink-0"
          aria-label="Book Project"
        >
          <ArrowUpRight className="h-4 w-4 !text-[#080706] stroke-[2.5]" />
        </a>
      </nav>
    </div>
  )
}
