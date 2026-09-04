'use client'

import { useState } from 'react'
import { Code2, Database, Cpu, Terminal, CheckCircle2 } from 'lucide-react'
import type { SkillCategory } from '@/lib/data'
import { sounds } from '@/lib/sound'

interface MobileSkillMatrixProps {
  categories: SkillCategory[]
}

export function MobileSkillMatrix({ categories }: MobileSkillMatrixProps) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [showAll, setShowAll] = useState(false)

  if (!categories || categories.length === 0) return null

  const getCategoryIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Code2 className="h-4 w-4" />
      case 1:
        return <Database className="h-4 w-4" />
      case 2:
        return <Cpu className="h-4 w-4" />
      default:
        return <Terminal className="h-4 w-4" />
    }
  }

  const activeCategory = categories[selectedIdx] || categories[0]

  return (
    <div className="md:hidden mt-8 space-y-4">
      {/* Category Switcher Tabs */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">
          Filter by Domain:
        </span>
        <button
          type="button"
          onClick={() => {
            sounds.playClick()
            setShowAll(!showAll)
          }}
          className="text-[11px] font-mono text-[#ffd98c] hover:underline"
        >
          {showAll ? 'Tabbed View' : 'Expand All'}
        </button>
      </div>

      {!showAll ? (
        <>
          {/* Horizontal Category Switcher */}
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat, idx) => {
              const isSelected = selectedIdx === idx
              return (
                <button
                  key={cat.title || idx}
                  type="button"
                  onClick={() => {
                    sounds.playTab()
                    setSelectedIdx(idx)
                  }}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all active:scale-95 ${
                    isSelected
                      ? 'border-[#ffd98c] bg-[#ffd98c]/15 text-[#ffd98c] shadow-[0_0_15px_rgba(255,217,140,0.2)]'
                      : 'border-white/10 bg-white/5 text-stone-300'
                  }`}
                >
                  <div className={`flex h-6 w-6 items-center justify-center rounded-lg border shrink-0 ${
                    isSelected ? 'border-[#ffd98c]/50 bg-[#ffd98c]/20' : 'border-white/10 bg-white/5'
                  }`}>
                    {getCategoryIcon(idx)}
                  </div>
                  <span className="text-xs font-mono font-bold truncate">
                    {cat.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Category Card */}
          <div className="rounded-2xl border border-[#ffd98c]/30 bg-gradient-to-b from-[#161a24]/95 to-[#0b0e14]/98 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#ffd98c]/40 bg-[#ffd98c]/10 text-[#ffd98c]">
                  {getCategoryIcon(selectedIdx)}
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white">
                    {activeCategory.title}
                  </h4>
                  <span className="text-[10px] font-mono text-stone-400">
                    {activeCategory.skills.length} Production Skills
                  </span>
                </div>
              </div>

              <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-[10px] font-mono text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                <span>Active</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeCategory.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-mono text-stone-200 shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* Expand All View for Mobile */
        <div className="space-y-4 animate-in fade-in duration-200">
          {categories.map((cat, idx) => (
            <div
              key={cat.title || idx}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-3"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#ffd98c]">
                  {getCategoryIcon(idx)}
                </div>
                <h4 className="font-display text-sm font-bold text-white">{cat.title}</h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1 text-xs font-mono text-stone-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
